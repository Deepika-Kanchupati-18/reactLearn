import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../App.css";

function SignupPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:8000/api/signup/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.success) {
        alert("Account created successfully! Please log in.");
        navigate("/");
      } else {
        alert(data.message || "Signup failed. Please try again.");
      }
    } catch (err) {
      console.error("Signup error:", err);
      alert("Something went wrong. Please try again.");
    }
  };
  return (
    <div className="login-page">
      <form onSubmit={handleSignup} className="login-box">
        <h2>Sign Up</h2>
        <div className="input-group">
          <label>Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Choose a username" required />
        </div>
        <div className="input-group">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" required />
        </div>
        <button type="submit" className="login-btn">Sign Up</button>
        <p>Already have an account? <Link to="/">Log in</Link></p>
      </form>
    </div>
  );
}
export default SignupPage;