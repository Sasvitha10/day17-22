import React,{useState} from "react";
export function CounterClock(){
    const[count,setCount]=useState(100);
    function handleIncrease(){

        document.getElementById("num").textContent=count;
    }
    function handleDecrease(){
       
        document.getElementById("num").textContent=count;
    }
    function handleReset(){
  
        document.getElementById("num").textContent=count;
    }


return(
    <div style ={{textAlign:"center"}}>
        <h1 id="num">{count}</h1>
        <button onClick={()=>setCount(count+1)}>Increase</button>
        <button onClick={()=>setCount(count-1)}>Decrease</button>
        <button onClick={()=>setCount(100)}>Reset</button>
    </div>
);
}