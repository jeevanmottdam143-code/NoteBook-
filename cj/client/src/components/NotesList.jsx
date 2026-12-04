// Home screen: all your notes as diary cards
import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function NotesList({ user, onOpen, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getNotes().then(setNotes).catch(() => {}).finally(() => setLoading(false));
  }, []);

  // simple search by title or text
  const shown = notes.filter((n) =>
    (n.title + n.content).toLowerCase().includes(search.toLowerCase())
  );

  const fmt = (d) =>
    new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="page">
      <header className="top">
        <div>
          <h1 className="logo small">CJ</h1>
          <p className="hello">Hi {user.name} 🌙</p>
        </div>
        <button className="btn ghost" onClick={onLogout}>Logout</button>
      </header>

      <input
        className="search"
        placeholder="🔍 Search your notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p className="empty">Loading stars...</p>}
      {!loading && shown.length === 0 && (
        <p className="empty">No notes yet. Tap + to write your first page ✍️</p>
      )}

      <div className="grid">
        {shown.map((n) => (
          <div key={n._id} className="card note-card" onClick={() => onOpen(n._id)}>
            <div className="note-top">
              <span className="mood">{n.mood}</span>
              {n.hasAudio && <span title="Has voice note">🎙️</span>}
            </div>
            <h3>{n.title}</h3>
            <p className="preview">{n.content.slice(0, 90) || 'Empty page'}</p>
            <small>{fmt(n.updatedAt)}</small>
          </div>
        ))}
      </div>

      <button className="fab" onClick={() => onOpen('new')} aria-label="New note">+</button>
    </div>
  );
}
