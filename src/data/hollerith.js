// IBM 029 Keypunch Hollerith encoding table
// Each character maps to an array of row numbers that get punched
// Rows: 12, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9

const ENCODING = {
  // Letters A-I: Zone 12 + digit 1-9
  'A': [12, 1], 'B': [12, 2], 'C': [12, 3],
  'D': [12, 4], 'E': [12, 5], 'F': [12, 6],
  'G': [12, 7], 'H': [12, 8], 'I': [12, 9],

  // Letters J-R: Zone 11 + digit 1-9
  'J': [11, 1], 'K': [11, 2], 'L': [11, 3],
  'M': [11, 4], 'N': [11, 5], 'O': [11, 6],
  'P': [11, 7], 'Q': [11, 8], 'R': [11, 9],

  // Letters S-Z: Zone 0 + digit 2-9
  'S': [0, 2], 'T': [0, 3], 'U': [0, 4],
  'V': [0, 5], 'W': [0, 6], 'X': [0, 7],
  'Y': [0, 8], 'Z': [0, 9],

  // Digits 0-9: single punch
  '0': [0], '1': [1], '2': [2], '3': [3], '4': [4],
  '5': [5], '6': [6], '7': [7], '8': [8], '9': [9],

  // Special characters
  ' ': [],
  '.': [12, 3, 8],
  ',': [0, 3, 8],
  '(': [12, 5, 8],
  ')': [11, 5, 8],
  '+': [12, 6, 8],
  '-': [11],
  '*': [11, 4, 8],
  '/': [0, 1],
  '=': [3, 8],
  "'": [5, 8],
  '$': [11, 3, 8],
  '#': [3, 8],
  '@': [4, 8],
  '&': [12],
};

// Rows in display order (top to bottom on a real punch card)
export const ROW_ORDER = [12, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const ROW_LABELS = {
  12: '12', 11: '11', 0: '0',
  1: '1', 2: '2', 3: '3', 4: '4', 5: '5',
  6: '6', 7: '7', 8: '8', 9: '9',
};

// Zone rows (top 3) vs digit rows (bottom 9)
export const ZONE_ROWS = [12, 11, 0];
export const DIGIT_ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const TOTAL_COLUMNS = 80;
export const TOTAL_ROWS = 12;

/**
 * Encode a character to its Hollerith punch pattern
 * @param {string} char - Single character to encode
 * @returns {number[]} Array of row numbers to punch
 */
export function encode(char) {
  const upper = char.toUpperCase();
  return ENCODING[upper] || [];
}

/**
 * Decode a set of punched rows back to a character
 * @param {number[]} rows - Array of punched row numbers
 * @returns {string} Decoded character, or '?' if unknown
 */
export function decode(rows) {
  if (!rows || rows.length === 0) return ' ';

  const sorted = [...rows].sort((a, b) => a - b);
  const key = sorted.join(',');

  for (const [char, punches] of Object.entries(ENCODING)) {
    const punchKey = [...punches].sort((a, b) => a - b).join(',');
    if (punchKey === key) return char;
  }

  return '?';
}

/**
 * Encode a full string to an array of punch patterns (one per column)
 * @param {string} text - Text to encode (max 80 chars)
 * @returns {number[][]} Array of row-punch arrays
 */
export function encodeString(text) {
  return text.split('').map(ch => encode(ch));
}

/**
 * Get all available characters
 */
export function getAvailableChars() {
  return Object.keys(ENCODING);
}

export default ENCODING;
