import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full border-b border-white/10 bg-[#100d2a]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-2xl shadow-lg shadow-purple-500/30">
            📄
          </div>

          <h1 className="text-2xl font-bold text-white">
            DocChat <span className="text-purple-400">AI</span>
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-10 md:flex">
          <a href="#home" className="text-gray-300 transition hover:text-purple-400">
            Home
          </a>

          <a href="#features" className="text-gray-300 transition hover:text-purple-400">
            Features
          </a>

          <a href="#how-it-works" className="text-gray-300 transition hover:text-purple-400">
            How It Works
          </a>

          <a href="#demo" className="text-gray-300 transition hover:text-purple-400">
            Demo
          </a>
        </div>

        {/* Get Started Button */}
        <Link
            to="/chat"
            className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:scale-105">
            Get Started →
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;