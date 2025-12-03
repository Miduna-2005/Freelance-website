import React from "react";
import { Link } from "react-router-dom";

const HomeNav = () => {
  return (
    <li>
      <Link to="/" className="active">Home</Link>
    </li>
  );
};

export default HomeNav;