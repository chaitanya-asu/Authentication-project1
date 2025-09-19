import React from "react";
import { Link } from "react-router-dom";
const AuthHome = () => {
  return (
    <div
      className="container-fluid"
      style={{
        // eslint-disable-next-line no-undef
        backgroundImage: "url('/images/final.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="order">
        <div className="logo">
          <img src="https://ajacs.in/assets/aja-B5e6k7Ai.webp" alt="noimg" style={{ width: "350px", marginBottom: "30px"}}/>
        </div>
        <div>
          <div
            className="card rounded shadow"
            style={{
              width: "350px",
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(2px)",
              border: "1px solid rgba(255,255,255,0.3)",
              marginRight: 10,
            }}
          >
            <div className="card-header">
              <h1 className="greet">TCT</h1>
            </div>
            <div className="card-body">
              <ul>
                <li>
                  <button className="rounded-button">
                    <Link to="/login">Login</Link>
                  </button>
                </li>
                <li>
                  <button className="rounded-button">
                    <Link to="/register">Register</Link>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div>
          <div
            className="card rounded shadow"
            style={{
              width: "350px",
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(5px)",
              border: "1px solid rgba(255,255,255,0.3)",
            }}
          >
            <div className="card-header">
              <h1 className="greet">ALT</h1>
            </div>
            <div className="card-body">
              <ul>
                <li>
                  <button className="rounded-button">
                    <Link to="/altlogin">Login</Link>
                  </button>
                </li>
                <li>
                  <button className="rounded-button">
                    <Link to="/altregister">Register</Link>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthHome;
