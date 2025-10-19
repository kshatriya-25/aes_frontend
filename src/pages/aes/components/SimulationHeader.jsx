import React from 'react';

export function SimulationHeader() {
  return (
    <div className="text-center mb-6">
      <h1 className="text-3xl md:text-4xl font-bold text-cyan-400 animate-neon">
        AES Encryption Simulator
      </h1>
      <p className="text-cyan-300/80 mt-2 max-w-2xl mx-auto">
        An interactive, step-by-step visualization of the Advanced Encryption Standard (AES-128) algorithm.
      </p>
    </div>
  );
}