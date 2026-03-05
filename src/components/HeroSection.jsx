import React from "react";
import myImage from "../assets/pic.jpg";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="bg-linear-to-b from-zinc-950 via-zinc-900 to-black py-16 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Hi, I'm{" "}
              <span className="bg-linear-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                Adarsh
              </span>
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-lg mx-auto md:mx-0">
              A passionate developer dedicated to building sleek,
              high-performance web applications. I turn complex problems into
              simple, beautiful digital solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <a
                href="#projects"
                className="px-8 py-3 bg-linear-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg hover:opacity-90 transition shadow-lg shadow-orange-500/20"
              >
                View My Work
              </a>

              {/* <a
                href="#resume"
                className="px-8 py-3 border border-zinc-700 text-zinc-300 font-semibold rounded-lg hover:border-orange-400 hover:text-orange-400 transition"
              >
                Download CV
              </a> */}
            </div>
          </div>

          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute -inset-6 bg-orange-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>

              <div className="relative z-10 w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
                <img
                  src={myImage}
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full border-4 border-zinc-800 shadow-[0_20px_50px_rgba(249,115,22,0.3)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
