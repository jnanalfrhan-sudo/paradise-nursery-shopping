import React, { useState } from "react";
import "./App.css";
import AboutUs from "./AboutUs";

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Welcome to Paradise Nursery</h1>
            <p>Bring Nature Into Your Home</p>
            <AboutUs />
            <button onClick={handleGetStartedClick}>
              Get Started
            </button>
          </div>
        </div>
      ) : (
        <div className="product-list-container">
          <h2>Our Plants</h2>
          <p>Explore our beautiful collection of houseplants.</p>
        </div>
      )}
    </div>
  );
}

export default App;
