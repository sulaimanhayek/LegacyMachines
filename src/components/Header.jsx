import styles from './Header.module.css';

const TABS = [
  { id: 'explore', label: 'Explore' },
  { id: 'translate', label: 'Translate' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'challenge', label: 'Challenge' },
];

export default function Header({ activeTab, onTabChange }) {
  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.logo}>&#x1F4C7;</span>
          <div>
            <div className={styles.title}>LegacyMachines</div>
            <div className={styles.subtitle}>Interactive Punch Card Education</div>
          </div>
        </div>
      </div>
      <nav className={styles.nav}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`${styles.navBtn} ${activeTab === tab.id ? styles.navBtnActive : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
