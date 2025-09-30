import { Link } from "react-router-dom";
import "../css/navbar.css";

const Navbar = () => {
  return (
    <nav className="na">
      <nav class="navbar">
        <div class="baratas">
          <div class="ijo"></div>
          <div class="oren"></div>
        </div>
        <div class="sebelah_kiri">  
          <img src="Group 46.png" alt="" />
          <h1>RungJa</h1>
        </div>

        <div class="Tengah">
          <a href="#home" class="Home">
            Home
          </a>
          <a href="#makan" class="Makan">
            Makan
          </a>
          <a href="#about" class="About">
            About
          </a>
          <a href="#contact" class="Contact">
            Contact
          </a>
        </div>

        <button class="sebelah_kanan" ><Link to="/signup">Sign Up</Link></button>
      </nav>

      <section class="hero" id="home">
        <div class="hero-text">
          <h1>
            Perut Laper? <span class="highlight">Sokin</span> ke{" "}
            <span class="brand">RungJa</span>
          </h1>
          <p>
            <span class="edit">RungJa</span> hadir untuk menyediakan makanan
            enak <br /> dan ramah di dompet
          </p>
        </div>

        <div class="hero-image">
          <img src="Group 69.png" alt="" />
        </div>
        <div className="wave">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path
              fill="#2C3E50"
              fill-opacity="1"
              d="M0,192L48,208C96,224,192,256,288,266.7C384,277,480,267,576,256C672,245,768,235,864,234.7C960,235,1056,245,1152,250.7C1248,256,1344,256,1392,256L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
      </section>
    </nav>
  );
};

export default Navbar;
