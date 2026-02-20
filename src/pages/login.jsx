import React from "react";
import { useState } from "react";

export default function LoginForm() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState("")

    const handleLogin = async (e) =>{
        e.preventDefault()
        const loginData = {
            email,
            password
        }
        try {
            const response = await fetch('http://localhost:3000/login',{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(loginData)
            })
            const data = await response.json()
            console.log(data.role)
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div>
      <form onSubmit={handleLogin}>
        <h2>Login</h2>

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

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
