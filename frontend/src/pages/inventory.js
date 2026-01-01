import React, { useState } from "react";
import "../styles/styles.css";
import { Link } from 'react-router-dom';

import BMW330i from '../cars-images/BMW-330i.png';
import hondacivic from '../cars-images/honda-civic.png';
import MercedesBenzGLBSUV from '../cars-images/Mercedes-Benz-GLB-SUV.png';
import chev from '../cars-images/Chevrolet-Camaro.png';
import fordf150 from '../cars-images/ford-f-150.png';
import BMWX5 from '../cars-images/BMW-X5.png';

function Inventory() {
  const [make, setMake] = useState("");
  const [year, setYear] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [appliedFilters, setAppliedFilters] = useState({
    make: "",
    year: "",
    price: "",
    type: "",
  });

  const cars = [
    {
      path: "Honda",
      img: hondacivic,
      title: "2023 Honda Civic",
      price: 25000,
      details: "26,500 miles • Automatic • Sedan",
      type: "sedan"
    },
    {
      path: "BMW330i",
      img: BMW330i,
      title: "2021 BMW 330i",
      price: 39850,
      details: "18,200 miles • Automatic • Sedan",
      type: "sedan"
    },
    {
      path: "MercedesGLB",
      img: MercedesBenzGLBSUV,
      title: "2023 Mercedes-Benz GLB",
      price: 42800,
      details: "12,400 miles • Automatic • SUV",
      type: "suv"
    },
    {
      path: "CamaroZL1",
      img: chev,
      title: "2022 Chevrolet Camaro ZL1",
      price: 66000,
      details: "10,100 miles • Automatic • Coupe",
      type: "coupe"
    },
    {
      path: "FordF150",
      img: fordf150,
      title: "2020 Ford F-150",
      price: 55000,
      details: "9,800 miles • Automatic • Truck",
      type: "truck"
    },
    {
      path: "BMWX5",
      img: BMWX5,
      title: "2023 BMW X5",
      price: 70000,
      details: "14,500 miles • Automatic • SUV",
      type: "suv"
    }
  ];

  const applyFilters = () => {
    setAppliedFilters({
      make,
      year,
      price,
      type,
    });
  };

  const resetFilters = () => {
    setMake("");
    setYear("");
    setPrice("");
    setType("");

    setAppliedFilters({
      make: "",
      year: "",
      price: "",
      type: "",
    });
  };

  const filteredCars = cars.filter((car) => {
    const f = appliedFilters;
    let ok = true;

    if (f.make && !car.title.toLowerCase().includes(f.make)) ok = false;
    if (f.year && !car.title.includes(f.year)) ok = false;
    if (f.price && car.price > parseInt(f.price)) ok = false;
    if (f.type && !car.type.includes(f.type)) ok = false;

    return ok;

  });

  return (
    <>
      <div className="page-header">
        <h1>Our Inventory</h1>
      </div>

      <div className="inventory-container">

        {/* FILTERS */}
        <div className="filters">
          <h2>Filter Vehicles</h2>

          <div className="filter-row">
            <div className="filter-group">
              <label>Make</label>
              <select
                value={make}
                onChange={(e) => setMake(e.target.value.toLowerCase())}
              >
                <option value="">All Makes</option>
                <option value="honda">Honda</option>
                <option value="bmw">BMW</option>
                <option value="mercedes-benz">Mercedes-Benz</option>
                <option value="chevrolet">Chevrolet</option>
                <option value="ford">Ford</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Year</label>
              <select value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="">All Years</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
              </select>
            </div>
          </div>

          <div className="filter-row">
            <div className="filter-group">
              <label>Max Price</label>
              <select value={price} onChange={(e) => setPrice(e.target.value)}>
                <option value="">No Limit</option>
                <option value="20000">$20,000</option>
                <option value="30000">$30,000</option>
                <option value="40000">$40,000</option>
                <option value="50000">$50,000</option>
                <option value="60000">$60,000+</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Vehicle Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">All Types</option>
                <option value="sedan">Sedan</option>
                <option value="suv">SUV</option>
                <option value="truck">Truck</option>
                <option value="coupe">Coupe</option>
              </select>
            </div>
          </div>

          <div className="filter-buttons">
            <button className="filter-reset" onClick={resetFilters}>
              Reset
            </button>
            <button className="btn" onClick={applyFilters}>
              Apply Filters
            </button>
          </div>
        </div>

        {/* CAR GRID */}
        <div className="vehicles-grid">
          {filteredCars.map((car, i) => {
            console.log('Car path for link:', car.path); // Add this line
            return (
              <div key={i} className="car-card">
                <img src={car.img} alt={car.title} />
                <div className="car-info">
                  <h3>{car.title}</h3>
                  <p className="price">${car.price.toLocaleString()}</p>
                  <p>{car.details}</p>
                  <Link to={`/${car.path}`} className="btn">
                    View Details
                  </Link>
                </div>
              </div>
            );
          })}

          {filteredCars.length === 0 && (
            <p style={{ marginTop: "20px" }}>No vehicles match your filters.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default Inventory;
