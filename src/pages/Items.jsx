import { useState } from "react";
import ItemCard from "../components/ItemCard.jsx";
import { items } from "../data/items.js";

export default function Items() {
  const [search, setSearch] = useState("");

  const visibleItems = items.filter((item) => {
    const searchText = search.toLowerCase();
    return (
      item.name.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText) ||
      item.area.toLowerCase().includes(searchText)
    );
  });

  return (
    <section>
      <div className="page-heading">
        <span className="eyebrow">THE COLLECTION</span>
        <h1>Explore places<span className="brand-dot">.</span></h1>
        <p>Find a place by its name, category or area.</p>
      </div>

      <div className="search-wrap">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search places..."
          aria-label="Search places"
        />
        {search && <button className="clear-search" onClick={() => setSearch("")} aria-label="Clear search">×</button>}
      </div>

      <p className="result-count">Showing <strong>{visibleItems.length}</strong> of <strong>{items.length}</strong> places</p>

      {visibleItems.length === 0 ? (
        <div className="empty-state">
          <span>⌕</span>
          <h2>No places found</h2>
          <p>Try another name, category or area.</p>
          <button className="secondary-button" onClick={() => setSearch("")}>Clear search</button>
        </div>
      ) : (
        <div className="places-grid">
          {visibleItems.map((item) => (
            <ItemCard item={item} key={item.id} />
          ))}
        </div>
      )}
    </section>
  );
}
