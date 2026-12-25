import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Eventify.</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/create">Create Event</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
