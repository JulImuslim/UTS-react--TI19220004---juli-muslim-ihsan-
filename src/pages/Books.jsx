import { useLibrary } from "../context/LibraryContext";
import "./Library.css";

export default function Books() {
  const { books } = useLibrary();

  return (
    <div className="library-page">
      <h1>📖 Daftar Buku</h1>

      {books.length === 0 ? (
        <p className="empty">Belum ada buku tersedia.</p>
      ) : (
        <ul className="book-list">
          {books.map((book, index) => (
            <li key={index} className="book-card">
              <h3>{book.title}</h3>
              <p>Penulis: {book.author}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
