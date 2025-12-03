import React from "react";
import { Link } from "react-router-dom";

const CategoriesNav = ({ dropdownOpen, setDropdownOpen }) => {
  return (
    <li 
      className="dropdown"
      onMouseEnter={() => setDropdownOpen(true)}
      onMouseLeave={() => setDropdownOpen(false)}
    >
      <button 
        className="dropdown-toggle" 
        style={{ background: "none", border: "none", color: "inherit", cursor: "pointer" }}
      >
        Categories <i className="bi bi-chevron-down"></i>
      </button>
      {dropdownOpen && (
        <ul className="dropdown-menu">
          <li><Link to="/webdev">Web Development</Link></li>
          <li><Link to="/graphics">Graphic Design</Link></li>
          <li><Link to="/content-writing">Content Writing</Link></li>
          <li><Link to="/digital-marketing">Digital Marketing</Link></li>
        </ul>
      )}
    </li>
  );
};

export default CategoriesNav;