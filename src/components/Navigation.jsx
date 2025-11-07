import React from "react";
import "./Navigation.css";

const Navigation = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="navigation">
      <button onClick={() => scrollToSection("airdrop")}>Airdrop</button>
      <button onClick={() => scrollToSection("reviews")}>Reviews</button>
      <button onClick={() => scrollToSection("contact")}>Contact Us</button>
    </nav>
  );
};

export default Navigation;
