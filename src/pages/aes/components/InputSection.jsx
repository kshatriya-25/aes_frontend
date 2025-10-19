import React from 'react';

export function InputSection({ plaintext, setPlaintext, secretKey, setSecretKey, handleEncrypt, isLoading }) {
  return (
    <div className="md:col-span-1 space-y-6">
      <div>
        <label className="block text-cyan-400 mb-2">Plaintext (16 bytes max)</label>
        <textarea
          value={plaintext}
          onChange={(e) => setPlaintext(e.target.value)}
          maxLength="16"
          rows="3"
          className="w-full p-2 border border-cyan-500/30 rounded bg-[#0a192f] text-cyan-300 placeholder-cyan-500/50 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
          placeholder="Enter up to 16 characters..."
        />
        <div className="text-right text-sm text-cyan-500/70">{plaintext.length} / 16</div>
      </div>
      <div>
        <label className="block text-cyan-400 mb-2">Secret Key (16 bytes)</label>
        <input
          type="text"
          value={secretKey}
          onChange={(e) => setSecretKey(e.target.value)}
          maxLength="16"
          className="w-full p-2 border border-cyan-500/30 rounded bg-[#0a192f] text-cyan-300 placeholder-cyan-500/50 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
          placeholder="Enter exactly 16 characters..."
        />
        <div className="text-right text-sm text-cyan-500/70">{secretKey.length} / 16</div>
      </div>
      <button
        onClick={handleEncrypt}
        disabled={isLoading}
        className="w-full p-3 bg-cyan-900 hover:bg-cyan-800 text-cyan-400 rounded border border-cyan-500/30 shadow-[0_0_10px_rgba(0,255,255,0.2)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Encrypting...' : 'Run Encryption'}
      </button>
    </div>
  );
}