import React from "react";

function NoteItem({ note, editNote, deleteNote }) {
  return (
    <li>
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <div>
        <button
          onClick={() => editNote(note._id)}>
          Edit
        </button>
        <button
          onClick={() => deleteNote(note._id)}>
          Delete
        </button>
      </div>
    </li>
  );
}

export default NoteItem;
