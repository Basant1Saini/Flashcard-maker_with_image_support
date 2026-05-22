# Flashcard Maker with Image Support

A fast, lightweight flashcard app that lets you create, manage, and study flashcards with image support — right in your browser.

---

## Features

- 📝 Create flashcards with a question, answer, and optional image
- 🖼️ Image support for PNG, JPG, and GIF formats
- 🔄 Study mode with smooth flip animation
- 📦 Import and export flashcard decks (JSON)
- 💾 Persistent storage via LocalStorage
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

1. Click **New Card** to open the card creation form
2. Enter a **question** and an **answer**
3. Optionally attach an **image** (PNG, JPG, GIF)
4. Click **Save** — the card is added to your deck
5. Switch to **Study Mode** to flip through your cards
6. Use **Export** to save your deck as a JSON file
7. Use **Import** to load a previously saved deck

---

## Project Structure

```
Flashcard-maker_with_image_support/
├── public/             # Static assets
├── src/
│   ├── components/     # React components (Card, Deck, StudyMode, etc.)
│   ├── utils/          # Helper functions (import/export, storage)
│   ├── App.js          # Root component
│   └── index.js        # Entry point
├── package.json
└── README.md
```

---

## Tech Stack

| Layer         | Technology              |
|---------------|-------------------------|
| Frontend      | React                   |
| Styling       | CSS / CSS Modules       |
| Storage       | LocalStorage            |
| Image Handling| Native File API         |
| Data Format   | JSON (import/export)    |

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
