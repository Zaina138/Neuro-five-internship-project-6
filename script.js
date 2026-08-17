// ================================
// Notes App
// ================================

const STORAGE_KEY = "myNotes";

let notes = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let editingNoteId = null;

// Elements
const noteForm = document.getElementById("noteForm");
const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");

const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");

const notesContainer = document.getElementById("notesContainer");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");

const noteCount = document.getElementById("noteCount");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

const formLabel = document.getElementById("formLabel");
const formHeading = document.getElementById("formHeading");

const emptyTitle = document.getElementById("emptyTitle");
const emptyText = document.getElementById("emptyText");


// ================================
// Save Notes to localStorage
// ================================

function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}


// ================================
// Generate Unique ID
// ================================

function generateId() {
    return Date.now().toString() + Math.random().toString(16).slice(2);
}


// ================================
// Format Date
// ================================

function formatDate(dateString) {
    const date = new Date(dateString);

    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });
}


// ================================
// Render Notes
// ================================

function renderNotes(list = notes) {

    notesContainer.innerHTML = "";

    noteCount.textContent = notes.length;

    if (list.length === 0) {

        emptyState.classList.remove("hidden");

        if (searchInput.value.trim() !== "") {
            emptyTitle.textContent = "No notes found";
            emptyText.textContent = "Try searching with another word or phrase.";
        } else {
            emptyTitle.textContent = "Nothing here yet";
            emptyText.textContent =
                "Create your first note and let your thoughts have a little home.";
        }

        return;
    }

    emptyState.classList.add("hidden");

    list.forEach((note) => {

        const noteCard = document.createElement("article");
        noteCard.className = "note-card";

        noteCard.innerHTML = `
            <h3 class="note-title">${escapeHTML(note.title)}</h3>

            <p class="note-content">${escapeHTML(note.content)}</p>

            <div class="note-footer">

                <span class="edited-time">
                    Last edited · ${formatDate(note.lastEdited)}
                </span>

                <div class="note-actions">

                    <button
                        class="action-btn edit-btn"
                        title="Edit note"
                        data-id="${note.id}"
                    >
                        ✎
                    </button>

                    <button
                        class="action-btn delete-btn"
                        title="Delete note"
                        data-id="${note.id}"
                    >
                        ×
                    </button>

                </div>

            </div>
        `;

        notesContainer.appendChild(noteCard);
    });
}


// ================================
// Prevent HTML Injection
// ================================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ================================
// Validation
// ================================

function validateForm() {

    let isValid = true;

    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    clearErrors();

    if (!title) {
        titleError.textContent = "Please enter a note title.";
        noteTitle.classList.add("invalid");
        isValid = false;
    }

    if (!content) {
        contentError.textContent = "Please enter some content.";
        noteContent.classList.add("invalid");
        isValid = false;
    }

    return isValid;
}


function clearErrors() {

    titleError.textContent = "";
    contentError.textContent = "";

    noteTitle.classList.remove("invalid");
    noteContent.classList.remove("invalid");
}


// ================================
// Add / Edit Note
// ================================

noteForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    // Editing existing note
    if (editingNoteId) {

        notes = notes.map((note) => {

            if (note.id === editingNoteId) {

                return {
                    ...note,
                    title: title,
                    content: content,
                    lastEdited: new Date().toISOString()
                };
            }

            return note;
        });

    }

    // Creating new note
    else {

        const newNote = {
            id: generateId(),
            title: title,
            content: content,
            lastEdited: new Date().toISOString()
        };

        notes.unshift(newNote);
    }

    saveToLocalStorage();

    resetForm();

    renderNotes();

});


// ================================
// Edit Note
// ================================

notesContainer.addEventListener("click", function (event) {

    const button = event.target.closest(".action-btn");

    if (!button) {
        return;
    }

    const id = button.dataset.id;

    if (button.classList.contains("edit-btn")) {
        editNote(id);
    }

    if (button.classList.contains("delete-btn")) {
        deleteNote(id);
    }
});


function editNote(id) {

    const note = notes.find((item) => item.id === id);

    if (!note) {
        return;
    }

    editingNoteId = id;

    noteTitle.value = note.title;
    noteContent.value = note.content;

    formLabel.textContent = "EDIT NOTE";
    formHeading.textContent = "Make it even better";
    saveBtn.innerHTML = "<span>✓</span> Save Changes";

    cancelBtn.classList.add("show");

    clearErrors();

    document.querySelector(".note-editor").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    noteTitle.focus();
}


// ================================
// Delete Note
// ================================

function deleteNote(id) {

    const note = notes.find((item) => item.id === id);

    if (!note) {
        return;
    }

    const confirmed = confirm(`Delete "${note.title}"?`);

    if (!confirmed) {
        return;
    }

    notes = notes.filter((item) => item.id !== id);

    saveToLocalStorage();

    renderNotes(searchInput.value ? filterNotes() : notes);
}


// ================================
// Cancel Editing
// ================================

cancelBtn.addEventListener("click", function () {
    resetForm();
});


function resetForm() {

    editingNoteId = null;

    noteForm.reset();

    clearErrors();

    formLabel.textContent = "CREATE A NOTE";
    formHeading.textContent = "What's on your mind?";
    saveBtn.innerHTML = "<span>+</span> Add Note";

    cancelBtn.classList.remove("show");
}


// ================================
// Search Notes
// ================================

searchInput.addEventListener("input", function () {

    const query = searchInput.value.trim().toLowerCase();

    clearSearch.classList.toggle("show", query.length > 0);

    const filteredNotes = notes.filter((note) => {

        return (
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query)
        );

    });

    renderNotes(filteredNotes);
});


function filterNotes() {

    const query = searchInput.value.trim().toLowerCase();

    return notes.filter((note) => {

        return (
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query)
        );

    });
}


// ================================
// Clear Search
// ================================

clearSearch.addEventListener("click", function () {

    searchInput.value = "";

    clearSearch.classList.remove("show");

    renderNotes();

    searchInput.focus();
});


// ================================
// Remove Error While Typing
// ================================

noteTitle.addEventListener("input", function () {

    if (noteTitle.value.trim()) {
        noteTitle.classList.remove("invalid");
        titleError.textContent = "";
    }

});


noteContent.addEventListener("input", function () {

    if (noteContent.value.trim()) {
        noteContent.classList.remove("invalid");
        contentError.textContent = "";
    }

});


// ================================
// Initial Render
// ================================

renderNotes();