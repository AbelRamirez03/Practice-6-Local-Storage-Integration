
document.addEventListener("DOMContentLoaded", () => {
    const saveBtn = document.getElementById("saveBtn");
    const notesContainer = document.getElementById("notesContainer");
    const noteTitle = document.getElementById("noteTitle");
    const noteText = document.getElementById("noteText");

    loadNotes(); //se cargan las notas al cargar la página

    saveBtn.addEventListener("click", () => {
        const title = noteTitle.value.trim();
        const text = noteText.value.trim();

        if (title === "" || text === "") {
            alert("Please fill in both fields.");
            return;
        }

        const note = { title, text };
        let notes = JSON.parse(localStorage.getItem("notes")) || [];
        notes.push(note);
        localStorage.setItem("notes", JSON.stringify(notes));

        noteTitle.value = "";
        noteText.value = "";

        displayNotes();
    });

    function loadNotes() {
        displayNotes();
    }

    function displayNotes() {
        const notes = JSON.parse(localStorage.getItem("notes")) || [];
        notesContainer.innerHTML = "";

        notes.forEach((note, index) => {
            const noteElement = document.createElement("div");
            noteElement.classList.add("note");

            const noteTitleEl = document.createElement("h3");
            noteTitleEl.textContent = note.title;

            const noteTextEl = document.createElement("p");
            noteTextEl.textContent = note.text;

            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add("delete-btn");
            deleteBtn.textContent = "×";
            deleteBtn.addEventListener("click", () => deleteNote(index));

            noteElement.appendChild(noteTitleEl);
            noteElement.appendChild(noteTextEl);
            noteElement.appendChild(deleteBtn);
            notesContainer.appendChild(noteElement);
        });
    }

    function deleteNote(index) {
        let notes = JSON.parse(localStorage.getItem("notes")) || [];
        notes.splice(index, 1);
        localStorage.setItem("notes", JSON.stringify(notes));
        displayNotes();
    }
});
