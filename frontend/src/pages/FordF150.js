import React, { useState } from 'react';
import "../styles/styles.css";
import "../styles/honda.css";
import { Link } from 'react-router-dom';
import FordF150 from '../cars-images/ford-f-150.png';
import FordF151 from '../cars-images/Ford1.png';
import FordF152 from '../cars-images/Ford2.png';

function Honda() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = [FordF150, FordF151, FordF152];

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
                    <h1>2020 Ford F-150</h1>
                    <h2>$55,000</h2>
                    <p>Details </p>
                    <div class="specs">
                        <div><strong>Make</strong><br/>Ford</div>
                        <div><strong>Model</strong><br/>F-150</div>
                        <div><strong>Year</strong><br/>2020</div>
                        <div><strong>Type</strong><br/>Truck</div>
                        <div><strong>Mileage</strong><br/>9,800 miles</div>
                        <div><strong>Transmission</strong><br/>Automatic</div>
                        <div><strong>Fuel Type</strong><br/>Gasoline</div>
                        <div><strong>Color</strong><br/>Black</div>
                    </div>

                    <div class="description">
                        <h3>Description</h3>
                        <p>
                            The 2020 Ford F-150 is a full-size pickup truck known for its
                            versatility and strength. It offers a range of engine options, including a 3.3L
                            V6 with 290 horsepower and a 5.0L V8 with 395 horsepower. Depending on the conf
                            iguration, it can tow up to 13,200 lbs and has a payload capacity of up to 3,270 lb
                            s . The F-150 features a high-strength, military-grade aluminum-alloy body for durabili
                            ty and weight savings. Inside, it provides modern amenities like the SYNC® infotainment sys
                            tem and available driver-assist technologies. With multiple trims and cab styles,
                            it's designed to meet a variety of needs, from work to daily driving.
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Honda;