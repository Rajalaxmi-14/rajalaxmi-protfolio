const Navbar = ({ darkMode }) => {
  const arr = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-700 ${
        darkMode
          ? "bg-black text-white"
          : "bg-white/70 backdrop-blur-lg text-black shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div
          className={`text-2xl font-bold ${
            darkMode
              ? "bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
              : "bg-gradient-to-r from-fuchsia-600 to-pink-600 bg-clip-text text-transparent"
          }`}
        >
          Rajalaxmi
        </div>

        {/* Menu */}
        <ul className="flex gap-8">
          {arr.map((ele, index) => (
            <li key={index} className="relative group cursor-pointer">
              <a className="transition duration-300 group-hover:text-pink-500">
                {ele}
              </a>
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;