import React, { useState, useEffect } from "react";

export const Ecommerce = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});

  useEffect(() => {
    fetch("http://localhost:8081/product")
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
      alert(`Cannot add more! Exceeds the available warehouse stock of ${product.quantity}.`);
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

  // Logic: Send updated quantities back to PostgreSQL database
  const handlePlaceOrder = () => {
    // Loop through each item present inside your cart state object
    Object.keys(cart).forEach((id) => {
      const currentCartQty = cart[id];
      const product = products.find((p) => p.id === parseInt(id));

      if (product) {
        // Calculate remaining inventory count for warehouse table row
        const remainingStock = product.quantity - currentCartQty;

        // Hit your clean PathVariable endpoint: http://localhost:8081/{id}/update/{quantity}
        fetch(`http://localhost:8081/${id}/update/${remainingStock}`, {
          method: "POST"
        })
          .then((res) => res.json())
          .then(() => {
            // Re-fetch clean numbers from database once updates finish
            fetch("http://localhost:8081/product")
              .then((res) => res.json())
              .then((data) => {
                setProducts(data);
                setCart({}); // Empty the checkout summary card block
                alert("Order placed successfully! Warehouse inventory metrics synced.");
              });
          })
          .catch((err) => console.error("Error synchronizing stock:", err));
      }
    });
  };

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
    <div style={{ padding: "20px" }}>
      <h1><center>FOOD STALL</center></h1>

      {/* 10-ITEM GRID VIEW LAYOUT */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "20px" }}>
        {products.map((product, index) => {
          const isItemInCart = cart[product.id] !== undefined;
          const cartQuantity = cart[product.id] || 0;

          // MATCHES YOUR VISUAL STUDIO CODE FILES EXACTLY:
          // Array index 7 is the 8th card (Cheese Popcorn) -> maps to .avif. All others map to .jpg
          const extension = index === 7 ? ".avif" : ".jpg";
          const imagePath = `/pic${index + 1}${extension}`;

          return (
            <div key={product.id} style={{ border: "1px solid black", padding: "15px", textAlign: "center" }}>
              <img 
                src={imagePath} 
                alt={product.name} 
                style={{ width: "150px", height: "150px", objectFit: "cover", display: "block", margin: "0 auto 10px" }} 
              />
              <h3>{product.name}</h3>
              <p>Price: ₹{product.price}</p>
              <p>Stock Available: {product.quantity}</p>

              {product.quantity === 0 ? (
                <span style={{ color: "red", fontWeight: "bold" }}>OUT OF STOCK</span>
              ) : !isItemInCart ? (
                <button onClick={() => handleAddToCart(product.id)}>Add to Cart</button>
              ) : (
                <div>
                  <button onClick={() => handleDecrement(product.id)}>-</button>
                  <span style={{ margin: "0 15px", fontWeight: "bold" }}>{cartQuantity}</span>
                  <button onClick={() => handleIncrement(product)}>+</button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* BOTTOM RIGHT FLOATING BILL BOX PANEL */}
      {totalItems > 0 && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            border: "2px solid green",
            padding: "15px",
            backgroundColor: "white",
            minWidth: "280px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)"
          }}
        >
          <h3>Order Bill</h3>
          <hr />
          {billDetailsList.map((item, idx) => (
            <p key={idx} style={{ margin: "5px 0" }}>
              {item.name} x {item.qty}: ₹{item.subtotal.toFixed(2)}
            </p>
          ))}
          <hr />
          <h4>Total Items: {totalItems}</h4>
          <h4 style={{ color: "green", marginTop: "5px" }}>Total Cost: ₹{totalPrice.toFixed(2)}</h4>
          <hr />
          {/* Added a Place Order button to subtract stock numbers straight from your DB */}
          <button 
            onClick={handlePlaceOrder} 
            style={{ width: "100%", padding: "10px", backgroundColor: "green", color: "white", fontWeight: "bold", border: "none", cursor: "pointer" }}
          >
            PLACE ORDER
          </button>
        </div>
      )}
    </div>
  );
};