const KEY = 'flashcards';

export const loadCards = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

export const saveCards = (cards) => {
  localStorage.setItem(KEY, JSON.stringify(cards));
};
