import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <main className="not-found">
      <div className="container">
        <h1>Page not found</h1>
        <p>
          The page you're looking for doesn't exist or was moved. Head back to
          the homepage to keep browsing.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </main>
  );
}