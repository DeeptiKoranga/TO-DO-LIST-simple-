import React, { useState, useEffect } from "react";
import NoteInput from "./components/NoteInput";
import NoteItem from "./components/NoteItem";
import "./App.css";


function App() {
  const [notes, setNotes] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  // GET all notes
  const fetchNotes = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/notes");
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  // POST create note
  const addNote = async () => {
    if (!newTitle.trim() || !newContent.trim()) return;

    try {
      const res = await fetch("http://localhost:5001/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, content: newContent }),
      });
      const data = await res.json();
      setNotes([...notes, data]);
      setNewTitle("");
      setNewContent("");
    } catch (err) {
      console.error("Error adding note:", err);
    }
  };

  // PUT update note
  const editNote = async (id) => {
    const note = notes.find((n) => n._id === id);
    const updatedTitle = prompt("Edit title:", note.title);
    const updatedContent = prompt("Edit content:", note.content);
    if (!updatedTitle || !updatedContent) return;

    try {
      const res = await fetch(`http://localhost:5001/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: updatedTitle, content: updatedContent }),
      });
      const data = await res.json();
      setNotes(notes.map((n) => (n._id === id ? data : n)));
    } catch (err) {
      console.error("Error updating note:", err);
    }
  };

  // DELETE note
  const deleteNote = async (id) => {
    try {
      await fetch(`http://localhost:5001/api/notes/${id}`, { method: "DELETE" });
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  return (
      <div  className="container">
        <h2 >
          My TO-DO List
        </h2>

        <NoteInput
          title={newTitle}
          setTitle={setNewTitle}
          content={newContent}
          setContent={setNewContent}
          addNote={addNote}
        />

        <ul>
          {notes.map((note) => (
            <NoteItem
              key={note._id}
              note={note}
              editNote={editNote}
              deleteNote={deleteNote}
            />
          ))}
        </ul>
      </div>
  );
}

export default App;
