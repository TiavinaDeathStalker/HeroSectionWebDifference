"use client";

import React from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import { FiArrowDownRight } from 'react-icons/fi';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-20 px-4 overflow-hidden bg-[#121212]">
      {/* Top Floating Pill */}
      <div className="relative z-20 mb-12 animate-fade-in">
        <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-[0_0_30px_rgba(94,234,212,0.4)] border border-white/20">
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Magnifying glass with 'not equal' sign inside */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="45" cy="45" r="30" stroke="black" strokeWidth="8" fill="#5eead4" />
              <line x1="68" y1="68" x2="90" y2="90" stroke="black" strokeWidth="10" strokeLinecap="round" />
              <line x1="35" y1="45" x2="55" y2="45" stroke="black" strokeWidth="6" strokeLinecap="round" />
              <line x1="35" y1="55" x2="55" y2="35" stroke="black" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-black font-extrabold text-sm md:text-base tracking-wide uppercase">
            Créer un site web <span className="underline decoration-2 underline-offset-4">vraiment</span> unique
          </span>
        </div>
      </div>

      {/* Main Headline */}
      <div className="max-w-6xl text-center space-y-8 z-10">
        <h1 className="text-4xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.1] text-white">
          Votre <span className="text-[#5eead4]">site</span> doit <span className="text-[#5eead4]">donner envie</span> de <br className="hidden md:block" />
          <span className="text-[#5eead4]">rester</span>, pas de <span className="relative inline-block">
            <span className="text-[#5eead4] line-through decoration-white/60 decoration-4">revenir</span>
          </span> en <br className="hidden md:block" />
          <span className="text-[#5eead4]">arrière.</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-base md:text-lg text-gray-400 font-medium leading-relaxed px-4">
          Design moderne, SEO solide, Suivi complet :<br className="sm:hidden" /> on construit un site qui retient vos visiteurs et vous apporte des résultats.
        </p>
      </div>

      {/* CTAs and Handwritten Annotation */}
      <div className="mt-12 md:mt-20 flex flex-col sm:flex-row items-center gap-6 relative">
        {/* Handwritten Pointer - Positioned relative to the first button */}
        <div className="absolute -left-20 -bottom-16 hidden md:flex flex-col items-center">
          <div className="relative w-12 h-12 -rotate-[20deg] mb-2">
             <svg viewBox="0 0 50 50" className="w-full h-full fill-none stroke-white stroke-[2px]">
                <path d="M40 10 Q 10 10 10 40" />
                <path d="M5 35 L 10 40 L 15 35" />
             </svg>
          </div>
          <span className="font-handwritten text-white text-2xl -rotate-[10deg] whitespace-nowrap">
            Un p'tit click ?
          </span>
        </div>

        {/* Primary Button */}
        <button className="w-full sm:w-auto px-8 py-4 bg-[#5eead4] text-[#121212] font-bold rounded-xl hover:bg-[#4dd9c3] transition-all duration-300 flex items-center justify-center gap-3 group shadow-lg">
          <FaCalendarAlt className="w-5 h-5" />
          <span className="text-lg">Prendre RDV</span>
        </button>

        {/* Secondary Button */}
        <button className="w-full sm:w-auto px-8 py-4 bg-[#1a1a1a] border border-[#5eead4]/30 text-white font-bold rounded-xl hover:bg-[#252525] hover:border-[#5eead4]/60 transition-all duration-300 flex items-center justify-center gap-3 group">
          <span className="text-lg text-gray-300 group-hover:text-white transition-colors">Découvrir nos projets</span>
          <FiArrowDownRight className="w-5 h-5 text-[#5eead4]" />
        </button>
      </div>

      {/* Background Subtle Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-[#5eead4]/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;