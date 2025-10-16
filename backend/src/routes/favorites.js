const express = require('express');
const { addFavorite, listFavorites, removeFavorite } = require('../controllers/favoritesController');
const { authenticate } = require('../middleware/auth');
const router = express.Router();

router.use(authenticate);
router.post('/', addFavorite);
router.get('/', listFavorites);
router.delete('/:id', removeFavorite);

module.exports = router;
