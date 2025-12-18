import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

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

      // Navigate based on role
      if (role === "user") {
        navigate("/requests");
      } else if (role === "staff") {
        navigate("/staff/requests");
      } else if (role === "admin") {
        navigate("/admin/requests");
      } else {
        navigate("/"); // fallback
      }
    } catch (err) {
      toast.error(
        err.response?.data?.error || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('/bg1.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-rose-900/70 backdrop-blur-sm"></div>

      {/* Login Card */}
      <form
        onSubmit={handleLogin}
        className="relative z-10 bg-white/20 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-6"
      >
        <h1 className="text-4xl font-extrabold text-center text-rose-100 drop-shadow-lg">
          Welcome Back
        </h1>

        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-3 rounded-xl bg-white/30 border border-rose-200 placeholder-rose-200 text-white focus:ring-2 focus:ring-rose-400 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full p-3 rounded-xl bg-white/30 border border-rose-200 placeholder-rose-200 text-white focus:ring-2 focus:ring-rose-400 outline-none"
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-xl font-bold text-white transition duration-300 shadow-lg
            ${
              loading
                ? "bg-rose-400 cursor-not-allowed"
                : "bg-gradient-to-r from-rose-400 via-rose-500 to-rose-600 hover:scale-105 hover:shadow-2xl"
            }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-rose-100">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-bold underline hover:text-rose-300"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
