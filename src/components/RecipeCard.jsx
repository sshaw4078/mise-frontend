import { Link } from "react-router";

import TagList from "./TagList";

export default function RecipeCard({ recipe }) {
  const totalMinutes = (recipe.prep_minutes ?? 0) + (recipe.cook_minutes ?? 0);
  const details = [
    totalMinutes > 0 && `${totalMinutes} min`,
    `Serves ${recipe.servings}`,
    `by ${recipe.author}`,
    !recipe.is_public && "Private",
  ].filter(Boolean);

  return (
    <article className="recipe-card">
      <h2>
        <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
      </h2>
      {recipe.description && <p>{recipe.description}</p>}
      <p className="recipe-meta">{details.join(" · ")}</p>
      <TagList tags={recipe.tags} />
    </article>
  );
}