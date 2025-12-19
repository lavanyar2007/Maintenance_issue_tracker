import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="
        bg-gradient-to-b from-cyan-900/95 to-cyan-950
        text-white backdrop-blur-xl
        border-t border-cyan-700/50
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Brand & Social */}
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-wide text-white drop-shadow-md">
            Maintenance Tracker
          </h2>

          <p className="text-cyan-100/90 text-sm">
            support@maintenance.com
          </p>

          <div className="flex gap-4 pt-2">
            {[
              { Icon: FaFacebookF, link: "https://www.facebook.com" },
              { Icon: FaInstagram, link: "https://www.instagram.com" },
              { Icon: FaYoutube, link: "https://www.youtube.com" },
              { Icon: FaTiktok, link: "https://www.tiktok.com" },
            ].map(({ Icon, link }, index) => (
              <a
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  p-2 rounded-full
                  bg-cyan-800/60
                  hover:bg-cyan-700
                  transition-all duration-300
                  hover:scale-110 hover:shadow-lg
                  hover:shadow-cyan-500/40
                "
              >
                <Icon className="text-cyan-200 hover:text-white transition" />
              </a>
            ))}
          </div>
        </div>

        {/* Menu */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-slate-100">
            Menu
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/home", label: "Home" },
              { to: "/requests", label: "Requests" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((item, i) => (
              <li key={i}>
                <Link
                  to={item.to}
                  className="
                    text-cyan-100
                    hover:text-cyan-400
                    transition-all duration-300
                    hover:translate-x-1 inline-block
                  "
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-slate-100">
            Account
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/login", label: "Login" },
              { to: "/register", label: "Register" },
              { to: "/terms", label: "Terms" },
              { to: "/privacy", label: "Privacy Policy" },
            ].map((item, i) => (
              <li key={i}>
                <Link
                  to={item.to}
                  className="
                    text-cyan-100
                    hover:text-cyan-400
                    transition-all duration-300
                    hover:translate-x-1 inline-block
                  "
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-lg mb-4 text-slate-100">
            Resources
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { to: "/info", label: "Info Centre" },
              { to: "/dosing", label: "Dosing Chart" },
              { to: "/advice", label: "Expert Advice" },
              { to: "/videos", label: "Video Library" },
            ].map((item, i) => (
              <li key={i}>
                <Link
                  to={item.to}
                  className="
                    text-cyan-100
                    hover:text-cyan-400
                    transition-all duration-300
                    hover:translate-x-1 inline-block
                  "
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cyan-700/50 text-center py-4 text-sm text-cyan-200">
        &copy; {new Date().getFullYear()} Maintenance Tracker. Built with ❤️ by{" "}
        <a
          href="#"
          className="text-cyan-300 hover:text-cyan-400 underline underline-offset-4 transition"
        >
          Lavi
        </a>
      </div>
    </footer>
  );
};

export default Footer;
