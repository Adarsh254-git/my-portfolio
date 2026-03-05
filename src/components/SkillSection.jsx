import React from "react";

const SkillSection = () => {
  const skillLogos = [
    {
      name: "HTML5",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    },
    {
      name: "CSS3",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    },
    {
      name: "JavaScript",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    },
    {
      name: "React",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Tailwind CSS",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "Bootstrap",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    },
    {
      name: "Node.js",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "Express",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original-wordmark.svg",
    },
    {
      name: "MongoDB",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    },
    {
      name: "MySQL",
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    },
  ];

  return (
    <section
      className="bg-linear-to-b from-zinc-950 via-zinc-900 to-black py-20"
      id="skills"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold bg-linear-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
            My Tech Stack
          </h2>

          <p className="text-zinc-400 text-lg max-w-xl mx-auto">
            Technologies I use to build scalable, high-performance and modern
            web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {skillLogos.map((skill, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-6 md:p-8 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center gap-4 group cursor-pointer shadow-md hover:shadow-orange-500/20 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
                <img
                  src={skill.src}
                  alt={`${skill.name} logo`}
                  className="w-full h-full object-contain group-hover:scale-110 transition duration-300"
                />
              </div>

              <p className="text-sm md:text-base font-semibold text-zinc-300 group-hover:text-orange-400 transition">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillSection;
