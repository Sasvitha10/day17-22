import React from 'react';
export const Greeting = (props)=>{
    return(
        <div>
            <h1>Hello,{props.name}</h1>
            <p>You are {props.age} Years Old</p>
        </div>
    );
};

export const Appp=()=>{
    return(
        <div>
            <Greeting name="sas" age={19}/>
            <Greeting name="pranathi" age={18}/>
        </div>
    );
}