import React from 'react'
import { Link } from 'react-router-dom'
import { Navbar, Nav, Container } from "react-bootstrap";

export default function NavigationBar() {
  return (
  <div>
    <nav className='Navbar' expand="lg" style={{ background: "linear-gradient(to right, red, orange, yellow, green, blue)" }}>
      <h1>TRAVEL.</h1>
      <ul Type="none" className='nav-links'>
        <li><Link to='/'>Home</Link></li>
        <li><Link to="/egypt">Egypt</Link></li>
        <li><Link to="/brazil">Brazil</Link></li>
        <li><Link to="/usa">USA</Link></li>
        <li><Link to="/japan">Japan</Link></li>
        <li><Link to="/france">France</Link></li>
      </ul>
      <ul Type="none" className="right-links">
          <li><Link to="/weather">Weather</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
    </nav>
   
  </div>
  )
}
