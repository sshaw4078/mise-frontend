import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

import { apiFetch } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import TagList from "../components/TagList";
import FavoriteButton from "../components/FavoriteButton";

/** Shows one recipe in full. Its author also gets Edit and Delete buttons. */
export default function RecipeDetailPage() {
  const { id } = useParams();
  const { token, currentUser } = useAuth();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    apiFetch(`/recipes/${id}`, { token })
      .then(setRecipe)
      .catch((e) => setError(e.message));
  }, [id, token]);

  if (error) return <p role="alert">{error}</p>;
  if (!recipe) return <p>Loading recipe…</p>;

  const isOwner = currentUser?.id === recipe.user_id;
  const details = [
    `By ${recipe.author}`,
    `Serves ${recipe.servings}`,
    recipe.prep_minutes != null && `Prep ${recipe.prep_minutes} min`,
    recipe.cook_minutes != null && `Cook ${recipe.cook_minutes} min`,
    !recipe.is_public && "Private",
  ].filter(Boolean);
  const steps = recipe.instructions.split("\n").filter((step) => step.trim());

  const onDelete = async () => {
    if (!window.confirm(`Delete "${recipe.title}"? This can't be undone.`)) return;
    try {
      await apiFetch(`/recipes/${id}`, { token, method: "DELETE" });
      navigate("/my-recipes");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <article className="recipe-detail">
      <h1>{recipe.title}</h1>
      <p className="recipe-meta">{details.join(" · ")}</p>
      <TagList tags={recipe.tags} />
      <FavoriteButton recipeId={recipe.id} />
      {recipe.description && <p>{recipe.description}</p>}

      {isOwner && (
        <div className="recipe-actions">
          <Link className="button" to={`/recipes/${id}/edit`}>
            Edit
          </Link>
          <button className="danger" onClick={onDelete}>
            Delete
          </button>
        </div>
      )}

      <section aria-labelledby="ingredients-heading">
        <h2 id="ingredients-heading">Ingredients</h2>
        <ul>
          {recipe.ingredients.map((item) => (
            <li key={`${item.ingredientId}-${item.unit}`}>
              {Number(item.quantity)} {item.unit !== "each" && item.unit} {item.name}
              {item.note && `, ${item.note}`}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading">Steps</h2>
        <ol>
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>
    </article>
  );
}