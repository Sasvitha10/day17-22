import React,{useState} from "react";
export function CounterClock(){
    const[count,setCount]=useState(100);
    function handleIncrease(){
        setCount(count+1);
        document.getElementById("num").textContent=count;
    }
    function handleDecrease(){
        setCount(count-1);
        document.getElementById("num").textContent=count;
    }
    function handleReset(){
        setCount(100);
        document.getElementById("num").textContent=count;
    }


return(
    <div style ={{textAlign:"center"}}>
        <h1 id="num">{count}</h1>
        <button onClick={handleIncrease}>Increase</button>
        <button onClick={handleDecrease}>Decrease</button>
        <button onClick={handleReset}>Reset</button>
    </div>
);
}