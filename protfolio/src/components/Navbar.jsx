import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-pink-500 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold" style={{ color: "#b3003c" }}>
          Akshay Matre
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg font-semibold">
          <li><a href="#hero" className="hover:text-red-700">Home</a></li>
          <li><a href="#about" className="hover:text-red-700">About</a></li>
          <li><a href="#skills" className="hover:text-red-700">Skills</a></li>
          <li><a href="#projects" className="hover:text-red-700">Projects</a></li>
          <li><a href="#contact" className="hover:text-red-700">Contact</a></li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-pink-400 text-white flex flex-col gap-6 py-6 text-center text-lg font-medium">
          <li><a onClick={() => setOpen(false)} href="#hero">Home</a></li>
          <li><a onClick={() => setOpen(false)} href="#about">About</a></li>
          <li><a onClick={() => setOpen(false)} href="#skills">Skills</a></li>
          <li><a onClick={() => setOpen(false)} href="#projects">Projects</a></li>
          <li><a onClick={() => setOpen(false)} href="#contact">Contact</a></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
