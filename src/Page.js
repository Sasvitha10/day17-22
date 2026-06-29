import React from 'react'
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";

import {Home} from "./Home";
import {Login} from "./Login";
import {Signup} from "./Signup";

export function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
            </Routes>
        </BrowserRouter>
    );
}

