import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import "./Login.css";

export default function Login() {
  const { login } = useLibrary();
  const navigate = useNavigate();
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      navigate("/library");
    } else {
      setError("Username atau password salah!");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={submit}>
        <h2>Login Pegawai</h2>
        <input type="text" placeholder="Username" onChange={(e)=>setUser(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e)=>setPass(e.target.value)} />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button>Masuk</button>
      </form>
    </div>
  );
}
