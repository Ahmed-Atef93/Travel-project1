import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
export default function Footer() {
  return (
     <footer className="footer">
      <div className="footer-content">
        <h3>TRAVEL.</h3>
        <p>Explore the world with us. Discover, Dream, and Travel!</p>

        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebook />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>

        <p className="copy">
          © {new Date().getFullYear()} Travel App. All Rights Reserved.
        </p>
      </div>
    </footer>
    
  )
}
