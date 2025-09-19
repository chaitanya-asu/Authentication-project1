import React, { useState } from "react";
import apiServices from "../services/api";
import { useNavigate } from "react-router-dom";



const AltLogin = () => {
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const check = (e) => {
  e.preventDefault();
  apiServices.getAllRecords().then((temp) => {
    const response = temp.data;
    const found = response.find(
      (res) => res.email === mail && res.password === password
    );
    if (found) {
      navigate("/home");
    } else {
      alert("Email or Password mismatched. Please check again!");
    }
  });
};

  return (
    <div>
      <div
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1570552957726-dab5f25d71ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHRlYWx8ZW58MHx8MHx8fDA%3D)",
          height: "100vh",
          backgroundPosition: "center",
          backgroundSize: "cover",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          className="card col-4"
          style={{
            backgroundColor: "rgba(46, 46,46, 0.4)",
            backdropFilter: "blur(3px)",
          }}
        >
          <div className="card-header">
            <h1>Login</h1>
          </div>
          <div className="card-body">
            <form className="p-5" onSubmit={check}>
              <div className="mb-3">
                <label htmlFor="loginEmail" className="form-label">
                  <b>Email address</b>
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="loginEmail"
                  placeholder="Enter email"
                  value={mail}
                  onChange={(e) => setMail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="loginPassword" className="form-label">
                  <b>Password</b>
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="loginPassword"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-success w-100 mt-4">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AltLogin;
