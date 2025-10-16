const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./src/routes/auth');
const favoritesRoutes = require('./src/routes/favorites');
const githubRoutes = require('./src/routes/github');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/favorites', favoritesRoutes);
app.use('/search', githubRoutes);

app.get('/', (req, res) => res.json({ message: 'MERN GitHub Favorites Backend (JS) running' }));

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
