import React,{useState} from 'react'

export const OnChangeevent = () => {
    const[text,setText]=useState("");
    const handlechange=(e)=>{
        console.log(e.target.value)
        setText(e.target.value)


    }
  return (
    <div>
        <input
        type="text"
        valeu={text}
        onChange={handlechange}></input>
        <h1>{text}</h1>
    </div>
  )
}
