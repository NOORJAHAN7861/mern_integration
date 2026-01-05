import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <nav className="bg-white border-b">
      <div className="max-w-5xl mx-auto p-4 flex justify-between items-center">
        <Link to="/" className="font-semibold text-blue-600">MERN CRM</Link>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-600">Hi, {user.name}</span>
              <Link to="/customers/new" className="px-3 py-1 bg-blue-600 text-white rounded">Add Customer</Link>
              <button onClick={logout} className="px-3 py-1 border rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1">Login</Link>
              <Link to="/register" className="px-3 py-1">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}