// Checks the login token. Put this before any route that needs a logged-in user.
const jwt = require('jsonwebtoken');

module.exports = function auth(req, res, next) {
  const header = req.headers.authorization || ''; // looks like: "Bearer <token>"
  const token = header.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Please log in' });

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = data.id; // remember who is calling
    next();
  } catch {
    res.status(401).json({ message: 'Session expired, log in again' });
  }
};
