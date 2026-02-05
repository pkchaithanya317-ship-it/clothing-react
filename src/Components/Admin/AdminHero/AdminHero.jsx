

import React, { useEffect, useState } from "react";
import "./AdminHero.css";

import banner1 from "../../../Assets/photoadmin.avif";

const slides = [
  {
    title: "Upto 50% off on all Men's Wear",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima optio quia a.",
    image: banner1,
    bg: "light",
  },

];

const AdminHero = () => {
  
  return (
   <div
  className="admin-hero-container"
  style={{ backgroundImage: `url(${banner1})` }}
>
  <div className="admin-hero-text">
    <h1>L A C H Clothing</h1>
    <p>Welcome to Admin Panel</p>
    {/* <button>LOGIN</button> */}
  </div>
</div>
  )
};

export default AdminHero;


         

