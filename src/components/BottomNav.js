import React from "react";
import { FaStar, FaCog } from "react-icons/fa";

const BottomNav = () => {
  return (
    <nav className="bottom-nav">
      <div className="nav-item active">
        <FaStar />
        <span>Trending</span>
      </div>
      <div className="nav-item">
        <FaCog />
        <span>Settings</span>
      </div>
    </nav>
  );
};

export default BottomNav;
