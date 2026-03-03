import Image from "./Image";

const About = ({ darkMode }) => {
  return (
    <section
      id="about"
      className="py-20 px-6 md:px-20 transition-all duration-700"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

        {/* Left Image Section */}
        <div className="md:w-1/2 flex justify-center relative">
          
          {/* Glow Background */}
          <div
            className={`absolute w-80 h-80 md:w-96 md:h-96 blur-2xl rounded-full opacity-60 transition-all duration-700 ${
              darkMode
                ? "bg-gradient-to-tr from-purple-500 via-pink-500 to-blue-500"
                : "bg-gradient-to-tr from-yellow-400 via-pink-400 to-purple-400"
            }`}
          ></div>

          {/* Image */}
          <div className="relative z-10 w-72 md:w-80 rounded-full overflow-hidden shadow-2xl border-4 border-white/20">
            <Image />
          </div>
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-6 text-center md:text-left">

          <h2
            className={`text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${
              darkMode
                ? "from-blue-400 to-purple-500"
                : "from-pink-500 to-yellow-500"
            }`}
          >
            About Me
          </h2>

          <h3 className="text-2xl font-semibold">
            Frontend Developer!
          </h3>

          <p
            className={`text-lg leading-relaxed ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            I am a passionate developer focused on creating modern, responsive,
            and user-friendly websites. I love transforming ideas into beautiful
            digital experiences using clean code and creative design.
            My goal is to build impactful web solutions that are both functional
            and visually appealing.
          </p>

          <a
            href="#"
            className={`inline-block px-6 py-3 rounded-lg shadow-lg transition duration-300 ${
              darkMode
                ? "bg-blue-500 hover:bg-blue-600 text-white"
                : "bg-purple-500 hover:bg-purple-600 text-white"
            }`}
          >
            More About Me
          </a>
        </div>

      </div>
    </section>
  );
};

export default About;