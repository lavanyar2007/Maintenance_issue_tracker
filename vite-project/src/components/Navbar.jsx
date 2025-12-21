import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/home");
  };

  const isActive = (path) =>
    location.pathname === path
      ? "bg-cyan-500 text-white shadow-md scale-105"
      : "bg-cyan-400/20 text-white hover:bg-cyan-400/40";

  return (
    <nav
      className="
        sticky top-0 z-50 w-full h-20
        px-8 flex items-center justify-between
        bg-cyan-800/90 backdrop-blur-xl
        border-b border-cyan-700/60
        shadow-lg
      "
    >
      {/* Logo */}
      <div
        onClick={() => navigate("/home")}
        className="
          flex items-center gap-2
          cursor-pointer select-none
          hover:scale-105 transition-transform
        "
      >
        <span className="text-cyan-400 text-3xl font-extrabold tracking-tight">
          HL
        </span>
        <span className="text-white text-lg font-semibold tracking-wide">
          Maintenance
        </span>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-3 text-sm md:text-base">
        <Link
          to="/home"
          className={`px-5 py-2 rounded-full transition-all duration-300 ${isActive("/home")}`}
        >
          Home
        </Link>

        {role === "user" && (
          <>
            <Link
              to="/requests"
              className={`px-5 py-2 rounded-full transition-all duration-300 ${isActive("/requests")}`}
            >
              Requests
            </Link>

            <Link
              to="/requests/completed"
              className={`px-5 py-2 rounded-full transition-all duration-300 ${isActive("/requests/completed")}`}
            >
              Completed
            </Link>
          </>
        )}

        {role === "staff" && (
          <Link
            to="/staff/requests"
            className={`px-5 py-2 rounded-full transition-all duration-300 ${isActive("/staff/requests")}`}
          >
            Assigned Requests
          </Link>
        )}

        {role === "admin" && (
          <Link
            to="/admin/requests"
            className={`px-5 py-2 rounded-full transition-all duration-300 ${isActive("/admin/requests")}`}
          >
            All Requests
          </Link>
        )}
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center gap-3">
        {!token ? (
          <>
            <Link
              to="/login"
              className="
                px-5 py-2 rounded-full
                bg-cyan-500 text-white font-semibold
                shadow-md hover:shadow-cyan-400/40
                hover:bg-cyan-400
                transition-all duration-300
                hover:scale-105
              "
            >
              Login
            </Link>

            <Link
              to="/register"
              className="
                px-5 py-2 rounded-full
                border border-cyan-400
                text-white font-semibold
                hover:bg-cyan-400/30
                transition-all duration-300
                hover:scale-105
              "
            >
              Sign Up
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="
              px-5 py-2 rounded-full
              bg-cyan-500 text-white font-semibold
              shadow-md hover:shadow-cyan-400/40
              hover:bg-cyan-400
              transition-all duration-300
              hover:scale-105
            "
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
