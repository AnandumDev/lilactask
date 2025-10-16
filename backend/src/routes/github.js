const express = require('express');
const { searchGitHub } = require('../controllers/githubController');
const router = express.Router();

router.get('/:keyword', searchGitHub);

module.exports = router;

