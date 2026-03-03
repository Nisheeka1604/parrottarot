/**
 * Input Validation & Sanitization Utility
 * Implements schema-based validation following OWASP guidelines
 * OWASP: Validate all input on a trusted system (server-side)
 */

// Valid tarot card names - whitelist approach (OWASP best practice)
export const VALID_CARD_NAMES = [
  "The Fool",
  "The Magician", 
  "The High Priestess",
  "The Empress",
  "The Emperor",
  "The Hierophant",
  "The Lovers",
  "The Chariot",
  "Strength",
  "The Hermit",
  "Wheel of Fortune",
  "Justice",
  "The Hanged Man",
  "Death",
  "Temperance",
  "The Devil",
  "The Tower",
  "The Star",
  "The Moon",
  "The Sun",
  "Judgement",
  "The World",
] as const;

// Valid orientations - whitelist
export const VALID_ORIENTATIONS = ["upright", "reversed"] as const;

// Valid positions - whitelist
export const VALID_POSITIONS = [
  "Your Insight",
  "The Past",
  "The Present", 
  "The Future",
  "What Guides You",
  "What Challenges You",
] as const;

// Type definitions derived from whitelists
export type ValidCardName = typeof VALID_CARD_NAMES[number];
export type ValidOrientation = typeof VALID_ORIENTATIONS[number];
export type ValidPosition = typeof VALID_POSITIONS[number];

export interface ValidatedCardInfo {
  name: ValidCardName;
  orientation: ValidOrientation;
  position: ValidPosition;
}

export interface ValidationResult<T> {
  valid: boolean;
  data?: T;
  errors: string[];
}

/**
 * Configuration limits for input validation
 * OWASP: Enforce strict limits on input size
 */
const VALIDATION_LIMITS = {
  MIN_CARDS: 1,
  MAX_CARDS: 5,
  MAX_STRING_LENGTH: 50,
  MAX_REQUEST_SIZE: 10 * 1024, // 10KB max request body
};

/**
 * Sanitize string input to prevent injection attacks
 * OWASP: Sanitize all input data
 */
export function sanitizeString(input: unknown): string {
  if (typeof input !== 'string') {
    return '';
  }
  
  return input
    // Remove null bytes (injection prevention)
    .replace(/\0/g, '')
    // Remove control characters except newlines
    .replace(/[\x00-\x09\x0b\x0c\x0e-\x1f\x7f-\x9f]/g, '')
    // Trim whitespace
    .trim()
    // Enforce length limit
    .slice(0, VALIDATION_LIMITS.MAX_STRING_LENGTH);
}

/**
 * Validate card name against whitelist
 * OWASP: Use whitelist validation for known input sets
 */
export function isValidCardName(name: unknown): name is ValidCardName {
  const sanitized = sanitizeString(name);
  return VALID_CARD_NAMES.includes(sanitized as ValidCardName);
}

/**
 * Validate orientation against whitelist
 */
export function isValidOrientation(orientation: unknown): orientation is ValidOrientation {
  const sanitized = sanitizeString(orientation);
  return VALID_ORIENTATIONS.includes(sanitized as ValidOrientation);
}

/**
 * Validate position against whitelist
 */
export function isValidPosition(position: unknown): position is ValidPosition {
  const sanitized = sanitizeString(position);
  return VALID_POSITIONS.includes(sanitized as ValidPosition);
}

/**
 * Validate a single card object
 * OWASP: Validate data type, length, format, and allowed values
 */
export function validateCard(card: unknown, index: number): ValidationResult<ValidatedCardInfo> {
  const errors: string[] = [];
  
  // Type check - must be object
  if (typeof card !== 'object' || card === null || Array.isArray(card)) {
    errors.push(`Card ${index + 1}: Must be an object`);
    return { valid: false, errors };
  }
  
  const cardObj = card as Record<string, unknown>;
  
  // Check for unexpected fields (OWASP: reject unexpected input)
  const allowedFields = ['name', 'orientation', 'position'];
  const providedFields = Object.keys(cardObj);
  const unexpectedFields = providedFields.filter(f => !allowedFields.includes(f));
  
  if (unexpectedFields.length > 0) {
    errors.push(`Card ${index + 1}: Unexpected fields: ${unexpectedFields.join(', ')}`);
  }
  
  // Validate required fields
  if (!('name' in cardObj)) {
    errors.push(`Card ${index + 1}: Missing required field 'name'`);
  } else if (!isValidCardName(cardObj.name)) {
    errors.push(`Card ${index + 1}: Invalid card name`);
  }
  
  if (!('orientation' in cardObj)) {
    errors.push(`Card ${index + 1}: Missing required field 'orientation'`);
  } else if (!isValidOrientation(cardObj.orientation)) {
    errors.push(`Card ${index + 1}: Invalid orientation (must be 'upright' or 'reversed')`);
  }
  
  if (!('position' in cardObj)) {
    errors.push(`Card ${index + 1}: Missing required field 'position'`);
  } else if (!isValidPosition(cardObj.position)) {
    errors.push(`Card ${index + 1}: Invalid position`);
  }
  
  if (errors.length > 0) {
    return { valid: false, errors };
  }
  
  return {
    valid: true,
    data: {
      name: cardObj.name as ValidCardName,
      orientation: cardObj.orientation as ValidOrientation,
      position: cardObj.position as ValidPosition,
    },
    errors: [],
  };
}

/**
 * Validate the entire cards array from request
 * OWASP: Validate all input before processing
 */
export function validateCardsInput(input: unknown): ValidationResult<ValidatedCardInfo[]> {
  const errors: string[] = [];
  
  // Must have a cards property
  if (typeof input !== 'object' || input === null) {
    errors.push('Request body must be a JSON object');
    return { valid: false, errors };
  }
  
  const inputObj = input as Record<string, unknown>;
  
  // Check for unexpected top-level fields
  const allowedTopLevel = ['cards'];
  const providedTopLevel = Object.keys(inputObj);
  const unexpectedTopLevel = providedTopLevel.filter(f => !allowedTopLevel.includes(f));
  
  if (unexpectedTopLevel.length > 0) {
    errors.push(`Unexpected fields in request: ${unexpectedTopLevel.join(', ')}`);
  }
  
  if (!('cards' in inputObj)) {
    errors.push('Missing required field: cards');
    return { valid: false, errors };
  }
  
  const cards = inputObj.cards;
  
  // Must be an array
  if (!Array.isArray(cards)) {
    errors.push('cards must be an array');
    return { valid: false, errors };
  }
  
  // Check array length
  if (cards.length < VALIDATION_LIMITS.MIN_CARDS) {
    errors.push(`Must select at least ${VALIDATION_LIMITS.MIN_CARDS} card(s)`);
  }
  
  if (cards.length > VALIDATION_LIMITS.MAX_CARDS) {
    errors.push(`Cannot select more than ${VALIDATION_LIMITS.MAX_CARDS} cards`);
  }
  
  // Validate each card
  const validatedCards: ValidatedCardInfo[] = [];
  
  for (let i = 0; i < Math.min(cards.length, VALIDATION_LIMITS.MAX_CARDS); i++) {
    const result = validateCard(cards[i], i);
    if (result.valid && result.data) {
      validatedCards.push(result.data);
    }
    errors.push(...result.errors);
  }
  
  // Check for duplicate cards (business rule)
  const cardNames = validatedCards.map(c => c.name);
  const duplicates = cardNames.filter((name, index) => cardNames.indexOf(name) !== index);
  if (duplicates.length > 0) {
    errors.push(`Duplicate cards detected: ${[...new Set(duplicates)].join(', ')}`);
  }
  
  if (errors.length > 0) {
    return { valid: false, errors };
  }
  
  return {
    valid: true,
    data: validatedCards,
    errors: [],
  };
}

/**
 * Validate request content type
 * OWASP: Validate content type header
 */
export function isValidContentType(request: Request): boolean {
  const contentType = request.headers.get('content-type');
  return contentType !== null && contentType.includes('application/json');
}

/**
 * Check request body size
 * OWASP: Limit request body size to prevent DoS
 */
export function isRequestSizeValid(contentLength: string | null): boolean {
  if (!contentLength) {
    return true; // Let JSON parsing handle empty bodies
  }
  
  const size = parseInt(contentLength, 10);
  return !isNaN(size) && size <= VALIDATION_LIMITS.MAX_REQUEST_SIZE;
}
