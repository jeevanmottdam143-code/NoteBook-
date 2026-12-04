// Main screen: decides whether to show Login, the notes list, or the editor.
import { useState } from 'react';
import Galaxy from './components/Galaxy.jsx';
import Login from './components/Login.jsx';
import NotesList from './components/NotesList.jsx';
import NoteEditor from './components/NoteEditor.jsx';

export default function App() {
  // read saved login (so you stay logged in after closing the app)
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('cj_user') || 'null'));
  // editing = null (show list) | 'new' | a note id
  const [editing, setEditing] = useState(null);

  function handleLogin(data) {
    localStorage.setItem('cj_token', data.token);
    localStorage.setItem('cj_user', JSON.stringify(data.user));
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem('cj_token');
    localStorage.removeItem('cj_user');
    setUser(null);
    setEditing(null);
  }

  return (
    <>
      <Galaxy />
      <div className="app">
        {!user && <Login onLogin={handleLogin} />}
        {user && editing === null && (
          <NotesList user={user} onOpen={setEditing} onLogout={logout} />
        )}
        {user && editing !== null && (
          <NoteEditor noteId={editing} onClose={() => setEditing(null)} />
        )}
      </div>
    </>
  );
}
