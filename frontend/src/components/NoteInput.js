import React from "react";

function NoteInput({ title, setTitle, content, setContent, addNote }) {
  return (
    <div className="note-input">
      <input 
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Work Title"/>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Description"/>
      <button
        onClick={addNote}>
        Add Note
      </button>
    </div>
  );
}

export default NoteInput;
