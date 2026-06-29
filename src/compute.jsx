import React from 'react'

export const Compute = () => {
    const n=300
    const handleClick=(e)=>{
        e.target.src="images.jpg";
        <document className="getEle">("</document>
        // document.getElementById("res").innerHTML="good cat"
        document.getElementById("res1").src="images.jpg";
        // msg.textContent="good dog";
        // msg.style.color ="red";
    }
    const clickHandle=()=>{
        document.getElementById("res2").innerHTML="Clicked Botton"
    }
  return (
    <div>
    <h1>EVENT HANDLING :{n}</h1>
    {/* <bUtton onClick={handleClick}>click</bUtton> */}
    {/* <h1 id="res" onClick={handleClick}></h1> */}
    <img id="res1" src="download.jpg" onClick={handleClick}/>
    
    <h2 id="res2"></h2>
    </div>
  );
}
