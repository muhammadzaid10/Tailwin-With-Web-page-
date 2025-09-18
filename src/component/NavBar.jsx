import React from "react";

export default function Navbar() {
    return (
       <nav className="bg-blue-900/70 backdrop-blur-md shadow-lg sticky top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-4">
        
        <h1 className="text-white font-extrabold text-3xl md:text-4xl tracking-wide">
          Our <span className="text-yellow-400">Restaurant</span>
        </h1>

        <ul className="hidden md:flex text-white font-medium gap-8 text-lg">
          <li className="relative group cursor-pointer">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </li>
          <li className="relative group cursor-pointer">
            Menu
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </li>
          <li className="relative group cursor-pointer">
            About
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </li>
          <li className="relative group cursor-pointer">
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
          </li>
        </ul>

        <button className="hidden md:block bg-yellow-400 text-blue-900 px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 transition duration-300">
          Book Table
        </button>
      </div>
    </nav>
    );}
