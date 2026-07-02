import React, { useState } from 'react'
import "./Signup.css";
import "./spinning_loader.css";
import { Link, useNavigate } from 'react-router-dom';
import api from '@/API/api';
import { AxiosError } from "axios";

export default function Signup() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const navigate = useNavigate()

    async function handleSignup() {
        setLoading(true)
        setMessage('')
        try {
            const data = {
                username,
                password
            }
            const response = await api.post("/user/signup", data)
            console.log(response.data)
            if (response.data.success) {
                setMessage(response.data.message)
                setTimeout(() => {
                    navigate("/signin")
                }, 1000)

            } else {
                setMessage(response.data.message)
            }
        } catch (error) {
            console.log(error)
            if (error instanceof AxiosError) {
                setMessage(
                    error.response?.data?.message || "Something went wrong"
                )
            } else {
                setMessage("Unexpected error occurred")
            }
        } finally {
            setLoading(false)
        }
    }


    return (
        <div>

            <h1 className="signup-heading">
                100x School-User Signup
            </h1>
            <div className="signup-container">
                <input
                    type="text"
                    placeholder="Username"
                    className="input-field"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="input-field"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                {loading ? (
                    <div className="loader-container">
                        <div className="loader"></div>
                    </div>
                ):
                 <button
                    onClick={handleSignup}
                    className="signup-btn"
                    disabled={loading}   >

                    {loading ? "Creating..." : "Signup"}

                </button>
                
                }

               

                <p>{message}</p>

                <div className="signin-link">
                    <p>Already have an Account</p>
                    <Link to="/signin">
                        Signin
                    </Link>
                </div>
            </div>
        </div>
    )
}