import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import Image from "./Image";

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <div
      id="header"
      className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 transition-all duration-700"
    >
      {/* Left Content */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          <span
            className={`bg-clip-text text-transparent bg-gradient-to-r ${
              darkMode
                ? "from-blue-400 to-purple-500"
                : "from-pink-500 to-yellow-500"
            }`}
          >
            I'm
          </span>
          <br />
          <span
            className={`bg-clip-text text-transparent bg-gradient-to-r ${
              darkMode
                ? "from-blue-400 to-purple-500"
                : "from-pink-500 to-yellow-500"
            }`}
          >
            FRONTEND
          </span>
          <br />
          <span
            className={`bg-clip-text text-transparent bg-gradient-to-r ${
              darkMode
                ? "from-blue-400 to-purple-500"
                : "from-pink-500 to-yellow-500"
            }`}
          >
            DEVELOPER
          </span>
        </h1>

        <p className={`${darkMode ? "text-gray-300" : "text-gray-700"} text-lg`}>
          I am Rajalaxmi –{" "}
          <span className="font-semibold text-blue-500">
            web developer
          </span>{" "}
          with a passion for creating beautiful and responsive websites.
        </p>

        <div className="flex gap-4 justify-center md:justify-start">
          <a
            href="#projects"
            className={`px-6 py-3 rounded-lg shadow-lg transition duration-300 ${
              darkMode
                ? "bg-blue-500 hover:bg-blue-600 text-white"
                : "bg-purple-500 hover:bg-purple-600 text-white"
            }`}
          >
            Hire Me
          </a>

          <a
            href="/assets/rajalaxmi_Javadeveloper_resume.pdf"
            download="Rajalaxmi"
            className={`px-6 py-3 border rounded-lg shadow-lg transition duration-300 ${
              darkMode
                ? "border-blue-500 hover:bg-blue-500 text-white"
                : "border-purple-500 hover:bg-purple-500 text-black"
            }`}
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Right Image Section */}
      <div
        onClick={() => setDarkMode(!darkMode)}
        className="md:w-1/2 mt-16 md:mt-0 flex flex-col items-center relative cursor-pointer transition duration-700 hover:scale-105"
      >
        {/* Gradient Blob */}
        <div
          className={`absolute w-[420px] h-[420px] 
          rounded-[60%_40%_50%_70%/60%_30%_70%_40%]
          blur-2xl opacity-70 transition-all duration-700 ${
            darkMode
              ? "bg-gradient-to-tr from-purple-500 via-pink-500 to-blue-500"
              : "bg-gradient-to-tr from-yellow-400 via-pink-400 to-purple-400"
          }`}
        ></div>

        {/* Image */}
        <div className="relative z-10 w-80 md:w-96 
                        rounded-[50%_50%_40%_60%/60%_40%_60%_40%] 
                        overflow-hidden shadow-2xl border-4 border-white/20">
          <Image />
        </div>

        {/* Social Icons */}
        <div className="relative z-10 flex gap-6 mt-8">
          <FaLinkedin className="text-3xl hover:scale-125 transition duration-300 hover:text-blue-500" />
          <FaGithub className="text-3xl hover:scale-125 transition duration-300 hover:text-gray-500" />
          <FaInstagram className="text-3xl hover:scale-125 transition duration-300 hover:text-pink-500" />
          <FaFacebook className="text-3xl hover:scale-125 transition duration-300 hover:text-blue-400" />
        </div>
      </div>
    </div>
  );
};

export default Header;