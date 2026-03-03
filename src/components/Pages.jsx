import { useState } from "react"
import About from "./About"
import Footer from "./Footer"
import Header from "./Header"
import Navbar from "./Navbar"
import Projects from "./Projects"
import Skills from "./Skills"

const Pages = () => {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${
        darkMode ? "dark bg-black text-white" : "bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 text-black"
      }`}
    >
      <Navbar darkMode={darkMode} />
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <About />
      <Skills darkMode={darkMode}  />
      <Projects darkMode={darkMode}/>
      <Footer />
    </div>
  );
};

export default Pages;