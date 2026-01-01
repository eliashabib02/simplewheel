import React, { useState } from 'react';
import "../styles/styles.css";
import "../styles/honda.css";
import { Link } from 'react-router-dom';
import MercedesGLB from '../cars-images/Mercedes-Benz-GLB-SUV.png';
import MercedesGLB1 from '../cars-images/Mercedes1.png';
import MercedesGLB2 from '../cars-images/Mercedes2.png';

function Honda() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [MercedesGLB, MercedesGLB1, MercedesGLB2];

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const selectImage = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <>
      <div className="honda-page-header">
        <Link to="/Inventory" className="btn">← Back to Inventory</Link>
      </div>
      
      <section className="honda-section">
        <div className="honda-wrapper">
          <div className="honda-image">
            <button className="arrow left" onClick={prevImage}>&#10094;</button>
            <img 
              id="mainImage" 
              src={images[currentImageIndex]} 
              alt="Honda civic" 
            />
            <button className="arrow right" onClick={nextImage}>&#10095;</button>

            <div className="thumbnail">
              {images.map((image, index) => (
                <img 
                  key={index}
                  src={image} 
                  alt={`Honda civic ${index + 1}`}
                  className={index === currentImageIndex ? 'active' : ''}
                  onClick={() => selectImage(index)}
                />
              ))}
            </div>
          </div>

          <div className="honda-text">
            <h3>Interested in this vehicle?</h3>
            <p>Fill out the form below and one of our sales representatives will contact you shortly.</p>
            
            <div className="form-honda">
              <label htmlFor="full-name">Full Name</label>
              <input type="text" id="full-name" name="full-name" placeholder="John Doe" />
            </div>

            <div className="form-honda">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" />
            </div>

            <div className="form-honda">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="(123) 456-7890" />
            </div>
            
            <div className="form-honda">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" placeholder="How can we help you today?"></textarea>
            </div>
            <button type="submit" className="btn">
                Submit
              </button>
          </div>
        </div>
        
        <div class="car-details">
                    <h1>2023 Mercedes-Benz GLB</h1>
                    <h2>$42,800</h2>
                    <p>Details </p>
                    <div class="specs">
                        <div><strong>Make</strong><br/>Mercedes-Benz</div>
                        <div><strong>Model</strong><br/>GLB</div>
                        <div><strong>Year</strong><br/>2023</div>
                        <div><strong>Type</strong><br/>SUV</div>
                        <div><strong>Mileage</strong><br/>12,400 miles</div>
                        <div><strong>Transmission</strong><br/>Automatic</div>
                        <div><strong>Fuel Type</strong><br/>Gasoline</div>
                        <div><strong>Color</strong><br/>Silver</div>
                    </div>

                    <div class="description">
                        <h3>Description</h3>
                        <p>
                            The 2023 Mercedes-Benz GLB is a compact luxury SUV with a d
                            istinctive boxy design. It offers seating for up to seven pa
                            ssengers with an optional third row. Powered by a 2.0L turboc
                            harged engine delivering 221 horsepower, it balances performanc
                            e and efficiency. The interior features the MBUX infotainment sy
                            stem, Apple CarPlay, and Android Auto. Standard safety features
                            include blind-spot alert and collision warning systems. With ampl
                            e cargo space and a comfortable ride,
                            it's well-suited for families and daily commuting.
                        </p>
                    </div>
                </div>
      </section>
    </>
  )
}

export default Honda;