import React,{useEffect, useState} from 'react'

 export function Cart () 
{
  const [cart, setCart] = useState([]);
  useEffect(() => {
    fetch('http://localhost:8080/cart')
    .then(res => res.json())
    .then(data => setCart(data));
  },[])
 return (
  <div>
    {cart.map((c, index) => (
      <div key={index}>
        <p>Name: {c.name}</p>
        <p>Price: {c.price}</p>
        <p>Quantity: {c.quantity}</p>
        <p>Total: {c.total}</p>
         <hr></hr>
        <hr></hr>
      </div>
     
    ))}
  </div>
);
}
