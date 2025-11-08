import { createContext, useContext, useState } from "react";

const LibraryContext = createContext();

export function LibraryProvider({ children }) {
  const [user, setUser] = useState(null); // { username: "...", role: "pegawai" | "pengunjung" }
  const [books, setBooks] = useState([]);

  const login = (username, password) => {
    if (username === "admin" && password === "admin123") {
      setUser({ username, role: "pegawai" });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const addBook = (book) => {
    if (!user || user.role !== "pegawai") return;
    setBooks([...books, book]);
  };

  return (
    <LibraryContext.Provider value={{ user, login, logout, books, addBook }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  return useContext(LibraryContext);
}
