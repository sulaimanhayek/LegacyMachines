import { useState, useCallback } from 'react';
import { ROW_ORDER, ROW_LABELS, ZONE_ROWS, TOTAL_COLUMNS } from '../data/hollerith';
import styles from './PunchCard.module.css';

export default function PunchCard({ columns, togglePunch, clearCard, setCardFromText, getDecodedChar }) {
  const [textInput, setTextInput] = useState('');
  const [tooltip, setTooltip] = useState(null);

  const handleTextChange = (e) => {
    const val = e.target.value.slice(0, TOTAL_COLUMNS);
    setTextInput(val);
    setCardFromText(val);
  };

  const handleCellHover = useCallback((e, col, row) => {
    const rect = e.target.getBoundingClientRect();
    setTooltip({
      x: rect.left + rect.width / 2,
      y: rect.top - 4,
      text: `Col ${col + 1}, Row ${ROW_LABELS[row]}`,
    });
  }, []);

  const handleCellLeave = useCallback(() => {
    setTooltip(null);
  }, []);

  // Column numbers to show (every 5th)
  const colMarkers = Array.from({ length: TOTAL_COLUMNS }, (_, i) =>
    (i + 1) % 10 === 0 ? String(i + 1) : (i + 1) % 5 === 0 ? '·' : ''
  );

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.cardTitle}>IBM 80-Column Punch Card</div>

        <div className={styles.toolbar}>
          <input
            className={styles.textInput}
            type="text"
            placeholder="Type here to punch characters..."
            value={textInput}
            onChange={handleTextChange}
            maxLength={TOTAL_COLUMNS}
          />
          <button
            className={styles.clearBtn}
            onClick={() => {
              clearCard();
              setTextInput('');
            }}
          >
            Clear Card
          </button>
        </div>

        {/* Decoded characters above the grid */}
        <div className={styles.decodedRow}>
          {Array.from({ length: TOTAL_COLUMNS }, (_, col) => (
            <div key={col} className={styles.decodedChar}>
              {getDecodedChar(col) !== ' ' ? getDecodedChar(col) : ''}
            </div>
          ))}
        </div>

        {/* Punch card grid */}
        <div className={styles.grid}>
          {ROW_ORDER.map((row, rowIdx) => (
            <div key={row}>
              {/* Separator between zone and digit rows */}
              {rowIdx === 3 && <div className={styles.zoneSeparator} />}
              <div className={styles.row}>
                <span className={styles.rowLabel}>{ROW_LABELS[row]}</span>
                <div className={styles.cells}>
                  {Array.from({ length: TOTAL_COLUMNS }, (_, col) => {
                    const punched = columns[col]?.has(row);
                    const isZone = ZONE_ROWS.includes(row);
                    return (
                      <div
                        key={col}
                        className={[
                          styles.cell,
                          punched ? styles.cellPunched : '',
                          isZone ? styles.cellZone : styles.cellDigit,
                        ].join(' ')}
                        onClick={() => togglePunch(col, row)}
                        onMouseEnter={(e) => handleCellHover(e, col, row)}
                        onMouseLeave={handleCellLeave}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Column numbers */}
        <div className={styles.colNumbers}>
          {colMarkers.map((label, i) => (
            <div key={i} className={styles.colNumber}>{label}</div>
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className={styles.tooltip}
          style={{ left: tooltip.x, top: tooltip.y, transform: 'translate(-50%, -100%)' }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
}
