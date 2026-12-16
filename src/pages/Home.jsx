import { Link } from "react-router-dom";
import { items } from "../data/items.js";

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">A LITTLE COLLECTION OF OUR CITY</span>
          <h1>Chittagong,<br /><em>through my eyes.</em></h1>
          <p>A small collection of places that make our city special. Explore the views, green spaces, hills and stories of Chittagong.</p>
          <Link to="/items" className="primary-button">Explore the collection <span>→</span></Link>
          <div className="hero-count"><strong>{items.length}</strong><span>places in this collection</span></div>
        </div>
        <div className="hero-image-wrap">
          <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Patenga%20sea%20beach%2CChittagong.jpg" alt="A scenic landscape" className="hero-image" />
          <div className="hero-image-note"><span>✦</span> Discover the city</div>
        </div>
      </section>

      <section className="home-intro">
        <div>
          <span className="eyebrow">START EXPLORING</span>
          <h2>Places worth knowing.</h2>
        </div>
        <p>From the sea to the hills, discover a few familiar places around Chittagong.</p>
      </section>

      <section className="featured-grid">
        {items.slice(0, 3).map((item) => (
          <Link to={`/items/${item.id}`} className="featured-place" key={item.id}>
            <img src={item.image} alt={item.name} />
            <span>{item.category}</span>
            <h3>{item.name}</h3>
          </Link>
        ))}
      </section>
      <div className="center-action"><Link to="/items" className="secondary-button">View all {items.length} places</Link></div>
    </div>
  );
}
