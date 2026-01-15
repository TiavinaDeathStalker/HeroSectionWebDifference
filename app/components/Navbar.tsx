"use client";
import React, { useState, useEffect } from 'react';
import { FiMenu, FiArrowUpRight } from 'react-icons/fi';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4">
      <div className={`
        flex items-center justify-between w-full max-w-6xl px-6 py-4 transition-all duration-500
        ${isScrolled 
          ? 'bg-[#1a1a1a]/40 backdrop-blur-xl border border-white/5 rounded-2xl shadow-xl mt-2' 
          : 'bg-transparent border-transparent'
        }
      `}>
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-[#5eead4] rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
            <span className="text-[#121212] font-black text-xl">T</span>
          </div>
          <span className="text-xl font-black tracking-tighter text-white">TARAM</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {['Expertise', 'Portfolio', 'Process', 'Tarifs'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#5eead4] transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 px-6 py-2.5 text-xs font-black uppercase tracking-widest bg-white text-[#121212] rounded-full hover:bg-[#5eead4] transition-all duration-300 group">
            Contact
            <FiArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          
          <button className="md:hidden p-2 text-white">
            <FiMenu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;