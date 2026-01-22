import { useContext, useState } from "react";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [name, setName] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(name);
    navigate("/");
  };

  return (
    <div className="card auth-card">
      <h2>Sign In</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="search"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button className="download-btn" style={{ marginTop: 16 }}>
          Sign In
        </button>
      </form>
    </div>
  );
}
