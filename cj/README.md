# CJ 🌌 – Galaxy Notebook (PWA)

A diary / project notebook with a galaxy UI, lined-paper writing, and voice notes.

**Stack:** React (Vite) · Node.js + Express · MongoDB (Mongoose) · PWA

## Features
- Sign up / log in (JWT)
- Create, edit, delete notes with mood emoji
- Lined diary-paper writing style
- Voice recording (up to 60 seconds) saved with the note
- Search notes
- Installable on phone (PWA)

## Folder guide
```
cj/
├── server/                 ← backend (Node + Express + MongoDB)
│   ├── server.js           start point
│   ├── models/             User.js, Note.js (database shapes)
│   ├── routes/             auth.js (login), notes.js (CRUD)
│   └── middleware/auth.js  checks login token
└── client/                 ← frontend (React)
    ├── src/App.jsx         decides which screen to show
    ├── src/api.js          all backend calls
    ├── src/components/     Login, NotesList, NoteEditor, VoiceRecorder, Galaxy
    └── src/styles.css      galaxy theme
```

## Run it on your computer

You need Node.js and MongoDB (local) or a free MongoDB Atlas link.

**1. Backend**
```bash
cd server
npm install
cp .env.example .env      # then open .env and set MONGO_URI and JWT_SECRET
npm run dev
```

**2. Frontend** (new terminal)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5173

## Test as a PWA
```bash
cd client
npm run build
npm run preview
```
Open the preview link in Chrome → "Install app". Microphone and install need
**HTTPS** on a real phone, so deploy to get that (see below).

## Deploy (free)
- Database: MongoDB Atlas (free cluster) → copy the connection string to `MONGO_URI`
- Backend: Render.com → root folder `server`, start command `npm start`, add the env variables from `.env.example`
- Frontend: Vercel or Netlify → root folder `client`, build `npm run build`, output `dist`, env `VITE_API_URL=https://YOUR-BACKEND.onrender.com/api`
- Set `CLIENT_URL` on the backend to your frontend link.

## Push to GitHub
```bash
cd cj
git init
git add .
git commit -m "CJ galaxy notebook"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cj.git
git push -u origin main
```
(`.env` is in `.gitignore`, so your secrets stay safe.)
