import React from "react";
import Navbar from "./components/Navbar.jsx";
import ListBarang from "./components/ListBarang.jsx";
import Nyeh from "./components/Nyeh.jsx";
import Footer from "./components/Footer.jsx";
import ContactSection from "./components/ContactSection.jsx";
import CircularGallery from "./components/CircularGallery.jsx";
import "./css/dev.css"

const Landing = () => {
  return (
    <>
      <Navbar />
      <Nyeh />
      <ListBarang />
      <ContactSection />
      <div>
        <h1 className="dev" style={{ textAlign: "center", margin: "40px 0 20px 0" }}>
          Our Dev <sub>Kelompok 3</sub>
        </h1>
      </div>
      <div style={{ height: "600px", position: "relative" }}>
        <CircularGallery
          bend={3}
          textColor="#000000"
          borderRadius={0.05}
          scrollEase={0.02}
        />
      </div>
      <Footer />
    </>
  );
};

export default Landing;
