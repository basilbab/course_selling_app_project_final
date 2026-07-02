import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate=useNavigate()
  function handleSignup()
  {
    navigate("/signup")
  }
  return (
    <div>
      Home
      <button  onClick={handleSignup}>Signup</button>
      
      </div>
    
  )
}
