import React, { useState } from 'react'
import apiServices from "../services/api";
import { useNavigate } from "react-router-dom";

const AltRegister = () => {
    const [id, setId] = useState("");
      const [username, setUsername] = useState("");
      const [email, setEmail] = useState("");
      const [password, setPassword] = useState("");
      const navigate = useNavigate("");
    
      const saveData = (e) => {
    e.preventDefault();
    apiServices.createRecord({id,username,email,password}).then((res)=>console.log(res.data))
    setId("");
    setUsername("")
    setEmail("");
    setPassword("");
    navigate("/")
  };

    
  return (
    <div>
       <div style={{backgroundImage:"url(https://images.unsplash.com/photo-1521080755838-d2311117f767?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGVhbHxlbnwwfHwwfHx8MA%3D%3D)",
        height:'100vh',
        backgroundPosition:'center',
        backgroundSize:'cover',
        display:'flex',
        justifyContent:'center',
        alignItems:'center'
    }}>
    
    <div
        className="card col col-5"
        style={{
          backgroundColor: "rgba(46,46,46,0.2)",
          backdropFilter: "blur(3px)",
        }}
      >
        <div className="card-header">
          <h1>Register</h1>
        </div>
        <div className="card-body">
          <form className="p-5" onSubmit={saveData} >
            <div className="mb-3">
              <label htmlFor="signupID" className="form-label">
                ID
              </label>
              <input
                type="text"
                className="form-control"
                id="signupID"
                placeholder="Enter Unique-ID"
                value={id}
                onChange={(e)=>setId(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="signupName" className="form-label">
                Username
              </label>
              <input
                type="text"
                className="form-control"
                id="signupName"
                placeholder="Enter Username"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="signupEmail" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="signupEmail"
                placeholder="Enter email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="signupPassword" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="signupPassword"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="signupConfirm" className="form-label">
                Confirm Password
              </label>
              <input
                type="password"
                className="form-control"
                id="signupConfirm"
                placeholder="Confirm Password"
              />
            </div>

            <button type="submit" className="btn btn-success w-100">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
    </div>
  )
}

export default AltRegister
