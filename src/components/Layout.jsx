import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="site-shell">
      <header className="navbar">
        <NavLink to="/" end className="brand">
          <span className="brand-mark">MC</span>
          <span>my collection<span className="brand-dot">.</span></span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/items">Places</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Outlet />
      </main>

      <footer className="footer">
        <span>My Collection · Places in Chittagong</span>
        <span>Made for CSE-2340 Software Development 1</span>
      </footer>
    </div>
  );
}
