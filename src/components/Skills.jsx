const Skills = ({ darkMode }) => {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind",
    "Git",
    "MySQL",
    "Java",
    "JSX"
  ];

  return (
    <section
      id="skills"
      className={`min-h-screen px-6 md:px-20 py-20 transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-purple-900 via-black to-blue-900"
          : "bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

        {/* LEFT TITLE */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2
            className={`text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${
              darkMode
                ? "from-blue-400 to-purple-500"
                : "from-pink-500 to-yellow-500"
            }`}
          >
            Tech Stack <br /> Logos
          </h2>
        </div>

        {/* RIGHT GRID */}
        <div className="md:w-1/2 grid grid-cols-2 sm:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`h-24 flex items-center justify-center 
              rounded-2xl backdrop-blur-lg border
              transition-all duration-300 cursor-pointer
              hover:scale-110 hover:-translate-y-2
              ${
                darkMode
                  ? "bg-white/5 text-white border-purple-500/30 hover:bg-purple-600/30 hover:shadow-[0_0_25px_rgba(168,85,247,0.9)]"
                  : "bg-white text-gray-800 border-purple-300 hover:bg-purple-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.8)]"
              }`}
            >
              <span className="font-semibold text-lg tracking-wide">
                {skill}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;