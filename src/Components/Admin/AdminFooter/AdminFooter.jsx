import React from "react";
import "./AdminFooter.css";
import FLogo from "../../../Assets/Logo.jpg";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";


const AdminFooter = () => {
  return (
    <footer className="admin-footer">
      <div className="admin-footer-container">

        {/* Left */}
        <div className="admin-footer-left">
          <h2 className="admin-footer-logo">
            <img src={FLogo} alt="footer-logo" />
            LACH
          </h2>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            A magni, laudantium
          </p>

        <div className="admin-social-icons">
            <FaInstagram />
            <FaFacebookF />
            <FaLinkedinIn />
            </div>
        </div>

        {/* Middle */}
        <div className="admin-footer-links">
          <h3>Links</h3>
          <a href="/Admin_home">Home</a>
          {/* <a href="#">About</a> */}
          {/* <a href="#">Contact</a> */}
        </div>

        {/* Right */}
        <div className="admin-footer-links">
          <h3>Categories</h3>
          <a href="/ViewCategory">Category</a>
          <a href="/ViewProducts">Products</a>
          <a href="/ViewNotification">Notifications</a>
          <a href="/Order">Orders</a>
          <a href="/ViewRegisteredUser">Registered Users</a>
        </div>

        {/* Contact */}
        <div className="admin-footer-contact">
          <h3>Contact</h3>
          <p>Malappuram, Kerala</p>
          <p>📞 +91 1234567890</p>
        </div>

      </div>

      {/* Bottom */}
      <div className="admin-footer-bottom">
        <p>© 2026 LACH. The Real Clothing Brand</p>
      </div>
    </footer>
  );
};

export default AdminFooter;
