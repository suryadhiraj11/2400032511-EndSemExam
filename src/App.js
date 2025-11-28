import React, { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Load notes from LocalStorage when app starts
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save to LocalStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (input.trim() === "") {
      alert("Enter a note!");
      return;
    }

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = input;
      setNotes(updated);
      setEditIndex(null);
    } else {
      setNotes([...notes, input]);
    }

    setInput("");
  };

  const editNote = (index) => {
    setInput(notes[index]);
    setEditIndex(index);
  };

  const deleteNote = (index) => {
    const updated = notes.filter((_, i) => i !== index);
    setNotes(updated);
  };

  return (
    <div className="app-container">
      <h2>📘 Student Notes App</h2>

      <input
        type="text"
        placeholder="Enter note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="input-box"
      />

      <button className="button" onClick={addNote}>
        {editIndex !== null ? "Update Note" : "Add Note"}
      </button>

      <div className="notes-container">
        <h3>📒 Saved Notes</h3>
        <ul style={{ padding: 0 }}>
          {notes.length === 0 && <p>No notes yet. Add one above!</p>}
          {notes.map((note, index) => (
            <li key={index} className="note-card">
              <span className="note-text">{note}</span>
              <div>
                <button
                  className="note-btn edit-btn"
                  onClick={() => editNote(index)}
                >
                  Edit
                </button>
                <button
                  className="note-btn delete-btn"
                  onClick={() => deleteNote(index)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
