import React from "react";
import { useState } from "react";

export default function LoginForm() {
  const [userName, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [teamNumber, setTeamNumber] = useState("")
  const [role, setRole] = useState("")

  const handleSubmit = async (e)=>{
    e.preventDefault()
    const userData = {
      userName,
      email,
      password,
      teamNumber,
      role
    }
    const response = await fetch('http://localhost:3000/signup', {
      method:"POST",
      headers: {
        "Content-Type":"application/json"
      },
      body: JSON.stringify(userData)
    })
    const data = await response.json()
    console.log(data) 
  }

  return (
    <div>
      <form id="Login" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <div>
          <input 
            type="text" 
            placeholder="UserName"
            value = {userName}
            onChange={(e)=>{setUserName(e.target.value)}} 
          />
        </div>
        <div>
          <input 
            type="email" 
            placeholder="Email"
            value = {email}
            onChange={(e)=>{setEmail(e.target.value)}}
          />
        </div>

        <div>
          <input 
            type="password" 
            placeholder="Password"
            value={password}
            onChange={(e)=>{setPassword(e.target.value)}}
          />
        </div>

        <div>
          <input 
            type="text" 
            placeholder="Team Number"
            value={teamNumber}
            onChange={(e)=>{setTeamNumber(e.target.value)}}
          />
        </div>

        <div>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="Student">Student</option>
            <option value="Assitant">Assitant</option>
          </select>
        </div>

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
