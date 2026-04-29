import React from "react";
import music from "../assets/musicweb.png";
import fruit from "../assets/fruitweb.png";
import ecommerce from "../assets/ecommerce.png";
import game from "../assets/game.png";
import studypoint from "../assets/study-point.png";
import pahadisquad from "../assets/pahadisquad.png";

const Projects = () => {
  const myWork = [
    {
      title: "Music Streaming UI",
      category: "Frontend Design",
      tech: "HTML • CSS",
      image: music,
      link: "https://adarsh254-git.github.io/adarsh/",
    },
    {
      title: "E-Commerce Clone",
      category: "Web Layout",
      tech: "HTML • CSS • JS",
      image: ecommerce,
      link: "https://adarsh254-git.github.io/Project-_2/",
    },
    {
      title: "Fruit E-Store",
      category: "Full-Stack Logic",
      tech: "React • Redux • Tailwind",
      image: fruit,
      link: "https://react-fruit-shop.a2itpro.in/",
    },
    {
      title: "Game Website",
      category: "Frontend Layout",
      tech: "HTML • CSS • JS",
      image: game,
      link: "https://a2itpro.in/e/Adarsh",
    },
    {
      title: "Study Point Library",
      category: "Frontend Design",
      tech: "React • Tailwind CSS",
      image: studypoint,
      link: "https://study-point-library-bhawarna.vercel.app/",
    },
    {
      title: "The Pahadi Squad",
      category: "Travel & Expedition",
      tech: "React • Tailwind CSS • Node.js",
      image: pahadisquad,
      link: "thepahadisquad.netlify.app",
    },
  ];

  return (
    <div className="bg-linear-to-b from-zinc-950 via-zinc-900 to-black min-h-screen">
      <section className="py-24 px-6 border-t border-zinc-800" id="projects">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              Featured{" "}
              <span className="bg-linear-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <div className="h-1.5 w-20 bg-linear-to-r from-orange-400 to-amber-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {myWork.map((project, index) => (
              <a
                key={index}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group block bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 transition-all duration-300 shadow-md hover:shadow-orange-500/20 hover:-translate-y-2"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="p-8">
                  <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-1">
                    {project.category}
                  </p>

                  <h3 className="text-2xl font-bold text-white leading-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="text-zinc-400 text-sm font-medium mb-6">
                    {project.tech}
                  </p>

                  <div className="flex items-center text-orange-400 font-bold text-sm">
                    VIEW LIVE DEMO
                    <span className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300">
                      →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
