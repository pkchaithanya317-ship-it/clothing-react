

import React, { useEffect, useState } from "react";
import "./Hero.css";

import banner1 from "../../../Assets/banner1.webp";
import banner2 from "../../../Assets/banner2.webp";
import banner3 from "../../../Assets/banner3.avif";

const slides = [
  {
    title: "Upto 50% off on all Men's Wear",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima optio quia a.",
    image: banner1,
    bg: "light",
  },
  {
    title: "Upto 30% off on all Women's Wear",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima optio quia a.",
    image: banner2,
    bg: "light",
  },
  {
    title: "Upto 70% off on Kids Wear",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima optio quia a.",
    image: banner3,
    bg: "light",
  },
];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className={`hero ${slides[index].bg}`}>
      <button className="arrow left" onClick={prevSlide} aria-label="Previous Slide">
        &#10094; {/* Left arrow */}
      </button>
      <button className="arrow right" onClick={nextSlide} aria-label="Next Slide">
        &#10095; {/* Right arrow */}
      </button>

      <div className="hero-container">
        <div className="hero-text">
          <h1>{slides[index].title}</h1>
          <p>{slides[index].desc}</p>
          <button>Order Now</button>
        </div>

        <div className="hero-image">
          <img src={slides[index].image} alt="shopping" />
        </div>
      </div>  

      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`dot ${index === i ? "active" : ""}`}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;


         

