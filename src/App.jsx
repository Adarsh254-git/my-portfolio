import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SkillsSection from "./components/SkillSection";
import Projects from "./components/Projects";

import AboutSection from "./components/AboutSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <SkillsSection />
      <Projects />
      <AboutSection />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
