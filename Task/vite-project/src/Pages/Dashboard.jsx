
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate
import RepoCard from "../components/RepoCard";
import "../styles/Dashboard.css";

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const [repos, setRepos] = useState([]);
  const navigate = useNavigate(); // <-- initialize navigation

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const res = await fetch(`https://api.github.com/search/repositories?q=${query}`);
    const data = await res.json();
    setRepos(data.items || []);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>GitHub Repo Finder</h2>
        <button
          className="favorites-button"
          onClick={() => navigate("/favorites")} // <-- navigate to favorites
        >
          ⭐ Favorites
        </button>
      </div>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search repositories..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="repo-grid">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
}
