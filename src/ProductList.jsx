import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import "./ProductList.css";

const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee", cost: 25 },
      { name: "Peace Lily", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee", cost: 30 },
      { name: "Spider Plant", image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333", cost: 20 },
      { name: "Areca Palm", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", cost: 35 },
      { name: "Boston Fern", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e", cost: 28 },
      { name: "Rubber Plant", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09", cost: 40 }
    ]
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", cost: 32 },
      { name: "Aloe Vera", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09", cost: 18 },
      { name: "Jade Plant", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e", cost: 22 },
      { name: "Pothos", image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333", cost: 24 },
      { name: "Dracaena", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee", cost: 36 },
      { name: "Parlor Palm", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", cost: 29 }
    ]
  },
  {
    category: "Decorative Plants",
    plants: [
      { name: "Monstera", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09", cost: 45 },
      { name: "Fiddle Leaf Fig", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e", cost: 50 },
      { name: "Calathea", image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333", cost: 38 },
      { name: "Bird of Paradise", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6", cost: 55 },
      { name: "Philodendron", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee", cost: 34 },
      { name: "Chinese Money Plant", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e", cost: 27 }
    ]
  }
];

function ProductList({ onHomeClick, onCartClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [addedToCart, setAddedToCart] = useState({});

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  const calculateTotalQuantity = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <div>
      <nav className="navbar">
        <button onClick={onHomeClick}>Home</button>
        <button onClick={() => window.scrollTo(0, 0)}>Plants</button>
        <button onClick={onCartClick}>
          🛒 Cart <span id="cart_quantity_count">{calculateTotalQuantity()}</span>
        </button>
      </nav>

      <h1>Our Houseplants</h1>

      {plantsArray.map((category) => (
        <section key={category.category}>
          <h2>{category.category}</h2>
          <div className="product-list">
            {category.plants.map((plant) => (
              <div className="plant-card" key={plant.name}>
                <img src={plant.image} alt={plant.name} />
                <h3>{plant.name}</h3>
                <p>${plant.cost}</p>
                <button
                  onClick={() => handleAddToCart(plant)}
                  disabled={addedToCart[plant.name]}
                >
                  {addedToCart[plant.name] ? "Added to Cart" : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
