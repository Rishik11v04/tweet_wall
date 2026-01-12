import { useState } from "react";
import { API_BASE } from "./config";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [cpassword, setcpassword] = useState("");
  const [message, setMessage] = useState("");

  const regsubmit = async () => {
    if (!username || !password || !cpassword) {
      setMessage("Please fill all fields");
      return;
    }

    if (password !== cpassword) {
      setMessage("Passwords do not match");
      return;
    }

    try {
      const res = await fetch(API_BASE + "/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Registration failed");
        return;
      }

      setMessage("Account created successfully ✅");

      localStorage.setItem("username",username);
      localStorage.setItem("token", data.token);

      setTimeout(() => {
        navigate("/home");
      }, 1000);

    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <h2 style={{ color: "#00ffc8" }}>Sign Up</h2>

        <input
          placeholder="Enter your user Id"
          value={username}
          onChange={(e) => setusername(e.target.value)}
        />

        <input
          placeholder="New password"
          type="password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />

        <input
          placeholder="Confirm password"
          type="password"
          value={cpassword}
          onChange={(e) => setcpassword(e.target.value)}
        />

        <button className="primary" onClick={regsubmit}>
          Register
        </button>

        {message && <p className="popup">{message}</p>}

        <p
          onClick={() => navigate("/")}
          style={{ cursor: "pointer", color: "#00ffc8" }}
        >
          Already have an account? Sign in
        </p>
      </div>
    </div>
  );
}
