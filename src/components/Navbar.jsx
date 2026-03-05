import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0 flex items-center">
            <a
              href="/"
              className="text-2xl font-bold tracking-tighter text-white"
            >
              AD
              <span className="bg-linear-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                ARSH
              </span>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-zinc-400 hover:text-orange-400 font-medium transition duration-200"
            >
              Home
            </a>
            <a
              href="#skills"
              className="text-zinc-400 hover:text-orange-400 font-medium transition duration-200"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="text-zinc-400 hover:text-orange-400 font-medium transition duration-200"
            >
              Projects
            </a>
            <a
              href="#about"
              className="text-zinc-400 hover:text-orange-400 font-medium transition duration-200"
            >
              About
            </a>

            <a
              href="#contact"
              className="bg-linear-to-r from-orange-500 to-amber-500 text-white px-5 py-2 rounded-full font-medium hover:opacity-90 transition duration-300 shadow-lg shadow-orange-500/20"
            >
              Contact Me
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-zinc-400 hover:text-orange-400 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`${
          isOpen ? "block" : "hidden"
        } md:hidden bg-zinc-950 border-t border-zinc-800`}
      >
        <div className="px-4 pt-2 pb-6 space-y-2 shadow-lg">
          <a
            href="#home"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-zinc-400 hover:text-orange-400 font-medium border-b border-zinc-800"
          >
            Home
          </a>
          <a
            href="#skills"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-zinc-400 hover:text-orange-400 font-medium border-b border-zinc-800"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-zinc-400 hover:text-orange-400 font-medium border-b border-zinc-800"
          >
            Projects
          </a>
          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="block py-3 text-zinc-400 hover:text-orange-400 font-medium border-b border-zinc-800"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="block py-4 text-orange-400 font-bold"
          >
            Contact Me
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
