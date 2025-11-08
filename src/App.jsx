import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LibraryProvider } from "./context/LibraryContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Library from "./pages/Library";
import AddBook from "./pages/AddBook";
import About from "./pages/About";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

import ProtectedRoute from "./routes/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <LibraryProvider> {/** WAJIB */}
      <Router>
        <Navbar />
        <div className="content">
          <Routes>

            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/library"
              element={
                <ProtectedRoute>
                  <Library />
                </ProtectedRoute>
              }
            />

            <Route
              path="/add-book"
              element={
                <ProtectedRoute>
                  <AddBook />
                </ProtectedRoute>
              }
            />

            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />

          </Routes>
        </div>
      </Router>
    </LibraryProvider>
  );
}

export default App;
