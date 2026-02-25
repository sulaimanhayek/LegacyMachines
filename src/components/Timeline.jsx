import timelineData from '../data/timeline';
import styles from './Timeline.module.css';

export default function Timeline() {
  return (
    <div className={styles.timeline}>
      <p className={styles.intro}>
        From weaving looms to billion-dollar computers, punch cards shaped the history of computing.
        Scroll through the milestones that made it all happen.
      </p>

      <div className={styles.track}>
        {timelineData.map((item, i) => (
          <div key={i} className={styles.milestone}>
            <div className={styles.icon}>{item.icon}</div>
            <div className={styles.dot} />
            <div className={styles.year}>{item.year}</div>
            <div className={styles.card}>
              <div className={styles.title}>{item.title}</div>
              <div className={styles.desc}>{item.description}</div>
              {item.funFact && (
                <div className={styles.funFact}>
                  <span className={styles.funFactLabel}>Did you know? </span>
                  {item.funFact}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.scrollHint}>Scroll horizontally to explore the full timeline</div>
    </div>
  );
}
