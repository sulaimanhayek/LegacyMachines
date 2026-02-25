import { useState, useEffect, useRef } from 'react';
import { TOTAL_COLUMNS } from '../data/hollerith';
import styles from './CardReader.module.css';

export default function CardReader({ decodedText, decodedTrimmed }) {
  const [displayText, setDisplayText] = useState('');
  const [isReading, setIsReading] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef(null);

  const textToRead = decodedTrimmed || '';

  const startReading = () => {
    if (isReading || textToRead.length === 0) return;
    setDisplayText('');
    setIsReading(true);
    setProgress(0);

    let idx = 0;
    intervalRef.current = setInterval(() => {
      idx++;
      if (idx > textToRead.length) {
        clearInterval(intervalRef.current);
        setIsReading(false);
        setProgress(100);
        return;
      }
      setDisplayText(textToRead.slice(0, idx));
      setProgress((idx / textToRead.length) * 100);
    }, 60);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Reset when card changes and not reading
  useEffect(() => {
    if (!isReading) {
      setDisplayText('');
      setProgress(0);
    }
  }, [decodedText, isReading]);

  return (
    <div className={styles.reader}>
      <div className={styles.readerLabel}>Card Reader Output</div>

      {/* Animated slot */}
      <div className={styles.slot}>
        <div
          className={styles.slotCard}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Green-screen display */}
      <div className={styles.display}>
        {displayText || (textToRead ? 'Press READ to process card...' : 'No data on card')}
        {isReading && <span className={styles.cursor} />}
      </div>

      <div className={styles.controls}>
        <button
          className={styles.readBtn}
          onClick={startReading}
          disabled={isReading || textToRead.length === 0}
        >
          {isReading ? 'Reading...' : 'Read Card'}
        </button>

        <div className={[styles.statusLight, isReading ? styles.statusLightActive : ''].join(' ')} />
        <span className={styles.statusLabel}>
          {isReading ? 'Processing' : progress === 100 ? 'Complete' : 'Ready'}
        </span>

        <span className={styles.charCount}>
          {textToRead.length} / {TOTAL_COLUMNS} columns
        </span>
      </div>
    </div>
  );
}
