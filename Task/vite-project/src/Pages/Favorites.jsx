import React, { useState, useEffect } from "react";
import RepoCard from "../components/RepoCard";
import "../App.css";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  const removeFavorite = (id) => {
    const updated = favorites.filter((f) => f.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="favorites-container">
      <h2>Your Favorite Repos</h2>
      {favorites.length === 0 ? (
        <p>No favorites added yet.</p>
      ) : (
        <div className="repo-grid">
          {favorites.map((repo) => (
            <RepoCard key={repo.id} repo={repo} onRemove={removeFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}
