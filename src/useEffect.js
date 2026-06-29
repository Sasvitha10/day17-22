import React,{useState,useEffect} from "react";
export function Effecthook(){
    const[message, setMessage]= useState("Loading....");
    useEffect(()=>{
        const timer=setTimeout(()=>{
            setMessage("Hello,this is useEffect in action!");
        },4000);
        return()=>clearTimeout(timer); //cleanip
    },[]);
    return(
        <div style={{textAlign:"center",marginTop:"50px"}}>
            <h1>{message}</h1>
        </div>
    );
}