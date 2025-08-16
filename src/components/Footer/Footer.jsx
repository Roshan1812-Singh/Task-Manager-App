import React from "react";
import "./Footer.css";
import logo from "../logo.jpg";
import insta from "../Footer/instagram.jpg";
import facebook from "../Footer/facebook.jpg";
import twitter from "../Footer/twitter.png";
import google from "../Footer/google.png";
import lang from "../Footer/language.png";

const Footer = () => {
  return (
    <div className="main-footer">
      <div className="footer">
        <div className="logo">
          <img src={logo} alt="logo" />
          <h3>Hi-Task</h3>
        </div>
        <div className="about">
          <h3 style={{cursor: "pointer"}}>About</h3>
          <p>Whats Behind the Boards</p>
        </div>
        <div className="jobs">
          <h3 style={{cursor: "pointer"}}>Jobs</h3>
          <p>Learn about open roles in team</p>
        </div>
        <div className="app">
          <h3 style={{cursor: "pointer"}}>App</h3>
          <p>Download the App for your Desktop or Mobile Devices</p>
        </div>
        <div className="contact" style={{marginRight: 10}}>
          <h3 style={{cursor: "pointer"}}>Contact Us</h3>
          <p>Need Anything? Get in Touch</p>
        </div>
      </div>
      <div className="social">
        <div className="lang">
          <img src={lang} alt="language"/>
          <h3>English</h3>
        </div>
        <p>Privacy Policy</p>
        <p>Term</p>
        <p>Copyright © 2025 Atlassian</p>
        <a href="https://www.facebook.com/">
          <img src={facebook} alt="facebook"/>
        </a>
        <a href="https://www.instagram.com/">
          <img src={insta} alt="instagram"/>
        </a>
        <a href="https://www.twitter.com/">
          <img src={twitter} alt="twitter"/>
        </a>
        <a href="https://www.google.com/">
          <img src={google} alt="google"/>
        </a>
      </div>
    </div>
  );
};

export default Footer;
