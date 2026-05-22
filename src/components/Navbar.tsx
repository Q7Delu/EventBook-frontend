import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white sticky-top">
      <div className="container">

        <NavLink className="navbar-brand text-primary" to="/">
          ◆ EventBook
        </NavLink>

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-1">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/events">Eventi</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/users">Utenti</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/categories">Categorie</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/bookings">Prenotazioni</NavLink>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;