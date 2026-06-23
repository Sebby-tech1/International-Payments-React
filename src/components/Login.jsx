import React, {useState} from "react";  
import api from "../services/api";

import {useNavigate} from "react-router-dom";
import "../styles/Login.css";

function Login()
{
    const [username, setUsername]=useState("");
    const [password, setPassword]=useState("");

    const navigate = useNavigate();

    console.log("Login component rendered");

    const login = async () => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    console.log('Username valid:', usernameRegex.test(username));
    console.log('Password valid:', passwordRegex.test(password));

    if (!usernameRegex.test(username)) {
        alert('Invalid username. Only letters, numbers and underscores allowed (3-20 chars).');
        return;
    }

    if (!passwordRegex.test(password)) {
        alert('Password must be 8+ chars with uppercase, number and special character.');
        return;
    }

    const sanitizeInput = (input) => {
        return input
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;');
    };

    const sanitizedUsername = sanitizeInput(username);

    try {
        const response = await api.post("/Auth/login", {
            username: sanitizedUsername,
            password
        });

        const { token } = response.data;
        console.log('Saving token: ', token);
        localStorage.setItem('token', token);

        const role = response.data.role;
        if (role == "Employee") {
            navigate("/employee");
        } else {
            navigate("/payment");
        }

    } catch(error) {
        alert("Invalid login");
    }
};

    return (
     <div className="login-container">

        <div className="login-card">
            <h2>
                International Bank
            </h2>

            <h3>
                Employee Portal Login
            </h3>

            <input placeholder="Username" value={username} onChange={(e)=> setUsername(e.target.value)} />

            <input type="password" placeholder="Password" onChange={(e)=> setPassword(e.target.value)} />

            <button onClick={login}>
                Login
            </button>
        </div>
     
     </div>
    );
}
    export default Login