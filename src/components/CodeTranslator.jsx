import { useState } from 'react';
import examples from '../data/examples';
import styles from './CodeTranslator.module.css';

export default function CodeTranslator() {
  const [selectedId, setSelectedId] = useState(examples[0].id);
  const [modernLang, setModernLang] = useState('python');

  const example = examples.find(e => e.id === selectedId);

  return (
    <div className={styles.translator}>
      {/* Example selector */}
      <div className={styles.selector}>
        <label>Choose a program:</label>
        <select
          className={styles.dropdown}
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          {examples.map(ex => (
            <option key={ex.id} value={ex.id}>{ex.title}</option>
          ))}
        </select>
        <span className={styles.description}>{example.description}</span>
      </div>

      {/* Side-by-side panels */}
      <div className={styles.panels}>
        {/* Punch card / FORTRAN panel */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Punch Card Program</span>
            <span className={styles.langBadge}>{example.punchCardLanguage}</span>
          </div>
          <div className={styles.code}>
            {example.punchCardCode.map((line, i) => (
              <span key={i} className={styles.codeLine}>{line || ' '}</span>
            ))}
          </div>
        </div>

        {/* Modern code panel */}
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>Modern Equivalent</span>
            <div className={styles.langToggle}>
              <button
                className={`${styles.langBtn} ${modernLang === 'python' ? styles.langBtnActive : ''}`}
                onClick={() => setModernLang('python')}
              >
                Python
              </button>
              <button
                className={`${styles.langBtn} ${modernLang === 'javascript' ? styles.langBtnActive : ''}`}
                onClick={() => setModernLang('javascript')}
              >
                JavaScript
              </button>
            </div>
          </div>
          <div className={styles.code}>
            {example.modernCode[modernLang].split('\n').map((line, i) => (
              <span key={i} className={styles.codeLine}>{line || ' '}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Annotations */}
      {example.annotations && example.annotations.length > 0 && (
        <div className={styles.annotations}>
          <div className={styles.annotationsTitle}>How does the punch card code work?</div>
          {example.annotations.map((ann, i) => (
            <div key={i} className={styles.annotation}>
              <span className={styles.annotationLine}>Line {ann.line + 1}</span>
              <span>{ann.note}</span>
            </div>
          ))}
        </div>
      )}

      {/* Fun fact */}
      {example.funFact && (
        <div className={styles.funFact}>
          <span className={styles.funFactLabel}>Fun Fact:</span>
          {example.funFact}
        </div>
      )}
    </div>
  );
}
