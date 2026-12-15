import { useParams } from "react-router";

export default function RecipeDetailPage() {
  const { id } = useParams();
  return (
    <>
      <h1>Recipe #{id}</h1>
      <p>Ingredients and steps will appear here.</p>
    </>
  );
}