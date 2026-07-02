import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import api from '@/API/api';
import { AxiosError } from "axios";
import './spinning_loader.css'

export default function Signin() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    const navigate = useNavigate()

    async function handleSignin() {
        setLoading(true)
        setMessage('')
        try {
            const data = {
                username,
                password
            }
            const response = await api.post("/user/signin", data)
            console.log(response.data)
            if (response.data.success) {
                const token = response.data.token
                localStorage.setItem("token", token)
                setMessage(response.data.message)
                navigate("/viewcourse")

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
                100x School-User Signin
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
                ):<button
                    onClick={handleSignin}
                    className="signup-btn"
                    disabled={loading}   >

                    {loading ? "Checkng Access..." : "Signin"}

                </button>}
                

                <p>{message}</p>


            </div>
        </div>
    )
}
