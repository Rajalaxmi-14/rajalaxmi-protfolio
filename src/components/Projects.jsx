const Projects = ({ darkMode }) => {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "Craft-Verse is a full stack web application that allows artisans to showcase handmade products, while users can browse and purchase them."
    },
    {
      title: "Landing Page",
      description:
        "A clean, responsive landing page using Bootstrap and custom CSS – optimized for all devices."
    },
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio to showcase my projects, skills, and resume with modern UI."
    }
  ];

  return (
    <section
      id="projects"
      className={`min-h-screen px-6 md:px-20 py-20 transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-purple-900 via-black to-blue-900"
          : "bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200"
      }`}
    >
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADING */}
        <div className="text-center mb-16">
          <h2
            className={`text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${
              darkMode
                ? "from-blue-400 to-purple-500"
                : "from-pink-500 to-yellow-500"
            }`}
          >
            My Projects
          </h2>
        </div>

        {/* PROJECT CARDS */}
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl shadow-xl backdrop-blur-lg
              transition-all duration-300 hover:scale-105 cursor-pointer ${
                darkMode
                  ? "bg-white/5 border border-purple-500/30 text-white hover:bg-purple-500/20"
                  : "bg-white text-gray-800 hover:bg-purple-200"
              }`}
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="mb-6 text-sm leading-relaxed">
                {project.description}
              </p>

              <button
                className={`px-5 py-2 rounded-lg font-semibold transition duration-300 ${
                  darkMode
                    ? "bg-purple-500 hover:bg-purple-600 text-white"
                    : "bg-purple-500 hover:bg-purple-600 text-white"
                }`}
              >
                View Project
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;