import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty-state not-found-page">
      <span className="error-number">404</span>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="primary-button">Go back home</Link>
    </section>
  );
}
