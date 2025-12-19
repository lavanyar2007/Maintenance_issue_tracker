import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaTools } from "react-icons/fa";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3000/auth/login", {
        email,
        password,
      });

      const { token, role } = res.data;

      sessionStorage.setItem("token", token);
      sessionStorage.setItem("role", role);
      sessionStorage.setItem("isLoggedIn", "true");

      toast.success("Login successful!");

      if (role === "user") navigate("/requests");
      else if (role === "staff") navigate("/staff/requests");
      else if (role === "admin") navigate("/admin/requests");
      else navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.error || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/bg1.jpg')" }}
    >
      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1.5px]" />

      {/* Glass Login Card */}
      <form
        onSubmit={handleLogin}
        className="
          relative z-10
          w-[92%] max-w-md
          rounded-2xl
          bg-slate-900/50
          backdrop-blur-xl
          border border-white/15
          shadow-2xl
          px-8 py-10
          space-y-6
          transition-all duration-300
          hover:scale-[1.01]
        "
      >
        {/* Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-500/20 ring-1 ring-cyan-400/30">
          <FaTools className="text-cyan-300 text-2xl" />
        </div>

        {/* Heading */}
        <h1 className="text-center text-3xl font-bold tracking-wide text-white">
          Welcome Back
        </h1>
        <p className="text-center text-sm text-slate-300">
          Login to continue managing requests
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="
            w-full rounded-xl
            bg-slate-800/60
            px-4 py-3
            text-white placeholder-slate-400
            border border-white/10
            outline-none
            focus:ring-2 focus:ring-cyan-500/50
          "
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="
            w-full rounded-xl
            bg-slate-800/60
            px-4 py-3
            text-white placeholder-slate-400
            border border-white/10
            outline-none
            focus:ring-2 focus:ring-cyan-500/50
          "
        />

        {/* Login Button */}
        <button
          type="submit"
          disabled={loading}
          className={`
            w-full rounded-xl py-3
            font-semibold text-white
            transition-all duration-200
            shadow-lg
            ${
              loading
                ? "bg-cyan-400 cursor-not-allowed"
                : "bg-cyan-600 hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-[0.97]"
            }
          `}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-slate-300">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-cyan-300 hover:text-cyan-200 underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
