import { useState } from 'react';
import Header from './components/Header';
import PunchCard from './components/PunchCard';
import CardReader from './components/CardReader';
import CodeTranslator from './components/CodeTranslator';
import Timeline from './components/Timeline';
import ChallengeMode from './components/ChallengeMode';
import usePunchCard from './hooks/usePunchCard';
import styles from './App.module.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('explore');
  const punchCard = usePunchCard();

  return (
    <div className={styles.app}>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className={styles.content}>
        {activeTab === 'explore' && (
          <>
            <h2 className={styles.sectionTitle}>Interactive Punch Card</h2>
            <p className={styles.sectionDesc}>
              Click on cells to punch holes, or type in the text box to automatically encode characters.
              Each column represents one character using the Hollerith code.
            </p>
            <PunchCard
              columns={punchCard.columns}
              togglePunch={punchCard.togglePunch}
              clearCard={punchCard.clearCard}
              setCardFromText={punchCard.setCardFromText}
              getDecodedChar={punchCard.getDecodedChar}
            />
            <CardReader
              decodedText={punchCard.decodedText}
              decodedTrimmed={punchCard.decodedTrimmed}
            />
          </>
        )}

        {activeTab === 'translate' && (
          <>
            <h2 className={styles.sectionTitle}>Code Translator</h2>
            <p className={styles.sectionDesc}>
              See how programs written on punch cards compare to modern code.
              Select an example to explore the differences.
            </p>
            <CodeTranslator />
          </>
        )}

        {activeTab === 'timeline' && (
          <>
            <h2 className={styles.sectionTitle}>History of Punch Cards</h2>
            <p className={styles.sectionDesc}>
              From 18th-century looms to the dawn of modern computing — explore the fascinating
              history of punch cards and their lasting impact.
            </p>
            <Timeline />
          </>
        )}

        {activeTab === 'challenge' && (
          <>
            <h2 className={styles.sectionTitle}>Challenge Mode</h2>
            <p className={styles.sectionDesc}>
              Test your knowledge! Encode text into punch card patterns or decode
              punch patterns back into text.
            </p>
            <ChallengeMode />
          </>
        )}
      </main>
    </div>
  );
}
