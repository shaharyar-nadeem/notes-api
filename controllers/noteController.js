const Note = require('../models/noteModel');

// Create Note
const createNote = async (req, res) => {
  const { title, content } = req.body;
  const note = await Note.create({ title, content });
  res.status(201).json(note);
};

// Get All Notes
const getNotes = async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
};

// Get Single Note
const getNote = async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
};

// Update Note
const updateNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(note);
};

// Delete Note
const deleteNote = async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: 'Note deleted' });
};

module.exports = { createNote, getNotes, getNote, updateNote, deleteNote };
