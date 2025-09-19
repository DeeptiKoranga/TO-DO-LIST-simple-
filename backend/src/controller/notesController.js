import Notes from "../model/mnotes.js";

//GET all notes
export async function getAllNotes(req, res) {
  try {
    const notes = await Notes.find();
    res.status(200).json(notes);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// POST create note
export async function createNotes(req, res) {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "Title and content required" });
    }

    const note = new Notes({ title, content });
    await note.save();

    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// PUT update note by id
export async function updateNotes(req, res) {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    const note = await Notes.findByIdAndUpdate(
      id,
      { title, content },
      { new: true, runValidators: true }
    );

    if (!note) return res.status(404).json({ error: "Note not found" });

    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// DELETE note by id
export async function deleteNotes(req, res) {
  try {
    const { id } = req.params;
    const note = await Notes.findByIdAndDelete(id);

    if (!note) return res.status(404).json({ error: "Note not found" });

    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}