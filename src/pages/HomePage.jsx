import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';
import padlockIcon from '@/assets/padlock.svg';
import { AboutModal } from '@/pages/aes/components/AboutModal.jsx';

export function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen text-white font-mono overflow-hidden bg-black/70">
      {/* Logo in top-left */}
      <div className="absolute top-8 left-4 md:top-10 md:left-6">
        <img src={logo} alt="Sona College of Technology Logo" className="w-24 md:w-32" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center p-4 animate-fade-in-up">
        {/* Main Title and Subtitle */}
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-cyan-400 tracking-wider animate-neon">
            AES SimuTech
          </h1>
          <p className="mt-2 text-sm sm:text-lg text-cyan-200/80">
            Interactive AES Algorithm Simulation & File Encryption
          </p>
          <span className="mt-4 inline-block bg-cyan-900/70 text-cyan-300 px-3 py-1 rounded-md text-xs border border-cyan-500/30">
            SonaCT Edition
          </span>
        </div>

        {/* Central Padlock Graphic */}
        <div className="my-8 sm:my-12">
          <img
            src={padlockIcon}
            alt="Cyber Security Lock"
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 drop-shadow-[0_0_15px_rgba(0,255,255,0.4)]"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <Link
            to="/aes-simulation"
            className="px-6 sm:px-8 py-2 sm:py-3 bg-black/40 border border-cyan-500 rounded-lg text-cyan-300 font-semibold transition-all duration-300 hover:bg-cyan-800 hover:text-white hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transform hover:scale-105"
          >
            Step-by-Step Simulation
          </Link>
          <Link
            to="/file-crypto"
            className="px-6 sm:px-8 py-2 sm:py-3 bg-black/40 border border-cyan-500 rounded-lg text-cyan-300 font-semibold transition-all duration-300 hover:bg-cyan-800 hover:text-white hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transform hover:scale-105"
          >
            File Encryption/Decryption
          </Link>
        </div>

        {/* About Link */}
        <div className="mt-8 sm:mt-12">
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-cyan-400/70 hover:text-cyan-400 hover:underline transition-colors"
          >
            About AES
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && <AboutModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
}
