/**
 * Tarot Reading API Route
 * 
 * Security Features (OWASP Compliant):
 * - Rate limiting (IP-based with graceful 429 responses)
 * - Schema-based input validation with strict whitelisting
 * - Request size limits to prevent DoS
 * - Content-Type validation
 * - Output sanitization to prevent XSS
 * - No hardcoded secrets (uses environment variables)
 * - Graceful fallback when LLM unavailable
 */

import { NextRequest, NextResponse } from 'next/server';
import { 
  checkRateLimit, 
  getClientIP, 
  createRateLimitHeaders,
  type RateLimitResult 
} from '@/lib/rateLimit';
import { 
  validateCardsInput, 
  isValidContentType, 
  isRequestSizeValid,
  type ValidatedCardInfo 
} from '@/lib/validation';
import { generateChatCompletion, type OllamaMessage } from '@/lib/ollama';

/**
 * Rate limit configuration for this endpoint
 * Conservative defaults to prevent abuse
 */
const RATE_LIMIT_CONFIG = {
  windowMs: 60 * 1000,        // 1 minute window
  maxRequests: 10,            // 10 requests per minute per IP
  blockDurationMs: 5 * 60 * 1000, // 5 minute block after exceeding
};

/**
 * Create a standardized error response with security headers
 * OWASP: Don't leak sensitive information in error messages
 */
function createErrorResponse(
  message: string, 
  status: number, 
  rateLimitResult?: RateLimitResult
): NextResponse {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    // Security headers
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store', // Don't cache error responses
  };
  
  // Add rate limit headers if available
  if (rateLimitResult) {
    Object.assign(headers, createRateLimitHeaders(rateLimitResult));
  }
  
  return NextResponse.json(
    { error: message },
    { status, headers }
  );
}

/**
 * Create a successful response with security headers
 */
function createSuccessResponse(
  data: Record<string, unknown>,
  rateLimitResult: RateLimitResult
): NextResponse {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    // Security headers
    'X-Content-Type-Options': 'nosniff',
    // Rate limit headers for transparency
    ...createRateLimitHeaders(rateLimitResult),
  };
  
  return NextResponse.json(data, { headers });
}

/**
 * POST /api/reading
 * Generate a tarot card reading using Ollama LLM
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  // ========================================
  // STEP 1: Rate Limiting (OWASP A04:2021)
  // ========================================
  const clientIP = getClientIP(request);
  const rateLimitResult = checkRateLimit(clientIP, RATE_LIMIT_CONFIG);
  
  if (!rateLimitResult.allowed) {
    // Return 429 Too Many Requests with Retry-After header
    return createErrorResponse(
      'Too many requests. Please try again later.',
      429,
      rateLimitResult
    );
  }
  
  // ========================================
  // STEP 2: Content-Type Validation (OWASP A03:2021)
  // ========================================
  if (!isValidContentType(request)) {
    return createErrorResponse(
      'Content-Type must be application/json',
      415, // Unsupported Media Type
      rateLimitResult
    );
  }
  
  // ========================================
  // STEP 3: Request Size Validation (DoS Prevention)
  // ========================================
  const contentLength = request.headers.get('content-length');
  if (!isRequestSizeValid(contentLength)) {
    return createErrorResponse(
      'Request body too large',
      413, // Payload Too Large
      rateLimitResult
    );
  }
  
  // ========================================
  // STEP 4: Parse and Validate Input (OWASP A03:2021)
  // ========================================
  let requestBody: unknown;
  
  try {
    requestBody = await request.json();
  } catch {
    return createErrorResponse(
      'Invalid JSON in request body',
      400,
      rateLimitResult
    );
  }
  
  // Schema-based validation with strict whitelisting
  const validationResult = validateCardsInput(requestBody);
  
  if (!validationResult.valid || !validationResult.data) {
    // Return first error only (don't leak validation logic details)
    const errorMessage = validationResult.errors[0] || 'Invalid request';
    return createErrorResponse(errorMessage, 400, rateLimitResult);
  }
  
  const validatedCards = validationResult.data;
  
  // ========================================
  // STEP 5: Generate Reading (with fallback)
  // ========================================
  let reading: string;
  
  try {
    reading = await generateReading(validatedCards);
  } catch (error) {
    // Log error server-side but don't expose details to client
    console.error('Error generating reading:', error);
    
    // Graceful fallback to pre-written readings
    reading = generateFallbackReading(validatedCards);
  }
  
  // ========================================
  // STEP 6: Return Success Response
  // ========================================
  return createSuccessResponse({ reading }, rateLimitResult);
}

/**
 * Generate reading using Ollama LLM
 * Falls back to pre-written readings if LLM unavailable
 */
async function generateReading(cards: ValidatedCardInfo[]): Promise<string> {
  // Build the prompt from validated card data
  const cardDescriptions = cards.map((card, index) => 
    `${index + 1}. ${card.name} (${card.orientation}) - Position: ${card.position}`
  ).join('\n');

  const prompt = `You are a mystical yet warm tarot reader known as the Mystic Parrot. A seeker has drawn the following tarot cards:

${cardDescriptions}

Please provide:
1. A brief, insightful interpretation for each card based on its position and orientation
2. A combined overall reading that weaves all the cards together into a cohesive message

Guidelines:
- Be mystical and poetic, but also clear and empowering
- Avoid clichés and generic fortune-telling language
- Be warm, supportive, and constructive, even with challenging cards
- Keep the tone inspiring and actionable
- The overall reading should feel like a complete narrative
- Total response should be around 300-400 words

Format your response as flowing prose, not bullet points.`;

  const messages: OllamaMessage[] = [
    {
      role: 'system',
      content: 'You are the Mystic Parrot, a wise and colorful spirit guide who delivers tarot readings with warmth, wisdom, and a touch of whimsy. Your readings are insightful, empowering, and beautifully poetic.'
    },
    {
      role: 'user',
      content: prompt
    }
  ];

  // Attempt to generate with Ollama
  const response = await generateChatCompletion(messages);
  
  if (response) {
    return response;
  }
  
  // Fallback if Ollama is unavailable
  return generateFallbackReading(cards);
}

/**
 * Generate a fallback reading using pre-written interpretations
 * Used when LLM is unavailable for graceful degradation
 */
function generateFallbackReading(cards: ValidatedCardInfo[]): string {
  // Pre-written meanings for each card (OWASP: no dynamic content from untrusted sources)
  const cardMeanings: Record<string, { upright: string; reversed: string }> = {
    "The Fool": {
      upright: "A new chapter beckons with infinite possibilities. Trust in the journey.",
      reversed: "Hesitation clouds your path. What fear holds you back from taking the leap?"
    },
    "The Magician": {
      upright: "You hold all the tools for transformation. Channel your will into action.",
      reversed: "Your gifts await rediscovery. Look within for untapped potential."
    },
    "The High Priestess": {
      upright: "Listen to the whispers of your intuition. Sacred wisdom stirs within.",
      reversed: "The inner voice calls for attention. Silence the noise to hear its message."
    },
    "The Empress": {
      upright: "Abundance flows through nurturing. Create beauty and let it flourish.",
      reversed: "Self-care calls to you. Nurture yourself before giving to others."
    },
    "The Emperor": {
      upright: "Structure and authority guide your path. Lead with wisdom and strength.",
      reversed: "Flexibility invites growth. Release rigid control to find true power."
    },
    "The Hierophant": {
      upright: "Traditional wisdom offers guidance. Seek teachers and sacred knowledge.",
      reversed: "Your own truth matters most. Question teachings that no longer serve."
    },
    "The Lovers": {
      upright: "Harmony awaits through authentic choice. Let love guide your decisions.",
      reversed: "Inner conflict seeks resolution. Align actions with your deepest values."
    },
    "The Chariot": {
      upright: "Victory comes through determined will. Harness opposing forces and drive forward.",
      reversed: "Direction needs recalibrating. Find your center before charging ahead."
    },
    "Strength": {
      upright: "Gentle courage tames the wildest storms. Your inner lion responds to compassion.",
      reversed: "Self-doubt whispers lies. Reconnect with your inherent strength."
    },
    "The Hermit": {
      upright: "Solitude illuminates the path. Your inner lantern guides the way.",
      reversed: "Isolation has taught its lessons. It may be time to share your light."
    },
    "Wheel of Fortune": {
      upright: "Change spins in your favor. Embrace the turning of cosmic cycles.",
      reversed: "Challenging cycles teach resilience. This too shall transform."
    },
    "Justice": {
      upright: "Truth and balance prevail. Fair outcomes await honest actions.",
      reversed: "Injustice calls for attention. Examine where balance has been lost."
    },
    "The Hanged Man": {
      upright: "Surrender reveals new perspectives. What looks like pause is transformation.",
      reversed: "Release what you cling to. The delay serves a purpose yet unseen."
    },
    "Death": {
      upright: "Endings birth beautiful beginnings. Release gracefully what must go.",
      reversed: "Resistance prolongs transition. Acceptance brings the peace you seek."
    },
    "Temperance": {
      upright: "Balance and patience create alchemy. The middle path leads to harmony.",
      reversed: "Extremes call for moderation. Find your center through conscious balance."
    },
    "The Devil": {
      upright: "Examine your chains honestly. Freedom comes through awareness.",
      reversed: "Liberation stirs. You're breaking free from what once bound you."
    },
    "The Tower": {
      upright: "Sudden change clears false foundations. From rubble, truth emerges.",
      reversed: "Inevitable shifts approach. Choose conscious transformation over forced change."
    },
    "The Star": {
      upright: "Hope and healing pour down like starlight. Your wishes are heard.",
      reversed: "Faith wavers but isn't lost. Look up—the stars still shine for you."
    },
    "The Moon": {
      upright: "Navigate by intuition through uncertainty. Not all is as it appears.",
      reversed: "Clarity emerges from confusion. Trust the dawn that approaches."
    },
    "The Sun": {
      upright: "Joy and success illuminate everything. Bask in this radiant energy.",
      reversed: "Clouds temporarily dim your light. Your inner sun cannot be extinguished."
    },
    "Judgement": {
      upright: "A calling awakens your higher purpose. Rise to meet your transformation.",
      reversed: "Self-judgment blocks your calling. Forgiveness opens the way forward."
    },
    "The World": {
      upright: "Completion and wholeness crown your journey. Celebrate this achievement.",
      reversed: "The finish line approaches. One final step completes this cycle."
    }
  };

  let reading = "🔮 *The Cards Speak*\n\n";

  cards.forEach((card) => {
    const meaning = cardMeanings[card.name];
    if (meaning) {
      const interpretation = card.orientation === 'upright' ? meaning.upright : meaning.reversed;
      reading += `**${card.position}: ${card.name}** (${card.orientation})\n${interpretation}\n\n`;
    }
  });

  reading += "✨ *Woven Together*\n\n";

  if (cards.length === 1) {
    reading += "This single card offers a focused beam of guidance. Let its message settle into your heart and illuminate your next steps. The universe speaks clearly through simplicity.";
  } else if (cards.length === 3) {
    reading += "The thread of time weaves through your reading, connecting where you've been, where you stand, and where you're heading. Honor the lessons of the past, embrace the power of now, and trust in the unfolding future. Each card builds upon the others, creating a story uniquely yours.";
  } else {
    reading += "This comprehensive spread reveals the full tapestry of energies surrounding you. Each card adds depth and nuance to your reading, from temporal influences to the forces that guide and challenge you. Take time to sit with this wisdom—the meanings will continue to unfold as you reflect upon them.";
  }

  reading += "\n\n🦜 *The Mystic Parrot has spoken. May these insights light your way.*";

  return reading;
}
