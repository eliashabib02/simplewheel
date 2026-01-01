import React, { useState } from 'react';
import "../styles/styles.css";
import "../styles/honda.css";
import { Link } from 'react-router-dom';
import hondacivic from '../cars-images/honda-civic.png';
import honda2 from '../cars-images/honda-2.png';
import honda from '../cars-images/Honda.png';

function Honda() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [hondacivic, honda2, honda];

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
        
        <div className="car-details">
          <h1>2023 Honda Civic</h1>
          <h2>$25,000</h2>
          <p>Details </p>
          <div className="specs">
            <div><strong>Make</strong><br />Honda</div>
            <div><strong>Model</strong><br />Civic</div>
            <div><strong>Year</strong><br />2023</div>
            <div><strong>Type</strong><br />Sedan</div>
            <div><strong>Mileage</strong><br />26,500 miles</div>
            <div><strong>Transmission</strong><br />Automatic</div>
            <div><strong>Fuel Type</strong><br />Gasoline</div>
            <div><strong>Color</strong><br />Silver</div>
          </div>

          <div className="description">
            <h3>Description</h3>
            <p>
              The 2023 Honda Civic is a stylish and reliable compact car.
              It comes with a fuel-efficient engine and a smooth ride.
              The interior is modern, with a touchscreen and smartphone connectivity.
              Safety features like lane assist and adaptive cruise control are standard.
              You can choose between sedan and hatchback models.
              It's great for both daily driving and long trips.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Honda;