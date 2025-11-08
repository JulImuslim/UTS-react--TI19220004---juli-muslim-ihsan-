import { useLibrary } from "../context/LibraryContext";
import { Link } from "react-router-dom";
import "./Library.css";

export default function Library() {
  const { user, books } = useLibrary();

  if (!user || user.role !== "pegawai") {
    return (
      <div className="library-page">
        <h2>⛔ Akses Ditolak</h2>
        <p>Halaman ini hanya untuk pegawai.</p>
      </div>
    );
  }

  return (
    <div className="library-page">
      <h1>📚 Manajemen Buku (Pegawai)</h1>

      <Link to="/add-book" className="add-button">
        + Tambah Buku
      </Link>

      {books.length === 0 ? (
        <p className="empty">Belum ada buku yang ditambahkan.</p>
      ) : (
        <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%", marginTop: "15px" }}>
          <thead style={{ background: "#eee" }}>
            <tr>
              <th>Judul Buku</th>
              <th>Penulis</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book, index) => (
              <tr key={index}>
                <td>{book.title}</td>
                <td>{book.author}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
