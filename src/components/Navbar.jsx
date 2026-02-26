import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          🏥 CityCare Hospital
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink className="nav-link nav-hover" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-hover" to="/doctors">
                Doctors
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-hover" to="/appointments">
                Appointments
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-hover" to="/contact">
                Contact
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-hover" to="/login">
                Login
              </NavLink>
            </li>

            <li className="nav-item ms-3">
              <NavLink className="btn btn-primary px-3" to="/register">
                Register
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;