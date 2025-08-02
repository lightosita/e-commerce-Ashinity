import React from "react";
import { Link } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Shop from "../pages/Shop";
import Cloth from "../pages/Cloth";
import Clothdetails from "../pages/Clothdetails";
import Shopdetails from "../pages/Shopdetails";
export default function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/contact">Contact</Link>
        </li>
        <li>
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          <Link to="/cloth">Cloth</Link>
        </li>
      </ul>
    </nav>
  );
}
