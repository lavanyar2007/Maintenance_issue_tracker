import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const RegistrationForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("user");


  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("http://localhost:3000/auth/register", {
        name,
        email,
        password,
        role,
      });

      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(
        err.response?.data?.error || "Registration failed"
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

      {/* Register Card */}
      <form
        onSubmit={handleRegister}
        className="relative z-10 bg-white/20 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-6"
      >
        <h1 className="text-4xl font-extrabold text-center text-rose-100 drop-shadow-lg">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-3 rounded-xl bg-white/30 border border-rose-200 placeholder-rose-200 text-white focus:ring-2 focus:ring-rose-400 outline-none"
        />

        <input
          type="email"
          placeholder="Email Address"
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
        <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="w-full p-3 rounded-xl bg-white/30 border border-rose-200 text-white"
        >
        <option value="user">user</option>
        <option value="staff">staff</option>
      </select>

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
          {loading ? "Creating Account..." : "Register"}
        </button>

        <p className="text-center text-rose-100">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-bold underline hover:text-rose-300"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegistrationForm;
