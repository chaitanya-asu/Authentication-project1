import React, { useState } from "react";
import apiServices from "../services/api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const check = (e) => {
    e.preventDefault();

    //   try {
    //     const response = await apiServices.getAllRecords();
    //     const temp = response.data;

    //     const found = temp.find(
    //       (res) => res.email === mail && res.password === password
    //     );

    //     if (found) {
    //       navigate("/home");
    //     } else {
    //       alert("Email or Password mismatched. Please check again!");
    //     }
    //   } catch (error) {
    //     console.error("Login error:", error);
    //     alert("Something went wrong. Please try again later.");
    //   }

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
    <div
      style={{
        backgroundImage: "url('/images/hiihh.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        // backgroundColor:"#2E2E2E",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="card col col-5"
        style={{
          backgroundColor: "rgba(104, 165, 166, 0.4)",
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
                Password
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
  );
};

export default Login;
