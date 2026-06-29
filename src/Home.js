import { Link } from "react-router-dom";import React from 'react'
export function Home() {
    return (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
            <h1>Welcome</h1>
            <h3>Please choose an option</h3>

            <Link to="/login">
                <button>Login</button>
            </Link>

            <Link to="/signup">
                <button style={{ marginLeft: "20px" }}>
                    Sign Up
                </button>
            </Link>
        </div>
    );
}
