import React, { useState } from 'react';
import "../styles/styles.css";
import "../styles/honda.css";
import { Link } from 'react-router-dom';
import CamaroZL1 from '../cars-images/Chevrolet-Camaro.png';
import CamaroZL12 from '../cars-images/chevroletcamaro(1).png';
import CamaroZL13 from '../cars-images/ChevroletCamaro(2).png';

function Honda() {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = [CamaroZL1, CamaroZL12, CamaroZL13];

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
                    <h1>2022 Chevrolet Camaro ZL1</h1>
                    <h2>$66,000</h2>
                    <p>Details </p>
                    <div class="specs">
                        <div><strong>Make</strong><br />Chevrolet</div>
                        <div><strong>Model</strong><br />Camaro ZL1</div>
                        <div><strong>Year</strong><br />2022</div>
                        <div><strong>Type</strong><br />Coupe</div>
                        <div><strong>Mileage</strong><br />10,100 miles</div>
                        <div><strong>Transmission</strong><br />Automatic</div>
                        <div><strong>Fuel Type</strong><br />Gasoline</div>
                        <div><strong>Color</strong><br />Black</div>
                    </div>

                    <div class="description">
                        <h3>Description</h3>
                        <p>
                            The 2022 Chevrolet Camaro ZL1 is a
                            high-performance muscle car powered by a 650-h
                            orsepower supercharged 6.2L V8 engine. It offers both 6-speed man
                            ual and 10-speed automatic transmissions. Equipped with Magnetic Rid
                            e Control and Brembo brakes, it delivers exceptional handling and sto
                            pping power. The aggressive design includes a functional carbon-fiber
                            hood insert and aerodynamic enhancements. Inside, it features Recaro
                            sport seats and the Chevrolet Infotainment 3 system with Apple CarP
                            lay and Android Auto. With a top speed of 191 mph,
                            it's built for both the street and the track.
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Honda;