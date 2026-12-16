import { useEffect, useState } from "react";

import { apiFetch } from "../api/client";
import RecipeCard from "../components/RecipeCard";

export default function BrowsePage() {
  const [recipes, setRecipes] = useState([]);
  const [tags, setTags] = useState([]);
  const [filters, setFilters] = useState({ search: "", ingredient: "", tag: "" });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiFetch("/tags")
      .then(setTags)
      .catch(() => setTags([]));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value) params.set(key, value);
    }
    setIsLoading(true);
    apiFetch(`/recipes?${params}`)
      .then((data) => {
        setRecipes(data);
        setError(null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [filters]);

  const onSearch = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    setFilters({
      search: formData.get("search").trim(),
      ingredient: formData.get("ingredient").trim(),
      tag: formData.get("tag"),
    });
  };

  return (
    <>
      <h1>Browse recipes</h1>
      <form className="filters" onSubmit={onSearch} role="search">
        <label>
          Search
          <input type="search" name="search" placeholder="Recipe name" />
        </label>
        <label>
          Ingredient
          <input type="search" name="ingredient" placeholder="e.g. garlic" />
        </label>
        <label>
          Tag
          <select name="tag">
            <option value="">All tags</option>
            {tags.map((tag) => (
              <option key={tag.id} value={tag.name}>
                {tag.name}
              </option>
            ))}
          </select>
        </label>
        <button>Search</button>
      </form>

      {error && <p role="alert">{error}</p>}
      {isLoading && <p>Loading recipes…</p>}
      {!isLoading && !error && recipes.length === 0 && <p>No recipes match your search.</p>}

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </>
  );
}