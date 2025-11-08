import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // For navigation
 
const LoginPage = () => {
  const navigate = useNavigate(); // React Router hook for navigation
 
  // State for user input
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
 
  // Styles
  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#F6F6F6", // Light blue background
  };
 
  const formStyle = {
    backgroundColor: "#ffffff",
    padding: "30px",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    width: "300px",
    textAlign: "center",
  };
 
  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "10px",
    marginLeft: "-8px",
    marginRight: "20px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };
 
  const buttonStyle = {
    width: "105%",
    marginLeft: "-5px",
    padding: "10px",
    backgroundColor: "#384988", // Blue button
    color: "#ffffff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };
 
  const headerStyle = {
    color: "F6F6F6",
    marginBottom: "20px",
  };
 
  const handleLogin = (e) => {
    e.preventDefault(); // Prevent form submission
 
    // Fetch credentials from environment variables
    const validUsername = process.env.REACT_APP_USERNAME;
    const validPassword = process.env.REACT_APP_PASSWORD;
 
    if (username === validUsername && password === validPassword) {
      navigate("/InventoryDashboard"); // Navigate to Dashboard1 if credentials are valid
    } else {
      setErrorMessage("Incorrect username or password. Please try again.");
    }
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleLogin}>
        <h2 style={headerStyle}>Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <button type="submit" style={buttonStyle}>
          Login
        </button>
        {errorMessage && <p style={{ color: "red", marginTop: "10px" }}>{errorMessage}</p>}
      </form>
    </div>
  );
};
 
export default LoginPage;