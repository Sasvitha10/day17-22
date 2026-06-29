import React from "react";


export const LoginValidation = () => {
    const handleClick=()=>{
        var a,b;
        a= document.getElementById("userid").value;
        b= document.getElementById("psid").value;
        if(a!=='sasvitha' && b==='sas10'){
            alert("Invalid UserName");
        }
        else if(a==='sasvitha' && b!=='sas10'){
            alert("Invalid Password")
        }
        else if(a!=='sasvitha' && b!=='sas10'){
            alert("invalid Username and Password");
        }
        else{
            alert("Login Successful");
        }

    }

  return (
    <div>
        <center><h1 style={{ color: "red" }}>User Login Page</h1></center>
        <b><label>Enter Name: </label></b>
        <input type="text" id="userid"></input>
        <br/>
        <br/>
        <b><label>Enter password: </label></b>
        <input type="password" id="psid"></input>
        <br/>
        <br/>
        <button onClick={handleClick}>Login</button>

    </div>
  )
}
