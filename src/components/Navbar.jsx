import { Link } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useLibrary();

  return (
    <nav className="navbar">
      <div>
        <Link to="/">Home</Link>
        <Link to="/library">Daftar Buku</Link>
        {user?.role === "pegawai" && <Link to="/add-book">Tambah Buku</Link>}
        <Link to="/about">Tentang</Link>
      </div>

      <div>
        {!user ? (
          <Link to="/Daftar Buku"></Link>
        ) : (
          <button className="logout-btn" onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}
