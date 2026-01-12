import { useState } from "react";
import { API_BASE } from "./config";
import { useNavigate } from "react-router-dom";

export default function Signin() {
  const navigate = useNavigate();

  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [message, setMessage] = useState("");

  const handlesubmit = async () => {
    if (!username || !password) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      const res = await fetch(API_BASE + "/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      localStorage.setItem("username",username);
      localStorage.setItem("token" , data.token);


      setMessage("Login successful ✅");

      setTimeout(() => {
        navigate("/home");
      }, 800);

    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <h2 style={{ color: "#00ffc8" }}>Sign In</h2>

        <input
          placeholder="Enter your user Id"
          value={username}
          onChange={(e) => setusername(e.target.value)}
        />

        <input
          placeholder="Enter your password"
          type="password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />

        <button className="primary" onClick={handlesubmit}>
          Login
        </button>

        {message && <p className="popup">{message}</p>}

        <p
          onClick={() => navigate("/signup")}
          style={{ cursor: "pointer", color: "#00ffc8" }}
        >
          Don't have an account? Sign up
        </p>
      </div>
    </div>
  );
}
