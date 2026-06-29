import React from 'react'
import { useState } from 'react';

export const Hello = () => {
    const[msg,setMsg]=useState("")

    function getMessage(){
        fetch("http://localhost:8080/hello")
        .then((res)=>res.text())
        .then((data)=>setMsg(data));
    }
  return (
    <div style={{textAlign:"center",marginTop:"40px"}}>
        <h1>THIS IS FRONTEND!</h1>
        <button onClick={getMessage}>Get message from Backend</button>
        <p>{msg}</p>
    </div>
  );
}
