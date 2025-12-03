import React from "react";
import { Link } from "react-router-dom";

const FreelancersNav = () => {
  return (
    <li className="nav-item">
      <Link to="/top-freelancers" className="nav-link">
        Top Freelancers
      </Link>
    </li>
  );
};

export default FreelancersNav;