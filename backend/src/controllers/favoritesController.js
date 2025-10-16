const { readDb, writeDb, generateId } = require('../utils/db');

function addFavorite(req, res) {
  const { repoId, name, url, stars } = req.body;
  if (!repoId || !name || !url) return res.status(400).json({ error: 'repoId, name, url required' });

  const db = readDb();
  if (db.favorites.find(f => f.userId === req.user.userId && f.repoId === repoId.toString())) {
    return res.status(409).json({ error: 'Repo already favorited' });
  }

  const fav = {
    id: generateId(),
    userId: req.user.userId,
    repoId: repoId.toString(),
    name,
    url,
    stars: Number(stars) || 0,
    createdAt: new Date().toISOString()
  };

  db.favorites.push(fav);
  writeDb(db);
  res.status(201).json(fav);
}

function listFavorites(req, res) {
  const db = readDb();
  const list = db.favorites.filter(f => f.userId === req.user.userId);
  res.json(list);
}

function removeFavorite(req, res) {
  const db = readDb();
  const idx = db.favorites.findIndex(f => f.id === req.params.id && f.userId === req.user.userId);
  if (idx === -1) return res.status(404).json({ error: 'Favorite not found' });

  const removed = db.favorites.splice(idx, 1)[0];
  writeDb(db);
  res.json({ message: 'Removed', removed });
}

module.exports = { addFavorite, listFavorites, removeFavorite };
