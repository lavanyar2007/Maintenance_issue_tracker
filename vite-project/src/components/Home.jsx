import { Link } from "react-router";
import { useEffect } from "react";
import { FaTools } from "react-icons/fa";

const Home = () => {
  useEffect(() => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("isLoggedIn");
  }, []);

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/bg1.jpg')" }}
    >
      {/* Cinematic overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1.5px]" />

      {/* Glass Card */}
      <div
        className="
          relative z-10
          w-[92%] max-w-sm
          rounded-2xl
          bg-slate-900/50
          backdrop-blur-xl
          border border-white/15
          shadow-2xl
          px-8 py-9
          text-center
          transition-all duration-300
          hover:scale-[1.01]
        "
      >
        {/* Icon */}
        <div
          className="
            mx-auto mb-6
            flex h-14 w-14 items-center justify-center
            rounded-xl
            bg-cyan-500/20
            ring-1 ring-cyan-400/30
          "
        >
          <FaTools className="text-cyan-300 text-2xl" />
        </div>

        {/* Title */}
        <h1 className="mb-2 text-3xl font-bold tracking-wide text-white">
          Track<span className="text-cyan-300">N</span>Fix
        </h1>

        {/* Subtitle */}
        <p className="mb-8 text-sm leading-relaxed text-slate-300">
          Seamless maintenance tracking.
          <br />
          Report, manage, and resolve.
        </p>

        {/* Primary Button */}
        <Link
          to="/register"
          className="
            block w-full rounded-xl
            bg-cyan-600 py-3
            text-white font-semibold
            shadow-lg shadow-cyan-500/20
            transition-all duration-200
            hover:bg-cyan-500
            hover:shadow-cyan-500/40
            active:scale-[0.97]
          "
        >
          Get Started
        </Link>

        {/* Secondary Button */}
        <Link
          to="/login"
          className="
            mt-4 block w-full rounded-xl
            border border-white/10
            bg-slate-800/70 py-3
            text-slate-200 font-medium
            transition-all duration-200
            hover:bg-slate-700/70
          "
        >
          I already have an account
        </Link>

        {/* Footer */}
        <p className="mt-6 text-[11px] leading-relaxed text-slate-400">
          By continuing, you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default Home;
