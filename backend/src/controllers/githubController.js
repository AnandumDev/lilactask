const axios = require('axios');
require('dotenv').config();

async function searchGitHub(req, res) {
  const { keyword } = req.params;
  if (!keyword) return res.status(400).json({ error: 'Keyword required' });

  try {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(keyword)}&per_page=10`;
    const headers = { 'User-Agent': 'mern-github-backend-js' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;

    const response = await axios.get(url, { headers });
    const items = response.data.items.slice(0, 10);

    const mapped = items.map(it => ({
      repoId: it.id,
      name: it.full_name,
      url: it.html_url,
      stars: it.stargazers_count,
      language: it.language,
      description: it.description
    }));

    res.json(mapped);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'GitHub search error' });
  }
}

module.exports = { searchGitHub };
