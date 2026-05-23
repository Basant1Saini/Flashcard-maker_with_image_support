import React, { useState } from 'react';
import styles from './Card.module.css';

export default function Card({ card, onDelete }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={styles.scene} onClick={() => setFlipped(!flipped)}>
      <div className={`${styles.card} ${flipped ? styles.flipped : ''}`}>
        <div className={styles.front}>
          {card.image && <img src={card.image} alt="card" className={styles.img} />}
          <p>{card.question}</p>
        </div>
        <div className={styles.back}>
          <p>{card.answer}</p>
        </div>
      </div>
      {onDelete && (
        <button
          className={styles.deleteBtn}
          onClick={(e) => { e.stopPropagation(); onDelete(card.id); }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
