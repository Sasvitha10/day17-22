import React from 'react'
export function Login() {
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Login Page</h1>

            <input
                type="text"
                placeholder="Username"
            />
            <br /><br />

            <input
                type="password"
                placeholder="Password"
            />
            <br /><br />

            <button>Login</button>
        </div>
    );
}

