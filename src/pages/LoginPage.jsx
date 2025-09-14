import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    localStorage.setItem("mock_user", JSON.stringify({ email }));
    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "20px auto" }}>
      <h2>Login / Signup</h2>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
      <br />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
      <br />
      <button type="submit">Login</button>
    </form>
  );
}
