const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readDb, writeDb, generateId } = require('../utils/db');
require('dotenv').config();

async function signup(req, res) {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });

  const db = readDb();
  if (db.users.find(u => u.username === username)) return res.status(409).json({ error: 'Username exists' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: generateId(), username, passwordHash };
  db.users.push(user);
  writeDb(db);
  res.status(201).json({ message: 'User created' });
}

async function login(req, res) {
  const { username, password } = req.body;
  const db = readDb();
  const user = db.users.find(u => u.username === username);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ userId: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token });
}

module.exports = { signup, login };
