import React from "react";
import myImage from "../assets/pic.jpg";

const AboutSection = () => {
  return (
    <section
      className="bg-linear-to-b from-zinc-950 via-zinc-900 to-black py-24 px-6 border-t border-zinc-800"
      id="about"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative group w-64 sm:w-72 md:w-80 lg:w-96">
              <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full"></div>

              <div className="relative aspect-square w-full">
                <img
                  src={myImage}
                  alt="About Me"
                  className="w-full h-full object-cover rounded-full border-4 border-zinc-800 shadow-[0_20px_50px_rgba(249,115,22,0.3)]"
                />
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              About{" "}
              <span className="bg-linear-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                Me
              </span>
            </h2>

            <div className="h-1.5 w-16 bg-linear-to-r from-orange-400 to-amber-500 rounded-full mx-auto md:mx-0"></div>

            <div className="space-y-5 text-zinc-400 text-lg leading-relaxed text-justify md:text-left">
              <p>
                My journey into web development began with a fascination for how
                simple code transforms into visual experiences. I started by
                mastering the fundamentals of
                <span className="text-orange-400 font-semibold">
                  {" "}
                  HTML5 & CSS3
                </span>
                , building high-fidelity clones and sleek music streaming
                interfaces.
              </p>

              <p>
                As I grew, I transitioned into JavaScript, eventually
                specializing in
                <span className="text-orange-400 font-semibold"> React</span>.
                Whether it’s managing complex states or building dynamic UIs
                with
                <span className="text-orange-400 font-semibold">
                  {" "}
                  Tailwind & Bootstrap
                </span>
                , I focus on clean, maintainable code.
              </p>

              <p>
                I am also proficient in backend technologies like
                <span className="text-orange-400 font-semibold">
                  {" "}
                  Node.js, Express, and MongoDB
                </span>
                , alongside relational databases like
                <span className="text-orange-400 font-semibold"> MySQL</span>. I
                thrive on turning complex problems into scalable digital
                solutions.
              </p>
            </div>

            <div className="pt-6">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-linear-to-r from-orange-500 to-amber-500 text-white font-bold rounded-xl hover:opacity-90 transition shadow-lg shadow-orange-500/20"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
