import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h2>Delissio<span className="dot">.</span></h2>
          <p><br/></p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
            <Link to="/Home">Home</Link>
            <Link to="/about">About</Link>
             <Link to="/menu">Menu</Link>
              <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/"></Link>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Surat, Gujarat</p>
          <p>+91 9876543210</p>
          <p>support@Restaurant.com</p>
        </div>
      </div>
      <hr />
      <p className="copyright">
        © 2026 Restaurant. All Rights Reserved.
      </p>
    </footer>
  );
}
export default Footer;