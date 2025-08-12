import React from "react";

function Navbar() {
  return (
    <>
      <nav
        className="navbar navbar-expand-lg    mr-5 ml-5 border-bottom"
        style={{ paddingLeft: "150px", paddingRight: "150px" }}
      >
        {/* Logo on left */}
        <a className="navbar-brand" href="https://www.google.com">
          <img
            src="media/images/logo.svg"
            alt="logo"
            style={{ width: "150px" }}
          />
        </a>
 
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
         <ul className="navbar-nav">
  <li className="nav-item active mx-3">
    <a className="nav-link" href="https://www.google.com">Signup</a>
  </li>
  <li className="nav-item active mx-3">
    <a className="nav-link" href="https://www.google.com">About</a>
  </li>
  <li className="nav-item active mx-3">
    <a className="nav-link" href="https://www.google.com">Product</a>
  </li>
  <li className="nav-item mx-3">
    <a className="nav-link" href="https://www.google.com">Pricing</a>
  </li>
  <li className="nav-item mx-3">
    <a className="nav-link" href="https://www.google.com">Support</a>
   </li>
   </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
