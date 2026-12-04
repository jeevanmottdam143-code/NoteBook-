// The diary page: title, mood, lined paper text, and voice note.
import { useEffect, useState } from 'react';
import { api } from '../api.js';
import VoiceRecorder from './VoiceRecorder.jsx';

const MOODS = ['🌙', '😊', '🔥', '💡', '😴', '😢', '🚀'];

export default function NoteEditor({ noteId, onClose }) {
  const isNew = noteId === 'new';
  const [note, setNote] = useState({ title: '', content: '', mood: '🌙', audio: '' });
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  // when editing an old note, load it from the server
  useEffect(() => {
    if (!isNew) {
      api.getNote(noteId).then(setNote).finally(() => setLoading(false));
    }
  }, [noteId, isNew]);

  async function save() {
    setSaving(true);
    try {
      const data = { ...note, title: note.title || 'Untitled' };
      if (isNew) await api.createNote(data);
      else await api.updateNote(noteId, data);
      onClose();
    } catch (err) {
      alert(err.message);
    }
    setSaving(false);
  }

  async function remove() {
    if (!confirm('Delete this page forever?')) return;
    await api.deleteNote(noteId);
    onClose();
  }

  if (loading) return <p className="empty">Opening your page...</p>;

  return (
    <div className="page">
      <header className="top">
        <button className="btn ghost" onClick={onClose}>← Back</button>
        <div className="row">
          {!isNew && <button className="btn danger" onClick={remove}>Delete</button>}
          <button className="btn" onClick={save} disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </header>

      <div className="moods">
        {MOODS.map((m) => (
          <button
            key={m}
            className={'mood-btn ' + (note.mood === m ? 'active' : '')}
            onClick={() => setNote({ ...note, mood: m })}
          >
            {m}
          </button>
        ))}
      </div>

      <input
        className="title-input"
        placeholder="Title..."
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
      />

      <textarea
        className="paper"
        placeholder="Write your thoughts, ideas or project plans here..."
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
      />

      <VoiceRecorder audio={note.audio} onChange={(a) => setNote({ ...note, audio: a })} />
    </div>
  );
}
