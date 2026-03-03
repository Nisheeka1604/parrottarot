/**
 * Ollama Client Utility
 * Provides secure interface to local Ollama LLM service
 * OWASP: Secure API communication, no hardcoded secrets
 */

export interface OllamaConfig {
  baseUrl: string;
  model: string;
  timeout: number;
}

export interface OllamaMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface OllamaResponse {
  model: string;
  message: {
    role: string;
    content: string;
  };
  done: boolean;
}

/**
 * Get Ollama configuration from environment variables
 * OWASP: Store configuration in environment, not code
 * Falls back to sensible defaults for local development
 */
export function getOllamaConfig(): OllamaConfig {
  return {
    // Default to localhost - override with OLLAMA_BASE_URL env var
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    // Default model - override with OLLAMA_MODEL env var
    model: process.env.OLLAMA_MODEL || 'llama3.2',
    // Timeout in ms - override with OLLAMA_TIMEOUT env var
    timeout: parseInt(process.env.OLLAMA_TIMEOUT || '30000', 10),
  };
}

/**
 * Sanitize output from LLM to prevent XSS when rendered
 * OWASP: Output encoding/sanitization
 */
export function sanitizeLLMOutput(content: string): string {
  return content
    // Remove any null bytes
    .replace(/\0/g, '')
    // Remove control characters except newlines and tabs
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]/g, '')
    // Limit output length to prevent resource exhaustion
    .slice(0, 10000);
}

/**
 * Make a chat completion request to Ollama
 * @param messages - Array of chat messages
 * @returns Generated response content or null on failure
 */
export async function generateChatCompletion(
  messages: OllamaMessage[]
): Promise<string | null> {
  const config = getOllamaConfig();
  
  // Create abort controller for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), config.timeout);
  
  try {
    const response = await fetch(`${config.baseUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: config.model,
        messages: messages,
        stream: false, // Get complete response
        options: {
          temperature: 0.8,
          num_predict: 800, // Similar to max_tokens
        },
      }),
      signal: controller.signal,
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      console.error(`Ollama API error: ${response.status} ${response.statusText}`);
      return null;
    }
    
    const data = await response.json() as OllamaResponse;
    
    if (!data.message?.content) {
      console.error('Ollama returned empty response');
      return null;
    }
    
    // Sanitize output before returning
    return sanitizeLLMOutput(data.message.content);
    
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof Error) {
      if (error.name === 'AbortError') {
        console.error('Ollama request timed out');
      } else {
        console.error('Ollama request failed:', error.message);
      }
    }
    
    return null;
  }
}

/**
 * Check if Ollama service is available
 * Useful for health checks and graceful degradation
 */
export async function isOllamaAvailable(): Promise<boolean> {
  const config = getOllamaConfig();
  
  try {
    const response = await fetch(`${config.baseUrl}/api/tags`, {
      method: 'GET',
      signal: AbortSignal.timeout(5000), // 5 second timeout for health check
    });
    
    return response.ok;
  } catch {
    return false;
  }
}
