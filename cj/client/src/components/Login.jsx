// Login and Sign up in one screen
import { useState } from 'react';
import { api } from '../api.js';

export default function Login({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = isSignup ? await api.register(form) : await api.login(form);
      onLogin(data);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="login-wrap">
      <div className="logo">CJ</div>
      <p className="tagline">Your galaxy notebook ✨</p>
      <form className="card login-card" onSubmit={submit}>
        {isSignup && (
          <input name="name" placeholder="Your name" value={form.name} onChange={change} />
        )}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} />
        {error && <p className="error">{error}</p>}
        <button className="btn" disabled={loading}>
          {loading ? 'Please wait...' : isSignup ? 'Create account' : 'Log in'}
        </button>
        <p className="switch" onClick={() => setIsSignup(!isSignup)}>
          {isSignup ? 'Already have an account? Log in' : 'New here? Sign up'}
        </p>
      </form>
    </div>
  );
}
