import { Navigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";

export default function ProtectedRoute({ children, adminOnly }) {
  const { user } = useLibrary();

  if (!user) return <Navigate to="/login" replace />;

  if (adminOnly && user.role !== "admin") return <Navigate to="/library" replace />;

  return children;
}
