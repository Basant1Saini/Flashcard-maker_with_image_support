# Flashcard Maker with Image Support

A fast, lightweight flashcard app that lets you create, manage, and study flashcards with image support — right in your browser.

---

## Features

- 📝 Create flashcards with a question, answer, and optional image
- 🖼️ Image support for PNG, JPG, and GIF formats
- 🔄 Study mode with smooth flip animation and prev/next navigation
- 📦 Import and export flashcard decks (JSON)
- 🗑️ Delete individual flashcards
- 💾 Persistent storage via LocalStorage (cards survive page refresh)
- 📱 Responsive design for desktop and mobile

---

## Getting Started

### Prerequisites

- Node.js >= 14.x
- npm >= 6.x

### Installation

```bash
# Clone the repository
git clone https://github.com/Basant1Saini/Flashcard-maker_with_image_support.git

# Navigate into the project
cd Flashcard-maker_with_image_support

# Install dependencies
npm install

# Start the development server
npm start
```

The app will be available at `http://localhost:3000`.

---

## Usage

1. Click **+ New Card** to open the card creation form
2. Enter a **question** and an **answer**
3. Optionally attach an **image** (PNG, JPG, GIF)
4. Click **Save** — the card is added to your deck
5. Click any card to **flip** it and reveal the answer
6. Click **📖 Study** to enter Study Mode and navigate cards one by one
7. Click **⬇ Export** to save your deck as a JSON file
8. Click **⬆ Import** to load a previously saved deck
9. Click **✕** on a card to delete it

---

## Project Structure

```
Flashcard-maker_with_image_support/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Card.js             # Flashcard with flip animation
│   │   ├── Card.module.css
│   │   ├── CardForm.js         # Form to create a new card
│   │   ├── CardForm.module.css
│   │   ├── Deck.js             # Grid view of all cards
│   │   ├── Deck.module.css
│   │   ├── StudyMode.js        # One-at-a-time study view
│   │   └── StudyMode.module.css
│   ├── utils/
│   │   ├── storage.js          # LocalStorage read/write
│   │   └── deckIO.js           # JSON import/export
│   ├── App.js                  # Root component
│   ├── App.module.css
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

---

## Tech Stack

| Layer          | Technology              |
|----------------|-------------------------|
| Frontend       | React 18                |
| Styling        | CSS Modules             |
| Storage        | LocalStorage            |
| Image Handling | Native File API (Base64)|
| Data Format    | JSON (import/export)    |

---

## Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

This project is licensed under the [MIT License](LICENSE).
