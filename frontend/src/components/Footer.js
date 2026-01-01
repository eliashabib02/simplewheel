import React from 'react'
import  '../styles/styles.css';
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
function Footer() {
  return (
   <footer>
      <div class="footer-container">
        <div class="footer-section">
          <h3>SimpleWheels Dealership</h3>
          <p>Chtoura<br />Main Road</p>
          <p>Phone: 78/882 338</p>
          <p>Email: info@SweetDrive.com</p>
        </div>
        <div class="footer-section">
          <h3>Hours</h3>
          <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
          <p>Saturday: 10:00 AM - 6:00 PM</p>
          <p>Sunday: Closed</p>
        </div>
        <div class="footer-section">
          <h3>Connect With Us</h3>
          <InstagramIcon /> <TwitterIcon /> <FacebookIcon />
        </div>
      </div>
      <div class="copyright">
        <p>&copy; 2025 SimpleWheels Dealership. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer