To-Do List
===========
A simple To-Do List application built using the MERN stack.
Frontend (React) runs on port 3000 and Backend (Node/Express with MongoDB) runs on port 5001.

------------------------------------------------------------
Setup Instructions
------------------------------------------------------------
1. Install dependencies
    npm install (in backend and frontend both)
    npm install dotenv (in backend)
    npm install mongoose (in backend)
    (This will create the node_modules folder)
  
------------------------------------------------------------
Running the App
------------------------------------------------------------

Backend (Node/Express)
   npm run dev
   Server will start at: http://localhost:5001

Frontend (React)
   npm start
   Frontend will run at: http://localhost:3000

------------------------------------------------------------
Features
------------------------------------------------------------

- Add a new note (title + content)
- View all notes
- Edit a note (updates both title and content)
- Delete a note
- Automatically updates the UI after changes

------------------------------------------------------------
Components
------------------------------------------------------------

1. App.js
   - Main container, handles state and API calls.

2. components/NoteInput.js
   - Input fields for title and content
   - Button to add a new note

3. components/NoteItem.js
   - Displays individual notes
   - Provides Edit and Delete functionality

------------------------------------------------------------
Backend Connection
------------------------------------------------------------

The frontend expects the backend to run at:
   http://localhost:5001

API Routes used:
   GET    /api/notes
   POST   /api/notes
   PUT    /api/notes/:id
   DELETE /api/notes/:id
