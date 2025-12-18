import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/home");
  };

  return (
    <nav className="sticky top-0 z-50 w-full h-20 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 flex items-center justify-between px-6 shadow-lg">
      
      {/* Logo */}
      <div className="text-white text-2xl font-bold tracking-wide">
        Solver
      </div>

      {/* Navigation Links */}
      <div className="flex gap-4 text-sm md:text-base">
        {/* Home is always visible */}
        <Link
          to="/home"
          className="bg-white/90 text-rose-600 px-5 py-1.5 rounded-full hover:bg-white transition"
        >
          Home
        </Link>

        {role === "user" && (
          <>
            <Link
              to="/requests"
              className="bg-white/90 text-rose-600 px-5 py-1.5 rounded-full hover:bg-white transition"
            >
              Requests
            </Link>
            <Link
              to="/requests/completed"
              className="bg-white/90 text-rose-600 px-5 py-1.5 rounded-full hover:bg-white transition"
            >
              Completed Requests
            </Link>
          </>
        )}

        {role === "staff" && (
          <>
            <Link
              to="/staff/requests"
              className="bg-white/90 text-rose-600 px-5 py-1.5 rounded-full hover:bg-white transition"
            >
              Assigned Requests
            </Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link
              to="/admin/requests"
              className="bg-white/90 text-rose-600 px-5 py-1.5 rounded-full hover:bg-white transition"
            >
              All Requests
            </Link>
          </>
        )}
      </div>

      {/* Auth Buttons */}
      <div className="flex gap-3">
        {!token ? (
          <>
            <Link
              to="/login"
              className="bg-white text-rose-600 px-5 py-2 rounded-lg shadow hover:bg-rose-50 transition font-medium"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="border border-white text-white px-5 py-2 rounded-lg hover:bg-white hover:text-rose-600 transition font-medium"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-rose-700 hover:bg-rose-800 text-white px-5 py-2 rounded-lg shadow transition"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
