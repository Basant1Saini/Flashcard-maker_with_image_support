import React, { useState, useEffect, useRef } from 'react';
import Deck from './components/Deck';
import CardForm from './components/CardForm';
import StudyMode from './components/StudyMode';
import { loadCards, saveCards } from './utils/storage';
import { exportDeck, importDeck } from './utils/deckIO';
import styles from './App.module.css';

export default function App() {
  const [cards, setCards] = useState(loadCards);
  const [showForm, setShowForm] = useState(false);
  const [studyMode, setStudyMode] = useState(false);
  const importRef = useRef();

  useEffect(() => saveCards(cards), [cards]);

  const addCard = (card) => {
    setCards((prev) => [...prev, card]);
    setShowForm(false);
  };

  const deleteCard = (id) => setCards((prev) => prev.filter((c) => c.id !== id));

  const handleImport = async (e) => {
    try {
      const imported = await importDeck(e.target.files[0]);
      setCards(imported);
    } catch {
      alert('Failed to import deck. Please use a valid JSON file.');
    }
    e.target.value = '';
  };

  if (studyMode) return <StudyMode cards={cards} onExit={() => setStudyMode(false)} />;

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>🃏 Flashcard Maker</h1>
        <div className={styles.actions}>
          <button className={styles.primary} onClick={() => setShowForm(true)}>+ New Card</button>
          <button onClick={() => setStudyMode(true)}>📖 Study</button>
          <button onClick={() => exportDeck(cards)}>⬇ Export</button>
          <button onClick={() => importRef.current.click()}>⬆ Import</button>
          <input ref={importRef} type="file" accept=".json" onChange={handleImport} hidden />
        </div>
      </header>

      {showForm && (
        <div className={styles.overlay}>
          <CardForm onSave={addCard} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <main className={styles.main}>
        <Deck cards={cards} onDelete={deleteCard} />
      </main>
    </div>
  );
}
