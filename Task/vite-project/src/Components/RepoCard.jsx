import React from "react";
import "../App.css";

export default function RepoCard({ repo, onRemove }) {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  const isFavorited = favorites.some((f) => f.id === repo.id);

  const toggleFavorite = () => {
    let updated;
    if (isFavorited) {
      updated = favorites.filter((f) => f.id !== repo.id);
    } else {
      updated = [...favorites, repo];
    }
    localStorage.setItem("favorites", JSON.stringify(updated));
    window.location.reload();
  };

  return (
    <div className="repo-card">
      <h3>{repo.name}</h3>
      <p>{repo.description || "No description"}</p>
      <div className="repo-info">
        <span>⭐ {repo.stargazers_count}</span>
        <span>{repo.language}</span>
      </div>
      <a href={repo.html_url} target="_blank" rel="noreferrer">
        View on GitHub
      </a>
      <button onClick={toggleFavorite}>
        {isFavorited ? "Remove Favorite" : "⭐ Add to Favorites"}
      </button>
    </div>
  );
}
