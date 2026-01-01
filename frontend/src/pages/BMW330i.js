import React, { useState } from 'react';
import "../styles/styles.css";
import "../styles/honda.css";
import { Link } from 'react-router-dom';
import BMW330i from '../cars-images/BMW-330i.png';
import BMW330i2 from '../cars-images/BMW-330i(1).png';
import BMW330i3 from '../cars-images/BMW-330i(2).png';

function Honda() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [BMW330i, BMW330i2, BMW330i3];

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
      <h1>2021 BMW 330i</h1>
      <h2>$39,850</h2>
      <p>Details </p>
      <div class="specs">
        <div><strong>Make</strong><br/>BMW</div>
        <div><strong>Model</strong><br/>330i</div>
        <div><strong>Year</strong><br/>2021</div>
        <div><strong>Type</strong><br/>Sedan</div>
        <div><strong>Mileage</strong><br/>18,200 miles</div>
        <div><strong>Transmission</strong><br/>Automatic</div>
        <div><strong>Fuel Type</strong><br/>Gasoline</div>
        <div><strong>Color</strong><br/>Black</div>
      </div>

      <div class="description">
        <h3>Description</h3>
        <p>
          The 2021 BMW 330i is a sporty and comfortable luxury sedan.
          It has a turbocharged 2.0L engine with 255 horsepower. You can choose rear-wheel o
          r all-wheel drive. The interior includes a touchscreen with Apple CarPlay and Android Auto.
          It’s known for smooth handling and a stylish design. Great for daily driving and fun rides.
        </p>
      </div>
    </div>
      </section>
    </>
  )
}

export default Honda;