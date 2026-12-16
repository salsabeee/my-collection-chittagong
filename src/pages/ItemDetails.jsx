import { Link, useParams } from "react-router-dom";
import { items } from "../data/items.js";

export default function ItemDetails() {
  const { id } = useParams();
  const item = items.find((place) => place.id === Number(id));

  if (!item) {
    return (
      <section className="empty-state detail-not-found">
        <span>?</span>
        <h1>Place not found</h1>
        <p>Sorry, we could not find a place with that ID.</p>
        <Link to="/items" className="primary-button">Back to places</Link>
      </section>
    );
  }

  return (
    <article className="detail-page">
      <Link to="/items" className="back-link">← Back to all places</Link>
      <div className="detail-image-wrap">
        <img src={item.image} alt={item.name} className="detail-image" />
        <span className="detail-image-icon">{item.icon}</span>
      </div>
      <div className="detail-content">
        <span className="category-label">{item.category}</span>
        <h1>{item.name}</h1>
        <p className="detail-area">⌖ {item.area}, Chittagong</p>
        <div className="detail-divider" />
        <h2>About this place</h2>
        <p>{item.description}</p>
        <p className="detail-note">This place is included in my collection of interesting places in Chittagong.</p>
        <Link to="/items" className="primary-button">Back to the collection <span>→</span></Link>
      </div>
    </article>
  );
}
