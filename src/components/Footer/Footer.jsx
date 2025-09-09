import React from "react";
import "./Footer.css";
import gmailIcon from "../../assets/gmail.png";
import instaIcon from "../../assets/insta.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>CheF</h3>
        <h3>Contact us:</h3>
        <div className="contact-block">
          <a href="mailto:yourmail@gmail.com" target="_blank">
            <img src={gmailIcon} alt="Gmail" width="30" height="30" /> hunters4567890@gmail.com
          </a>
         <a href="https://instagram.com/sway" target="_blank" rel="noopener noreferrer">
            <img src={instaIcon} alt="Instagram" width="30" height="30" /> adil._710
          </a>
          <p>© 2025 CheF</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
