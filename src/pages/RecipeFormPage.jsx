import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { apiFetch } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import IngredientRow from "../components/IngredientRow";

const EMPTY_DETAILS = {
  title: "",
  description: "",
  instructions: "",
  servings: 4,
  prepMinutes: "",
  cookMinutes: "",
  isPublic: true,
};

function newIngredient() {
  return { key: crypto.randomUUID(), name: "", quantity: "", unit: "each", note: "" };
}

function toNumberOrNull(value) {
  return value === "" ? null : Number(value);
}

export default function RecipeFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const { token, currentUser } = useAuth();
  const navigate = useNavigate();

  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [ingredients, setIngredients] = useState([newIngredient()]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [allTags, setAllTags] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [ownerId, setOwnerId] = useState(null);
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiFetch("/tags")
      .then(setAllTags)
      .catch(() => setAllTags([]));
  }, []);

  useEffect(() => {
    if (!id) return;
    apiFetch(`/recipes/${id}`, { token })
      .then((recipe) => {
        setOwnerId(recipe.user_id);
        setDetails({
          title: recipe.title,
          description: recipe.description ?? "",
          instructions: recipe.instructions,
          servings: recipe.servings,
          prepMinutes: recipe.prep_minutes ?? "",
          cookMinutes: recipe.cook_minutes ?? "",
          isPublic: recipe.is_public,
        });
        setIngredients(
          recipe.ingredients.map((item) => ({
            key: crypto.randomUUID(),
            name: item.name,
            quantity: Number(item.quantity),
            unit: item.unit,
            note: item.note ?? "",
          })),
        );
        setSelectedTags(recipe.tags);
      })
      .catch((e) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, [id, token]);

  const updateDetail = (event) => {
    const { name, value, type, checked } = event.target;
    setDetails((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
  };

  const updateIngredient = (key, field, value) => {
    setIngredients((previous) =>
      previous.map((row) => (row.key === key ? { ...row, [field]: value } : row)),
    );
    if (field === "name" && value.trim().length >= 2) {
      apiFetch(`/ingredients?search=${encodeURIComponent(value.trim())}`)
        .then(setSuggestions)
        .catch(() => setSuggestions([]));
    }
  };

  const removeIngredient = (key) => {
    setIngredients((previous) => previous.filter((row) => row.key !== key));
  };

  const toggleTag = (tagName) => {
    setSelectedTags((previous) =>
      previous.includes(tagName)
        ? previous.filter((name) => name !== tagName)
        : [...previous, tagName],
    );
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setError(null);

    const recipe = {
      ...details,
      servings: Number(details.servings),
      prepMinutes: toNumberOrNull(details.prepMinutes),
      cookMinutes: toNumberOrNull(details.cookMinutes),
      ingredients: ingredients.map(({ name, quantity, unit, note }) => ({
        name: name.trim(),
        quantity: Number(quantity),
        unit,
        note: note.trim(),
      })),
      tags: selectedTags,
    };

    try {
      const saved = await apiFetch(isEditing ? `/recipes/${id}` : "/recipes", {
        token,
        method: isEditing ? "PUT" : "POST",
        body: recipe,
      });
      navigate(`/recipes/${saved.id}`);
    } catch (e) {
      setError(e.message);
      setIsSaving(false);
    }
  };

  if (isLoading) return <p>Loading recipe…</p>;
  if (isEditing && currentUser && ownerId && ownerId !== currentUser.id) {
    return <p role="alert">You can only edit your own recipes.</p>;
  }

  return (
    <>
      <h1>{isEditing ? "Edit recipe" : "New recipe"}</h1>
      <form className="recipe-form" onSubmit={onSubmit}>
        <label>
          Title
          <input name="title" required value={details.title} onChange={updateDetail} />
        </label>
        <label>
          Description
          <textarea
            name="description"
            rows="2"
            value={details.description}
            onChange={updateDetail}
          />
        </label>

        <div className="form-row">
          <label>
            Servings
            <input
              type="number"
              name="servings"
              min="1"
              required
              value={details.servings}
              onChange={updateDetail}
            />
          </label>
          <label>
            Prep (minutes)
            <input
              type="number"
              name="prepMinutes"
              min="0"
              value={details.prepMinutes}
              onChange={updateDetail}
            />
          </label>
          <label>
            Cook (minutes)
            <input
              type="number"
              name="cookMinutes"
              min="0"
              value={details.cookMinutes}
              onChange={updateDetail}
            />
          </label>
        </div>

        <fieldset>
          <legend>Ingredients</legend>
          {ingredients.map((ingredient, index) => (
            <IngredientRow
              key={ingredient.key}
              ingredient={ingredient}
              position={index + 1}
              onChange={updateIngredient}
              onRemove={removeIngredient}
              canRemove={ingredients.length > 1}
            />
          ))}
          <datalist id="ingredient-suggestions">
            {suggestions.map((suggestion) => (
              <option key={suggestion.id} value={suggestion.name} />
            ))}
          </datalist>
          <button
            type="button"
            className="secondary"
            onClick={() => setIngredients((previous) => [...previous, newIngredient()])}
          >
            + Add ingredient
          </button>
        </fieldset>

        <label>
          Steps (one per line)
          <textarea
            name="instructions"
            rows="6"
            required
            value={details.instructions}
            onChange={updateDetail}
          />
        </label>

        <fieldset>
          <legend>Tags</legend>
          <div className="tag-options">
            {allTags.map((tag) => (
              <label key={tag.id}>
                <input
                  type="checkbox"
                  checked={selectedTags.includes(tag.name)}
                  onChange={() => toggleTag(tag.name)}
                />
                {tag.name}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isPublic"
            checked={details.isPublic}
            onChange={updateDetail}
          />
          Public (anyone can see this recipe)
        </label>

        <button disabled={isSaving}>{isSaving ? "Saving…" : "Save recipe"}</button>
        {error && <output>{error}</output>}
      </form>
    </>
  );
}