// One diary page / project note
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: 'Untitled', trim: true },
    content: { type: String, default: '' },
    mood: { type: String, default: '🌙' },
    audio: { type: String, default: '' },     // voice recording as base64 text
    hasAudio: { type: Boolean, default: false }, // quick flag so the list stays light
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

module.exports = mongoose.model('Note', noteSchema);
