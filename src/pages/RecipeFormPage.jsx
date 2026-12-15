import { useParams } from "react-router";

export default function RecipeFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  return (
    <>
      <h1>{isEditing ? "Edit recipe" : "New recipe"}</h1>
      <p>The recipe form will appear here.</p>
    </>
  );
}