import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-4 border-t border-gray-800">
      <div className="text-center text-sm">
        © {new Date().getFullYear()} Adarsh. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
