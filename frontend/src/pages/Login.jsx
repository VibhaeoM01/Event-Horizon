import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
const Login = () => {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error,setError]=useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try { 
      const response = await axios.post("http://localhost:8080/api/auth/login", formData); 
      const data = response.data;
      if (data.token) {
        login(data.token);
        navigate("/");
      } else {
        setError(true);
        setTimeout(()=> setError(false),3000)
      }
    } catch (error) {
      setError(true);
      setTimeout(()=> setError(false),3000)
      console.error("Login error:", error);
      // alert("Login failed"); 
    }
  };

  return (
    <div className="main" style={{ padding: "50px 20px", minHeight: "80vh" }}>
      <div
        style={{
          maxWidth: "400px",
          margin: "0 auto",
          backgroundColor: "white",
          padding: "40px",
          borderRadius: "8px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#6a0dad",
          }}
        >
          Login to EventHorizon
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Email:
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                fontSize: "16px",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Password:
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "5px",
                fontSize: "16px",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#6a0dad",
              color: "white",
              border: "none",
              borderRadius: "5px",
              fontSize: "16px",
              cursor: "pointer",
              marginBottom: "20px",
            }}
          >
            Login
          </button>
          {error && 
            <p>Invalid Credential</p>
          }
        </form>

        <p style={{ textAlign: "center" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#6a0dad" }}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
