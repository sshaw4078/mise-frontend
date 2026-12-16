import { useEffect, useState } from "react";

import { apiFetch } from "../api/client";
import { useAuth } from "../auth/AuthContext";

export default function FavoriteButton({ recipeId }) {
  const { token } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    if (!token) return;
    apiFetch("/me/favorites", { token })
      .then((favorites) => setIsFavorite(favorites.some((recipe) => recipe.id === recipeId)))
      .catch(() => setIsFavorite(false));
  }, [recipeId, token]);

  if (!token) return null;

  const toggleFavorite = async () => {
    setIsBusy(true);
    try {
      await apiFetch(`/me/favorites/${recipeId}`, {
        token,
        method: isFavorite ? "DELETE" : "POST",
      });
      setIsFavorite((previous) => !previous);
    } catch (e) {
      window.alert(e.message);
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <button
      type="button"
      className="secondary favorite-button"
      aria-pressed={isFavorite}
      onClick={toggleFavorite}
      disabled={isBusy}
    >
      {isFavorite ? "♥ Saved" : "♡ Save"}
    </button>
  );
}