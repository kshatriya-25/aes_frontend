import React from 'react';
import { X } from 'lucide-react';

export function AboutModal({ onClose }) {
  return (
    <>

      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
      >

        <div 
          className="relative w-full max-w-2xl max-h-[90vh] bg-[#0a192f] border border-cyan-500/30 rounded-xl p-8 shadow-2xl shadow-cyan-500/10 overflow-y-auto"
        >
         
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 text-cyan-400/70 hover:text-cyan-400 transition-colors"
          >
            <X size={24} />
          </button>

          {/* Modal Content */}
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">About AES (Advanced Encryption Standard)</h2>
          <div className="space-y-4 text-cyan-300/90 leading-relaxed">
            <p>
              The Advanced Encryption Standard (AES) is a symmetric-key block cipher chosen by the U.S. government to protect classified information. It is implemented in software and hardware throughout the world to encrypt sensitive data.
            </p>
            <p>
              AES is a variant of the Rijndael block cipher and operates on a 4×4 column-major order matrix of bytes, termed the 'state'. It is incredibly secure and performs its encryption through multiple rounds of transformations, including:
            </p>
            <ul className="list-disc list-inside space-y-2 pl-4">
              <li><strong className="text-cyan-400">SubBytes:</strong> A non-linear substitution step where each byte is replaced with another according to a lookup table (the S-box).</li>
              <li><strong className="text-cyan-400">ShiftRows:</strong> A transposition step where the last three rows of the state are shifted cyclically a certain number of steps.</li>
              <li><strong className="text-cyan-400">MixColumns:</strong> A mixing operation which operates on the columns of the state, combining the four bytes in each column.</li>
              <li><strong className="text-cyan-400">AddRoundKey:</strong> Each byte of the state is combined with a round key; each round key is derived from the main cipher key.</li>
            </ul>
            <p>
              This simulator allows you to visualize these steps for educational purposes, and the file encryption tool demonstrates its real-world power in securing data.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
