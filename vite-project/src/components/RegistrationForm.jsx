import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaUserPlus } from "react-icons/fa";

const RegistrationForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);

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
      toast.error(err.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('/bg1.jpg')" }}
    >
     
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/30 backdrop-blur-[1px]" />

     
      <form
        onSubmit={handleRegister}
        className="
          relative z-10
          w-[90%] max-w-md
          rounded-2xl
          bg-slate-900/45
          backdrop-blur-lg
          border border-white/20
          ring-1 ring-white/10
          p-8
          space-y-5
          shadow-2xl
        "
      >
        
        <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-xl bg-cyan-600/20">
          <FaUserPlus className="text-cyan-300 text-2xl" />
        </div>

        <h1 className="text-3xl font-bold text-center text-white tracking-wide">
          Create <span className="text-cyan-300">Account</span>
        </h1>

        
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="
            w-full p-3 rounded-xl
            bg-white/10 text-white
            border border-white/20
            placeholder-slate-400
            focus:ring-2 focus:ring-cyan-400
            outline-none transition
          "
        />

        
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="
            w-full p-3 rounded-xl
            bg-white/10 text-white
            border border-white/20
            placeholder-slate-400
            focus:ring-2 focus:ring-cyan-400
            outline-none transition
          "
        />

      
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="
            w-full p-3 rounded-xl
            bg-white/10 text-white
            border border-white/20
            placeholder-slate-400
            focus:ring-2 focus:ring-cyan-400
            outline-none transition
          "
        />

     
        <div className="relative">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="
              w-full p-3 rounded-xl
              bg-white/10 text-white
              border border-white/20
              focus:ring-2 focus:ring-cyan-400
              outline-none appearance-none cursor-pointer
            "
          >
            <option value="user" className="text-gray-900">User</option>
            <option value="staff" className="text-gray-900">Staff</option>
          </select>

          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            ▼
          </span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`
            w-full py-3 rounded-xl font-semibold text-white
            transition-all duration-200 shadow-lg
            ${
              loading
                ? "bg-cyan-400 cursor-not-allowed"
                : "bg-cyan-600 hover:bg-cyan-500 hover:shadow-cyan-500/40 active:scale-[0.98]"
            }
          `}
        >
          {loading ? "Creating account..." : "Register"}
        </button>

      
        <p className="text-center text-slate-300 text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-cyan-300 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegistrationForm;
