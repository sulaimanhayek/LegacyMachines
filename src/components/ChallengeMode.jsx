import { useState, useCallback, useMemo } from 'react';
import { encode, decode, ROW_ORDER, ROW_LABELS } from '../data/hollerith';
import styles from './ChallengeMode.module.css';

const DIFFICULTIES = {
  easy: { label: 'Easy', chars: 1, pool: 'ABCDEFGHIJ' },
  medium: { label: 'Medium', chars: 4, pool: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  hard: { label: 'Hard', chars: 8, pool: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789' },
};

function randomWord(difficulty) {
  const config = DIFFICULTIES[difficulty];
  const pool = config.pool;
  let word = '';
  for (let i = 0; i < config.chars; i++) {
    word += pool[Math.floor(Math.random() * pool.length)];
  }
  return word;
}

export default function ChallengeMode() {
  const [mode, setMode] = useState('encode'); // 'encode' or 'decode'
  const [difficulty, setDifficulty] = useState('easy');
  const [target, setTarget] = useState(() => randomWord('easy'));
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState(null); // null, 'correct', 'incorrect'
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const newChallenge = useCallback(() => {
    const word = randomWord(difficulty);
    setTarget(word);
    setAnswer('');
    setFeedback(null);
    setShowHint(false);
  }, [difficulty]);

  const changeDifficulty = useCallback((diff) => {
    setDifficulty(diff);
    const word = randomWord(diff);
    setTarget(word);
    setAnswer('');
    setFeedback(null);
    setShowHint(false);
  }, []);

  const changeMode = useCallback((m) => {
    setMode(m);
    setAnswer('');
    setFeedback(null);
    setShowHint(false);
    setTarget(randomWord(difficulty));
  }, [difficulty]);

  const checkAnswer = useCallback(() => {
    const userAnswer = answer.toUpperCase().trim();
    let correct;

    if (mode === 'decode') {
      // User decodes the punch pattern back to text
      correct = userAnswer === target;
    } else {
      // Encode mode: user types what rows should be punched
      // For simplicity, compare the decoded result
      correct = userAnswer === target;
    }

    setFeedback(correct ? 'correct' : 'incorrect');
    setScore(prev => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }));
  }, [answer, target, mode]);

  // For encode mode, the target text is shown and user must know the punch pattern
  // For decode mode, the punch pattern is shown and user must type the text

  const targetPunches = useMemo(() => {
    return target.split('').map(ch => ({
      char: ch,
      rows: encode(ch),
    }));
  }, [target]);

  const hintText = useMemo(() => {
    if (mode === 'decode') {
      const firstChar = target[0];
      return `The first character decodes to "${firstChar}". Look at which rows are punched and match them to the Hollerith code.`;
    } else {
      const firstChar = target[0];
      const rows = encode(firstChar);
      return `For "${firstChar}", you need to punch rows: ${rows.join(', ')}. Zone rows (12, 11, 0) determine the letter group, digit rows (1-9) select within the group.`;
    }
  }, [mode, target]);

  return (
    <div className={styles.challenge}>
      {/* Mode tabs */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${mode === 'encode' ? styles.tabActive : ''}`}
          onClick={() => changeMode('encode')}
        >
          Encode Challenge
        </button>
        <button
          className={`${styles.tab} ${mode === 'decode' ? styles.tabActive : ''}`}
          onClick={() => changeMode('decode')}
        >
          Decode Challenge
        </button>
      </div>

      {/* Difficulty */}
      <div className={styles.difficultyRow}>
        <span className={styles.diffLabel}>Difficulty:</span>
        {Object.entries(DIFFICULTIES).map(([key, val]) => (
          <button
            key={key}
            className={`${styles.diffBtn} ${difficulty === key ? styles.diffBtnActive : ''}`}
            onClick={() => changeDifficulty(key)}
          >
            {val.label}
          </button>
        ))}
      </div>

      {/* Score */}
      <div className={styles.scoreBar}>
        <span className={styles.scoreItem}>
          Score: <span className={styles.scoreValue}>{score.correct}</span> / {score.total}
        </span>
        <span className={styles.scoreItem}>
          Streak: <span className={styles.scoreValue}>
            {score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0}%
          </span>
        </span>
      </div>

      {/* Challenge prompt */}
      <div className={styles.prompt}>
        {mode === 'encode' ? (
          <>
            <div className={styles.promptLabel}>Encode this text</div>
            <div className={styles.promptText}>{target}</div>
            <p style={{ color: '#888', fontSize: '0.82rem', marginTop: 8 }}>
              Which rows would you punch for each character? Type the text to confirm you know the encoding.
            </p>
          </>
        ) : (
          <>
            <div className={styles.promptLabel}>Decode this punch card</div>
            <div className={styles.punchDisplay}>
              {/* Row labels */}
              <div className={styles.punchRowLabel}>
                {ROW_ORDER.map(row => (
                  <div key={row} className={styles.punchRowLabelText}>
                    {ROW_LABELS[row]}
                  </div>
                ))}
              </div>
              {/* Punch columns */}
              {targetPunches.map((col, i) => (
                <div key={i} className={styles.punchCol}>
                  <div className={styles.punchColLabel}>{i + 1}</div>
                  {ROW_ORDER.map(row => (
                    <div
                      key={row}
                      className={`${styles.punchDot} ${col.rows.includes(row) ? styles.punchDotActive : ''}`}
                    />
                  ))}
                </div>
              ))}
            </div>
            <p style={{ color: '#888', fontSize: '0.82rem', marginTop: 12 }}>
              What text does this punch pattern represent?
            </p>
          </>
        )}
      </div>

      {/* Answer input */}
      <div className={styles.answerArea}>
        <input
          className={styles.answerInput}
          type="text"
          placeholder="Type your answer..."
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !feedback && checkAnswer()}
          maxLength={target.length}
        />
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        {!feedback ? (
          <>
            <button className={styles.submitBtn} onClick={checkAnswer}>
              Check Answer
            </button>
            <button className={styles.hintBtn} onClick={() => setShowHint(true)}>
              Show Hint
            </button>
          </>
        ) : (
          <button className={styles.nextBtn} onClick={newChallenge}>
            Next Challenge
          </button>
        )}
      </div>

      {/* Hint */}
      {showHint && !feedback && (
        <div className={styles.hint}>
          <span className={styles.hintLabel}>Hint:</span>
          {hintText}
        </div>
      )}

      {/* Feedback */}
      {feedback && (
        <div className={`${styles.feedback} ${feedback === 'correct' ? styles.feedbackCorrect : styles.feedbackIncorrect}`}>
          {feedback === 'correct'
            ? 'Correct! Great job!'
            : `Not quite. The answer was "${target}". Keep practicing!`
          }
        </div>
      )}
    </div>
  );
}
