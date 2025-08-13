import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg    mr-5 ml-5 border-bottom"
        style={{ paddingLeft: "150px", paddingRight: "150px" }}
      >
        {/* Logo on left */}
        <Link className="navbar-brand" href="https://www.google.com" to="/">
          <img
            src="media/images/logo.svg"
            alt="logo"
            style={{ width: "150px" }}
          />
        </Link>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item active mx-3">
              <Link className="nav-link" href="https://www.google.com" to="signup">Signup</Link>
            </li>
            <li className="nav-item active mx-3">
              <Link className="nav-link" href="https://www.google.com" to="about">About</Link>
            </li>
            <li className="nav-item active mx-3">
              <Link className="nav-link" href="https://www.google.com" to="product">Product</Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" href="https://www.google.com" to="pricing">pricing</Link>
            </li>
            <li className="nav-item mx-3">
              <Link className="nav-link" href="https://www.google.com" to="support">Support</Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
