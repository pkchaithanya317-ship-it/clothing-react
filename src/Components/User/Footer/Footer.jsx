import React from "react";
import "./Footer.css";
import FLogo from "../../../Assets/Logo.jpg";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left */}
        <div className="footer-left">
          <h2 className="footer-logo">
            <img src={FLogo} alt="footer-logo" />
            LACH
          </h2>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            A magni, laudantium
          </p>

        <div className="social-icons">
            <FaInstagram />
            <FaFacebookF />
            <FaLinkedinIn />
            </div>
        </div>

        {/* Middle */}
        <div className="footer-links">
          <h3>Links</h3>
          <a href="/">Home</a>
          {/* <a href="#">About</a> */}
          {/* <a href="#">Contact</a> */}
        </div>

        {/* Right */}
        <div className="footer-links">
          <h3>Categories</h3>
          {/* <a href="/TopRatedProducts">Top Rated</a> */}
          <a href="/KidsWear">Kid's Wear</a>
          <a href="/MensWear">Men's Wear</a>
          <a href="/WomensWear">Women's Wear</a>
          {/* <a href="/Products">Trending Items</a> */}
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Malappuram, Kerala</p>
          <p>📞 +91 1234567890</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 LACH. The Real Clothing Brand</p>
      </div>
    </footer>
  );
};

export default Footer;
