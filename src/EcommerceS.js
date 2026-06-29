import React, { useState, useEffect } from "react";

const productImages = {
  "Classic Burger": "/classic_burger.jpg",
  "Cheese Pizza": "/cheese_pizza.jpg",
  "French Fries": "/french_fries.jpg",
  "Club Sandwich": "/club_sandwich.jpg",
  "Fried Chicken": "/fried_chicken.jpg",
  "Chilli Momos": "/chilli_momos.jpg",
  "Spring Rolls": "/spring_rolls.jpg",
  "Cheese Popcorn": "/cheese_popcorn.jpg",
  "Chocolate Shake": "/chocolate_shake.jpg",
  "Vanilla Ice Cream": "/vanilla_ice_cream.jpg"
};
export  function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});

  // 1. Initial Data Sync from Spring Boot
  useEffect(() => {
    fetch("http://localhost:8080/product")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error loading food menu:", err));
  }, []);

  const handleAddToCart = (productId) => {
    setCart((prevCart) => ({ ...prevCart, [productId]: 1 }));
  };

  const handleIncrement = (product) => {
    const currentCartQty = cart[product.id] || 0;
    if (currentCartQty >= product.quantity) {
      alert(`Cannot add more! Exceeds available stock of ${product.quantity}.`);
      return;
    }
    setCart((prevCart) => ({ ...prevCart, [product.id]: currentCartQty + 1 }));
  };

  const handleDecrement = (productId) => {
    const currentCartQty = cart[productId] || 0;
    if (currentCartQty <= 1) {
      const updatedCart = { ...cart };
      delete updatedCart[productId];
      setCart(updatedCart);
    } else {
      setCart((prevCart) => ({ ...prevCart, [productId]: currentCartQty - 1 }));
    }
  };

  // 2. Transmit persistent stock updates back to PostgreSQL
  const handlePlaceOrder = () => {
    const orderPromises = Object.keys(cart).map((id) => {
      const currentCartQty = cart[id];
      const product = products.find((p) => p.id === parseInt(id));

      if (product) {
        const remainingStock = product.quantity - currentCartQty;
        return fetch(`http://localhost:8080/${id}/update/${remainingStock}`, {
          method: "POST",
        }).then((res) => res.json());
      }
      return Promise.resolve();
    });

    // Wait until all database requests complete before updating state
    Promise.all(orderPromises)
      .then(() => {
        alert("Order placed successfully! Database metrics synced.");
        setCart({}); // Empty the screen shopping cart object
        
        // Refresh product display values with latest database limits
        fetch("http://localhost:8080/product")
          .then((res) => res.json())
          .then((data) => setProducts(data));
      })
      .catch((err) => console.error("Error synchronizing stock:", err));
  };

  // 3. Dynamic Bill Math Formulas
  let totalItems = 0;
  let totalPrice = 0;
  let billDetailsList = [];

  Object.keys(cart).forEach((id) => {
    const product = products.find((p) => p.id === parseInt(id));
    if (product) {
      const qtyInCart = cart[id];
      totalItems += qtyInCart;
      totalPrice += product.price * qtyInCart;
      billDetailsList.push({
        name: product.name,
        qty: qtyInCart,
        subtotal: product.price * qtyInCart,
      });
    }
  });

  return (
    <div style={{ padding: "30px", fontFamily: "'Segoe UI', Tahoma, sans-serif", backgroundColor: "#f9fbfa", minHeight: "100vh" }}>
      <h1 style={{ color: "#2c3e50", letterSpacing: "1px", marginBottom: "30px" }}><center>🍔 FOOD STALL CATALOG</center></h1>

      {/* --- INLINE 3-COLUMN LAYOUT GRID --- */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "25px", maxWidth: "1200px", margin: "0 auto" }}>
        {products.map((product, index) => {
          const isItemInCart = cart[product.id] !== undefined;
          const cartQuantity = cart[product.id] || 0;

          // Image configuration logic matching index 7 (.avif) vs others (.jpg)
          const extension = index === 7 ? ".avif" : ".jpg";
          const imagePath = `/pic${index + 1}${extension}`;

          return (
            <div 
              key={product.id} 
              style={{ 
                border: "1px solid #e1e8ed", 
                borderRadius: "12px", 
                padding: "20px", 
                textAlign: "center",
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center"
              }}
            >
              <img 
                src={productImages[product.name]}
                alt={product.name} 
                style={{ width: "160px", height: "160px", objectFit: "cover", borderRadius: "8px", marginBottom: "15px", display: "block" }} 
              />
              <h3 style={{ color: "#2c3e50", margin: "5px 0" }}>{product.name}</h3>
              <p style={{ color: "#2ed573", fontWeight: "bold", fontSize: "1.1rem", margin: "5px 0" }}>₹{product.price.toFixed(2)}</p>
              <p style={{ color: "#747d8c", fontSize: "14px", margin: "5px 0 20px 0" }}>Stock Available: {product.quantity}</p>

              {/* Functional Bottom Interaction Controls */}
              <div style={{ marginTop: "auto", width: "100%" }}>
                {product.quantity === 0 ? (
                  <span style={{ color: "#ff4757", fontWeight: "bold", display: "block", padding: "8px" }}>OUT OF STOCK</span>
                ) : !isItemInCart ? (
                  <button 
                    onClick={() => handleAddToCart(product.id)}
                    style={{ width: "80%", padding: "8px 16px", backgroundColor: "#ff9f43", color: "white", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}
                  >
                    Add to Cart
                  </button>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "15px" }}>
                    <button onClick={() => handleDecrement(product.id)} style={{ width: "35px", height: "35px", backgroundColor: "#2f3542", color: "white", border: "none", borderRadius: "6px", fontSize: "1.2rem", cursor: "pointer" }}>-</button>
                    <span style={{ fontWeight: "bold", fontSize: "1.2rem", minWidth: "25px" }}>{cartQuantity}</span>
                    <button onClick={() => handleIncrement(product)} style={{ width: "35px", height: "35px", backgroundColor: "#2f3542", color: "white", border: "none", borderRadius: "6px", fontSize: "1.2rem", cursor: "pointer" }}>+</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* --- SIDEBAR FLOATING BILL PANEL --- */}
      {totalItems > 0 && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            border: "1px solid #2ed573",
            borderRadius: "10px",
            padding: "20px",
            backgroundColor: "#ffffff",
            minWidth: "300px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            zIndex: 1000
          }}
        >
          <h3 style={{ margin: "0 0 10px 0", color: "#2c3e50" }}>📋 Current Bill</h3>
          <hr style={{ border: "0", borderTop: "1px solid #f1f2f6", marginBottom: "10px" }} />
          
          <div style={{ maxHeight: "150px", overflowY: "auto", marginBottom: "10px" }}>
            {billDetailsList.map((item, idx) => (
              <p key={idx} style={{ margin: "6px 0", fontSize: "14px", display: "flex", justifyContent: "space-between", color: "#57606f" }}>
                <span>{item.name} x{item.qty}</span>
                <strong>₹{item.subtotal.toFixed(2)}</strong>
              </p>
            ))}
          </div>

          <hr style={{ border: "0", borderTop: "1px solid #f1f2f6", margin: "10px 0" }} />
          <p style={{ margin: "5px 0", fontSize: "14px", color: "#57606f" }}>Total Items: <strong>{totalItems}</strong></p>
          <h3 style={{ color: "#2ed573", margin: "5px 0 20px 0", display: "flex", justifyContent: "space-between" }}>
            <span>Total Cost:</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </h3>
          
          <button 
            onClick={handlePlaceOrder} 
            style={{ width: "100%", padding: "12px", backgroundColor: "#2ed573", color: "white", fontWeight: "bold", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "1rem", boxShadow: "0 4px 10px rgba(46,213,115,0.2)" }}
          >
            CONFIRM & PLACE ORDER
          </button>
        </div>
      )}
    </div>
  );
}
