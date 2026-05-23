import React from 'react';
import Card from './Card';
import styles from './Deck.module.css';

export default function Deck({ cards, onDelete }) {
  if (cards.length === 0)
    return <p className={styles.empty}>No flashcards yet. Click <strong>New Card</strong> to get started!</p>;

  return (
    <div className={styles.grid}>
      {cards.map((card) => (
        <Card key={card.id} card={card} onDelete={onDelete} />
      ))}
    </div>
  );
}
