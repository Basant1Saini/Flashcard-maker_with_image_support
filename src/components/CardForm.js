import React, { useState } from 'react';
import styles from './CardForm.module.css';

export default function CardForm({ onSave, onCancel }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [image, setImage] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setImage(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;
    onSave({ id: Date.now(), question, answer, image });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>New Flashcard</h2>
      <input placeholder="Question" value={question} onChange={(e) => setQuestion(e.target.value)} required />
      <textarea placeholder="Answer" value={answer} onChange={(e) => setAnswer(e.target.value)} required />
      <label className={styles.fileLabel}>
        📎 Attach Image (PNG, JPG, GIF)
        <input type="file" accept="image/png,image/jpeg,image/gif" onChange={handleImage} hidden />
      </label>
      {image && <img src={image} alt="preview" className={styles.preview} />}
      <div className={styles.actions}>
        <button type="submit" className={styles.save}>Save</button>
        <button type="button" className={styles.cancel} onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
