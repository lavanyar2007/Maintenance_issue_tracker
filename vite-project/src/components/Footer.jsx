import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-rose-500 via-pink-600 to-rose-600 text-white mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Brand & Social */}
        <div>
          <h2 className="text-2xl font-bold mb-2 text-rose-200">Maintenance Tracker</h2>
          <p className="text-rose-100">support@maintenance.com</p>
          <div className="flex gap-3 mt-3">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookF className="hover:text-rose-300 transition" />
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="hover:text-rose-300 transition" />
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
              <FaYoutube className="hover:text-rose-300 transition" />
            </a>
            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer">
              <FaTiktok className="hover:text-rose-300 transition" />
            </a>
          </div>
        </div>

        {/* Menu */}
        <div>
          <h3 className="font-semibold mb-2 text-rose-200">Menu</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/home" className="hover:text-rose-300 transition">Home</Link>
            </li>
            <li>
              <Link to="/requests" className="hover:text-rose-300 transition">Requests</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-rose-300 transition">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-rose-300 transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Account / Auth */}
        <div>
          <h3 className="font-semibold mb-2 text-rose-200">Account</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/login" className="hover:text-rose-300 transition">Login</Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-rose-300 transition">Register</Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-rose-300 transition">Terms</Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-rose-300 transition">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="font-semibold mb-2 text-rose-200">Resources</h3>
          <ul className="space-y-1">
            <li>
              <Link to="/info" className="hover:text-rose-300 transition">Info Centre</Link>
            </li>
            <li>
              <Link to="/dosing" className="hover:text-rose-300 transition">Dosing Chart</Link>
            </li>
            <li>
              <Link to="/advice" className="hover:text-rose-300 transition">Expert Advice</Link>
            </li>
            <li>
              <Link to="/videos" className="hover:text-rose-300 transition">Video Library</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-rose-700 text-center py-4 text-sm text-rose-100">
        &copy; {new Date().getFullYear()} Maintenance Tracker. Website by{" "}
        <a href="#" className="hover:text-rose-300 underline">Lavi</a>
      </div>
    </footer>
  );
};

export default Footer;
