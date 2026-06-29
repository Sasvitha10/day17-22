import React, { useState } from "react";

 export function Frontforbackendsyl() {
  const [msg, setMsg] = useState("");
  const [newMsg, setNewMsg] = useState("");
  const [messages, setMessages] = useState([]);

  function getMessage() {
    fetch("http://localhost:8080/hello")
      .then((res) => res.text())
      .then((data) => setMsg(data));
  }
  function getallMessage(){
    fetch("http://localhost:8080/allhello")
     .then((res) => res.json())
    .then((data) => setMessages(data));
  }

  function saveMessage() {
    fetch("http://localhost:8080/hello", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: newMsg }),
    })
      .then((res) => res.text())
      .then((data) => alert(data));
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>This is "REACT FRONT END"</h1>
      <button onClick={getMessage}>Get Backend Message</button>
      <button onClick={getallMessage}>Get All Backend Message</button>
      <p>Message from backend: {msg}</p>

      <input
        type="text"
        placeholder="New message"
        value={newMsg}
        onChange={(e) => setNewMsg(e.target.value)}
      />
      <button onClick={saveMessage}>Save to DB</button>
      <div>
        
    {messages.map((msg ,index)=> (
        <p key={msg.id}>{index+1}.{msg.text}</p>
    ))}

</div>
    </div>
  );
}