import { useLibrary } from "../context/LibraryContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { books, user } = useLibrary();

  return (
    <div style={{ padding: "30px" }}>
      <h1>Buku</h1>
      <p>Semua pengunjung dapat melihat buku yang tersedia.</p>

      <ul style={{ marginTop: "10px" }}>
        {books.map((b, i) => (
          <li key={i}>
            <strong>{b.title}</strong> — {b.author}
          </li>
        ))}
      </ul>

      {!user && (
        <p style={{ marginTop: "20px" }}>
          <Link to="/login"></Link>
        </p>
      )}
    </div>
  );
}
