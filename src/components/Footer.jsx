import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`px-6 md:px-20 py-10 transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-r from-purple-900 via-black to-blue-900 text-white"
          : "bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 text-gray-800"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left Text */}
        <p className="text-sm md:text-base font-medium text-center md:text-left">
          © 2025 Rajalaxmi Majhi • All Rights Reserved.
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 text-2xl">

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-all duration-300 hover:scale-125 ${
              darkMode
                ? "text-white hover:text-blue-400"
                : "text-gray-800 hover:text-blue-600"
            }`}
          >
            <FaLinkedin/>
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-all duration-300 hover:scale-125 ${
              darkMode
                ? "text-white hover:text-blue-500"
                : "text-gray-800 hover:text-blue-700"
            }`}
          >
            <FaFacebook />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-all duration-300 hover:scale-125 ${
              darkMode
                ? "text-white hover:text-pink-400"
                : "text-gray-800 hover:text-pink-600"
            }`}
          >
            <FaInstagram />
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;