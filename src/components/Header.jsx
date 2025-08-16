import React from "react";
import './Header.css'
import logo from "./logo.jpg";

const Header = () => {
  return (
      <div className="header">
        <div className="logo">
          <img src={logo} alt="" />
          <h3>
            <b>Hi-Task</b>
          </h3>
        </div>
        <div className="features">
          <ul>
            <li>Features</li>
            <li>Solutions</li>
            <li>Plans</li>
            <li>Pricing</li>
            <li>Resources</li>
          </ul>
        </div>
        <div className="buttons">
          <button>
            <b>Login</b>
          </button>
        </div>
      </div>
  );
};

export default Header;
