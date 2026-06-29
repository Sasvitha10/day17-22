import React, { useState } from "react";

export const Logintask1 = () => {
    const [user, setUser] = useState("");
    const [pswd, setPswd] = useState("");
    const [users, setUsers] = useState([]);

    const handleclick = () => {
        fetch("http://localhost:8080/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: user,
                password: pswd
            }),
        })
            .then((res) => res.text())
            .then((data) => alert(data))
            .catch(() => alert("Backend not reachable"));
    };

    const showAllUsers = () => {
        fetch("http://localhost:8080/alllogin")
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((err) => console.log(err));
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Login Page</h2>

            <input
                type="text"
                placeholder="Username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
            />
            <br />
            <br />

            <input
                type="password"
                placeholder="Password"
                value={pswd}
                onChange={(e) => setPswd(e.target.value)}
            />
            <br />
            <br />

            <button onClick={handleclick}>Login</button>
            <button onClick={showAllUsers}>Task</button>

            <div>
                {users.map((u) => (
                    <div key={u.id}>
                        <p>ID: {u.id}</p>
                        <p>Username: {u.username}</p>
                        <p>Password: {u.password}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};