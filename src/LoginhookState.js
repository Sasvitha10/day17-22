import React, { useState } from 'react'

export const LoginhookState = () => {
    const[user,setUser]=useState("")
    const[pswd,setPswd]=useState("");
    const[resultUser,setResultUser]=useState("");
    const[resultPswd,setResultPswd]= useState("");

    const myuser="sasvitha";
    const myps="sas10";

    const handleclick=()=>{
        setResultUser(user);
        setResultPswd(pswd);

        if(user===myuser && pswd===myps){
            alert("login successful");
        }
        else{
            alert("Login failure");
        }
    }
  return (
    <div>
        <h1>User Login</h1>
        <label>Enter user Name: </label>
        <input type="text"  placeholder='Enter Name' value={user} onChange={(e)=>setUser(e.target.value)}></input>
        <br/><br/>
        <label>Enter Password: </label>
        <input type="password" placeholder='Enter password' value={pswd} onChange={(e)=> setPswd(e.target.value)}></input>
        <button onClick={handleclick}>Login</button>
        <h1>{user}</h1>
        <h1>{pswd}</h1>
    </div>
  )
}
