import React from "react";
import "../styles/styles.css";
import {Link} from 'react-router-dom';
import BMW330i from '../cars-images/BMW-330i.png'
import hondacivic from '../cars-images/honda-civic.png'
import MercedesBenzGLBSUV from '../cars-images/Mercedes-Benz-GLB-SUV.png'
import finance from '../cars-images/finance.png'
import maintance from '../cars-images/maintance.png'
import TradeInOptions from '../cars-images/TradeInOptions.png'
import About from '../cars-images/About.avif'

function Home() {
  return (
    <><section class="hero">
      <div class="hero-content">
        <h2>Find Your Perfect Ride</h2>
        <p>Browse our extensive inventory of quality new and used vehicles</p>
        <Link to="/inventory" className="btn">View Details</Link>
      </div>
    </section><section class="featured-cars">
        <h2>Featured Vehicles</h2>
        <div class="car-container">
          <div class="car-card">
            <img src={hondacivic} alt="Honda Civic" />
            <div class="car-info">
              <h3>2023 Honda Civic</h3>
              <p class="price">$24,999</p>
              <p>26,500 miles • Automatic • Sedan</p>
              <Link to="/inventory" className="btn">View Details</Link>
            </div>
          </div>
          <div class="car-card">
            <img src= {BMW330i} alt="BMW 330i"/>
            <div class="car-info">
              <h3>2021 BMW 330i</h3>
              <p class="price">$39,850</p>
              <p>18,200 miles • Automatic • Sedan</p>
              <Link to="/inventory" className="btn">View Details</Link>
            </div>
          </div>
          <div class="car-card">
            <img src={MercedesBenzGLBSUV } alt="Mercedes-Benz GLB SUV" />
            <div class="car-info">
              <h3>2023 Mercedes-Benz GLB SUV</h3>
              <p class="price">$42,800</p>
              <p>12,400 miles • Automatic • SUV</p>
              <Link to="/inventory" className="btn">View Details</Link>
            </div>
          </div>
        </div>
      </section>
      
      <section class="services">
      <h2>Why Choose SimpleWheels</h2>
      <div class="service-container">
        <div class="service-card">
          <img src={finance} alt="Financing" />
          <h3>Financing Options</h3>
          <p>Flexible financing solutions tailored to your budget</p>
        </div>
        <div class="service-card">
          <img src={maintance} alt="Maintenance" />
          <h3>Vehicle Maintenance</h3>
          <p>Professional service by certified technicians</p>
        </div>
        <div class="service-card">
          <img src={TradeInOptions} alt="Trade-in" />
          <h3>Trade-In Options</h3>
          <p>Get the best value for your current vehicle</p>
        </div>
      </div>
    </section>
    
    <section class="about-section">
      <div class="about-wrapper">
        <div class="about-image">
          <img src= {About} alt="about image" />
        </div>
        <div class="about-text">
          <h2>About SimpleWheels</h2>
          <p>
            Since 2005, SimpleWheels has been the premier destination for
            quality vehicles in the region. We pride ourselves on offering
            exceptional customer service and a stress-free car buying
            experience.
          </p>
          <p>
            Our team of experienced professionals is dedicated to helping you
            find the perfect vehicle that matches your needs and budget. We
            carefully inspect and select every car on our lot to ensure quality
            and reliability.
          </p>
          <ul>
            <li>Family-owned and operated for over 15 years</li>
            <li>Comprehensive warranty on all vehicles</li>
            <li>Transparent pricing with no hidden fees</li>
            <li>Flexible financing options for all credit situations</li>
            <li>State-of-the-art service department</li>
          </ul>
        </div>
      </div>
    </section></>
  );
}

export default Home;
