import React from "react";

function Navbar() {
  return (
    <nav>
      <h2>My Website</h2>
      <ul style={{ display: "flex", listStyle: "none", gap: "20px" }}>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
