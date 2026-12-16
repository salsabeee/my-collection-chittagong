import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="place-card">
      <Link to={`/items/${item.id}`} className="place-image-link" aria-label={`View ${item.name}`}>
        <img className="place-image" src={item.image} alt={item.name} />
        <span className="image-icon">{item.icon}</span>
      </Link>
      <div className="place-card-content">
        <span className="category-label">{item.category}</span>
        <h2>{item.name}</h2>
        <p className="place-area">⌖ {item.area}</p>
        <p className="place-description">{item.description}</p>
        <Link className="text-link" to={`/items/${item.id}`}>
          Explore place <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
