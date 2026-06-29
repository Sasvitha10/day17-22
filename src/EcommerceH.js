import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Product = () => {
  const navigate = useNavigate();
  const [count1, setCount1] = useState(1);
  const name1 = "Women T-Shirt";
  const price1 = 750;
  const total1 = price1 * count1;


  const [count2, setCount2] = useState(1);
  const name2 = "Jeans";
  const price2 = 1200;
  const total2 = price2 * count2;

  const [count3, setCount3] = useState(1);
  const name3 = "Shoes";
  const price3 = 2500;
  const total3 = price3 * count3;

  const [count4, setCount4] = useState(1);
  const name4 = "Jacket";
  const price4 = 1800;
  const total4 = price4 * count4;

  const [count5, setCount5] = useState(1);
  const name5 = "Hand Bag";
  const price5 = 900;
  const total5 = price5 * count5;

  function addToCart(name, price, quantity, total) {
    fetch("http://localhost:8080/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        price,
        quantity,
        total,
      }),
    })
      .then(() => alert("Product Added to Cart"))
  }

  return (
    
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>

      
      <div style={{ border: "1px solid black", padding: "10px", width: "220px" }}>
        <img
          src="https://images.pexels.com/photos/34741010/pexels-photo-34741010.jpeg"
          alt=""
          width="200"
          height="200"
        />
        <h3>{name1}</h3>
        <p>Price: ₹{price1}</p>
        <p>Quantity: {count1}</p>
        <p>Total: ₹{total1}</p>
        <button onClick={() => setCount1(count1 + 1)}>+</button>
        <button onClick={() => count1 > 1 && setCount1(count1 - 1)}>-</button>
        <br /><br />
        <button onClick={() => addToCart(name1, price1, count1, total1)}>
          Add to Cart
        </button>
      </div>


      <div style={{ border: "1px solid black", padding: "10px", width: "220px" }}>
        <img
          src="https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg"
          alt=""
          width="200"
          height="200"
        />
        <h3>{name2}</h3>
        <p>Price: ₹{price2}</p>
        <p>Quantity: {count2}</p>
        <p>Total: ₹{total2}</p>
        <button onClick={() => setCount2(count2 + 1)}>+</button>
        <button onClick={() => count2 > 1 && setCount2(count2 - 1)}>-</button>
        <br /><br />
        <button onClick={() => addToCart(name2, price2, count2, total2)}>
          Add to Cart
        </button>
      </div>

      <div style={{ border: "1px solid black", padding: "10px", width: "220px" }}>
        <img
          src="https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"
          alt=""
          width="200"
          height="200"
        />
        <h3>{name3}</h3>
        <p>Price: ₹{price3}</p>
        <p>Quantity: {count3}</p>
        <p>Total: ₹{total3}</p>
        <button onClick={() => setCount3(count3 + 1)}>+</button>
        <button onClick={() => count3 > 1 && setCount3(count3 - 1)}>-</button>
        <br /><br />
        <button onClick={() => addToCart(name3, price3, count3, total3)}>
          Add to Cart
        </button>
      </div>

      <div style={{ border: "1px solid black", padding: "10px", width: "220px" }}>
        <img
          src="https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg"
          alt=""
          width="200"
          height="200"
        />
        <h3>{name4}</h3>
        <p>Price: ₹{price4}</p>
        <p>Quantity: {count4}</p>
        <p>Total: ₹{total4}</p>
        <button onClick={() => setCount4(count4 + 1)}>+</button>
        <button onClick={() => count4 > 1 && setCount4(count4 - 1)}>-</button>
        <br /><br />
        <button onClick={() => addToCart(name4, price4, count4, total4)}>
          Add to Cart
        </button>
      </div>

      <div style={{ border: "1px solid black", padding: "10px", width: "220px" }}>
        <img
          src="https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg"
          alt=""
          width="200"
          height="200"
        />
        <h3>{name5}</h3>
        <p>Price: ₹{price5}</p>
        <p>Quantity: {count5}</p>
        <p>Total: ₹{total5}</p>
        <button onClick={() => setCount5(count5 + 1)}>+</button>
        <button onClick={() => count5 > 1 && setCount5(count5 - 1)}>-</button>
        <br /><br />
        <button onClick={() => addToCart(name5, price5, count5, total5)}>Add to Cart</button>
        
      </div>
    <button onClick={() => navigate("/cart")}style={{padding: "10px 20px",border: "none",borderRadius: "5px",cursor: "pointer",}}>🛒 Cart</button>
    </div>
    
  );
};