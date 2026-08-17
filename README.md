✦ Notes App

A clean and aesthetic Notes App built with HTML, CSS, and JavaScript. It allows users to create, edit, delete, and search notes while automatically saving them in the browser using "localStorage".

✨ Features

- 📝 Create new notes
- ✏️ Edit existing notes
- 🗑️ Delete notes
- 🔍 Search notes by title or content
- ⚠️ Inline validation for empty title and content
- 🕐 Displays the last edited date and time
- 💾 Persists notes using "localStorage"
- 📱 Fully responsive design
- ✨ Smooth hover and entry animations
- 🤎 Premium warm aesthetic UI

🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Browser LocalStorage API

📂 Project Structure

Notes-App/
│
├── index.html
├── style.css
├── script.js
└── README.md

💾 How Data Is Stored

All notes are stored in the browser's "localStorage" under a single "notes" key. Each note is represented as an object containing a unique ID, title, content, and "lastEdited" timestamp. Whenever a note is created, edited, or deleted, the updated notes array is converted into JSON and saved back to "localStorage". When the application loads, the stored data is retrieved and displayed automatically.

🚀 How to Run

1. Clone this repository:

git clone YOUR_REPOSITORY_URL

2. Open the project folder.

3. Open "index.html" in your browser.

No server or additional dependencies are required.

🎯 Project Requirements

This project demonstrates:

- CRUD functionality
- Form validation
- Search and filtering
- Local data persistence
- Dynamic DOM manipulation
- Date and time handling
- Responsive UI development

📸 Demo

Add a screenshot or screen recording of the project here.

🌱 Future Improvements

Possible future improvements include:

- Dark mode
- Note categories
- Pin important notes
- Sort notes by date
- Color labels
- Export notes
- Markdown support

👩‍💻 Author

Zainab Mustafa

Frontend Developer | HTML • CSS • JavaScript • React

---

⭐ If you like this project, consider giving the repository a star!
