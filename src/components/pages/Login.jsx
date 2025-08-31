import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState("admin@abybaby.co.in"); // default for testing
    const [password, setPassword] = useState("123"); // default for testing
    const navigate = useNavigate();

    const handleSubmit = () => {
        const payload = {
            email_id: email,       // match backend field
            password: password,
            firebase_token: "fghfghgfhfghfghfgh" // in real case, from Firebase
        };

        console.log("Login payload", payload);

        axios.post("http://127.0.0.1:8000/api/login", payload)
            .then((res) => {
                console.log("Full login response", res.data);

                // Extract token & user correctly from API response
                const token = res.data?.result?.response?.access_token;
                const user = res.data?.result?.response?.user;

                if (token) {
                    // Save to localStorage
                    localStorage.setItem("token", token);
                    localStorage.setItem("user", JSON.stringify(user));

                    alert("Login successful ✅");
                    navigate('/dashboard');
                } else {
                    alert("Login failed: token not found");
                    console.log("No token found in response", res.data);
                }
            })
            .catch((err) => {
                alert("Login failed");
                console.log("login failed", err);
            });
    };

     return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            {/* Login Card */}
            <div className="bg-sky-200 space-y-4 p-6 rounded-md shadow-md w-[400px]">
                <p className="text-xl font-semibold text-center">Login Page</p>

                <div>
                    <p>Email</p>
                    <input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        className="border rounded-md shadow-md w-full p-2"
                    />
                </div>

                <div>
                    <p>Password</p>
                    <input
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        className="border rounded-md shadow-md w-full p-2"
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    className="bg-blue-600 px-4 py-2 rounded-md text-white w-full"
                >
                    Login
                </button>
            </div>
        </div>
    );
}

export default Login;
