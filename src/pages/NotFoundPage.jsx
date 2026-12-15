import { Link } from "react-router";


export default function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p>
        That page does not exist. <Link to="/">Back to recipes</Link>
      </p>
    </>
  );
}