import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer slide-up delay-2">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>The Safeguard</h3>
            <p>Delivering accurate and timely news to keep you informed and protected.</p>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/blog">News</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Categories</h3>
            <ul>
              <li><a href="/categories/politics">Politics</a></li>
              <li><a href="/categories/technology">Technology</a></li>
              <li><a href="/categories/business">Business</a></li>
              <li><a href="/categories/health">Health</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Connect With Us</h3>
            <div className="social-icons">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedin /></a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} The Safeguard. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;