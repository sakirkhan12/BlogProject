import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

export default function ProtectedRoute({ children }) {
  const token = Cookies.get("token"); // ✅ token get from cookies

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
}