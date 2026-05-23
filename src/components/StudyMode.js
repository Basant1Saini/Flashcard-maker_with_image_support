import React, { useState } from 'react';
import Card from './Card';
import styles from './StudyMode.module.css';

export default function StudyMode({ cards, onExit }) {
  const [index, setIndex] = useState(0);

  if (cards.length === 0)
    return (
      <div className={styles.empty}>
        <p>No cards to study.</p>
        <button onClick={onExit}>Back</button>
      </div>
    );

  return (
    <div className={styles.container}>
      <p className={styles.counter}>{index + 1} / {cards.length}</p>
      <Card card={cards[index]} />
      <p className={styles.hint}>Click card to flip</p>
      <div className={styles.nav}>
        <button onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>← Prev</button>
        <button onClick={onExit} className={styles.exit}>Exit Study</button>
        <button onClick={() => setIndex((i) => Math.min(cards.length - 1, i + 1))} disabled={index === cards.length - 1}>Next →</button>
      </div>
    </div>
  );
}
