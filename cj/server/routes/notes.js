// Create, read, update, delete notes (CRUD). Every route needs login.
const router = require('express').Router();
const auth = require('../middleware/auth');
const Note = require('../models/Note');

router.use(auth);

// GET /api/notes  -> all my notes (newest first, without the heavy audio)
router.get('/', async (req, res) => {
  const notes = await Note.find({ user: req.userId }).select('-audio').sort({ updatedAt: -1 });
  res.json(notes);
});

// GET /api/notes/:id -> one note including its audio
router.get('/:id', async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, user: req.userId });
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
});

// POST /api/notes -> make a new note
router.post('/', async (req, res) => {
  const { title, content, mood, audio } = req.body;
  const note = await Note.create({
    user: req.userId,
    title,
    content,
    mood,
    audio: audio || '',
    hasAudio: !!audio,
  });
  res.json(note);
});

// PUT /api/notes/:id -> edit a note
router.put('/:id', async (req, res) => {
  const { title, content, mood, audio } = req.body;
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { title, content, mood, audio: audio || '', hasAudio: !!audio },
    { new: true }
  );
  if (!note) return res.status(404).json({ message: 'Note not found' });
  res.json(note);
});

// DELETE /api/notes/:id
router.delete('/:id', async (req, res) => {
  await Note.findOneAndDelete({ _id: req.params.id, user: req.userId });
  res.json({ message: 'Deleted' });
});

module.exports = router;
