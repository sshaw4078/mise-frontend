import { useEffect, useState } from "react";
import { Link } from "react-router";

import { apiFetch } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import RecipeCard from "../components/RecipeCard";

const TABS = { mine: "My recipes", favorites: "Favorites" };

export default function MyRecipesPage() {
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState("mine");
  const [recipes, setRecipes] = useState({ mine: [], favorites: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([apiFetch("/me/recipes", { token }), apiFetch("/me/favorites", { token })])
      .then(([mine, favorites]) => setRecipes({ mine, favorites }))
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [token]);

  const shownRecipes = recipes[activeTab];
  const emptyMessage =
    activeTab === "mine" ? "You haven't added any recipes yet." : "You haven't saved any recipes yet.";

  return (
    <>
      <div className="page-header">
        <h1>My recipes</h1>
        <Link className="button" to="/recipes/new">
          + New recipe
        </Link>
      </div>

      <div className="tabs" role="tablist" aria-label="Recipe lists">
        {Object.entries(TABS).map(([tab, label]) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            className={activeTab === tab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {label} ({recipes[tab].length})
          </button>
        ))}
      </div>

      {error && <p role="alert">{error}</p>}
      {isLoading && <p>Loading your recipes…</p>}
      {!isLoading && !error && shownRecipes.length === 0 && <p>{emptyMessage}</p>}

      <div className="recipe-grid">
        {shownRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </>
  );
}