import { useState, useCallback, useMemo } from 'react';
import { TOTAL_COLUMNS, ROW_ORDER, decode, encode } from '../data/hollerith';

/**
 * Creates an empty card: 80 columns, each column is a Set of punched row numbers
 */
function createEmptyCard() {
  return Array.from({ length: TOTAL_COLUMNS }, () => new Set());
}

/**
 * Hook for managing punch card state
 */
export default function usePunchCard() {
  const [columns, setColumns] = useState(createEmptyCard);

  const togglePunch = useCallback((col, row) => {
    setColumns(prev => {
      const next = prev.map(s => new Set(s));
      if (next[col].has(row)) {
        next[col].delete(row);
      } else {
        next[col].add(row);
      }
      return next;
    });
  }, []);

  const clearCard = useCallback(() => {
    setColumns(createEmptyCard());
  }, []);

  const setCardFromText = useCallback((text) => {
    const card = createEmptyCard();
    const upper = text.toUpperCase().slice(0, TOTAL_COLUMNS);
    for (let i = 0; i < upper.length; i++) {
      const rows = encode(upper[i]);
      rows.forEach(r => card[i].add(r));
    }
    setColumns(card);
  }, []);

  // Decoded text from current card state
  const decodedText = useMemo(() => {
    return columns.map(col => decode([...col])).join('');
  }, [columns]);

  // Trimmed decoded text (no trailing spaces)
  const decodedTrimmed = useMemo(() => decodedText.trimEnd(), [decodedText]);

  // Check if a cell is punched
  const isPunched = useCallback((col, row) => {
    return columns[col]?.has(row) ?? false;
  }, [columns]);

  // Get decoded char for a single column
  const getDecodedChar = useCallback((col) => {
    return decode([...columns[col]]);
  }, [columns]);

  return {
    columns,
    togglePunch,
    clearCard,
    setCardFromText,
    decodedText,
    decodedTrimmed,
    isPunched,
    getDecodedChar,
  };
}
