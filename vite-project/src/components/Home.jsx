import { Link } from "react-router";
import  { useEffect } from "react";




const Home = () => {

  useEffect(() => {
    // Clear login data whenever Home page is visited
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("isLoggedIn");
  }, []);

  return (
    <div
      className="h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/bg1.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-rose-800/50 backdrop-blur-[2px]"></div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 space-y-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-rose-300 drop-shadow-lg mb-4">
          Maintenance Issue Tracker
        </h1>
        <p className="text-rose-100 max-w-xl text-lg md:text-xl mb-8 drop-shadow-md">
          Report issues, track maintenance requests, and manage assignments easily.
        </p>

        {/* Center buttons */}
        <div className="flex flex-col md:flex-row gap-4">
          <Link
            to="/login"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-400 via-rose-500 to-rose-600 text-white font-semibold shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-xl"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-rose-500 text-white font-semibold shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-xl"
          >
            Sign Up
          </Link>
        </div>
      </div>

      {/* Optional bottom decoration */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-rose-900/80 to-transparent"></div>
    </div>
  );
};

export default Home;
