import "../css/footer.css";

const Footer = () => {
  return (
    <>
      <footer>
    <div class="footer-container">
      <div class="footer-logo">
        <img src="logo_transparent.png" alt="footer-logo img" />
        <p>RungJa</p>
      </div>

      <div class="footer-column">
        <h4>Partnership</h4>
        <ul>
          <li><a href="#">Social Media</a></li>
          <li><a href="#">Branding</a></li>
        </ul>
      </div>

      <div class="footer-column">
        <h4>About</h4>
        <ul>
          <li><a href="#">Our Why</a></li>
          <li><a href="#">Our Work</a></li>
          <li><a href="#">Careers</a></li>
        </ul>
      </div>

      <div class="footer-column">
        <h4>Support</h4>
        <ul>
          <li><a href="#">Support Request</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>

    <div class="footer-column">
      <h4>Follow Us</h4>
      <div class="social-icons">
        <a href="#"><i class="fa-brands fa-tiktok"></i></a>
        <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="#"><i class="fa-brands fa-instagram"></i></a>
        <a href="#"><i class="fa-solid fa-phone"></i></a>
      </div>
    </div>
  </div>

    <div class="footer-bottom">
      <p>All Rights Reserved 2025 <a 
        href="#">Privacy Policy</a></p>
    </div>
  </footer>
    </>
  )
}

export default Footer
