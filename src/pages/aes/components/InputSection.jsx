import React from 'react';

export function InputSection({ mode, handleModeChange, inputText, setInputText, secretKey, setSecretKey, handleRun, handleRunAndComplete, isLoading }) {
  const isEncrypt = mode === 'encrypt';

  return (
    <div className="md:col-span-1 space-y-6">
      {/* Mode Toggle */}
      <div className="flex bg-[#0a192f] border border-cyan-500/30 rounded-lg p-1">
        <button
          onClick={() => handleModeChange('encrypt')}
          className={`w-1/2 p-2 rounded-md transition-colors duration-300 text-sm font-semibold ${isEncrypt ? 'bg-cyan-800 text-white' : 'text-cyan-400 hover:bg-cyan-900/50'}`}
        >
          ENCRYPT
        </button>
        <button
          onClick={() => handleModeChange('decrypt')}
          className={`w-1/2 p-2 rounded-md transition-colors duration-300 text-sm font-semibold ${!isEncrypt ? 'bg-cyan-800 text-white' : 'text-cyan-400 hover:bg-cyan-900/50'}`}
        >
          DECRYPT
        </button>
      </div>

      <div>
        <label className="block text-cyan-400 mb-2">
          {isEncrypt ? 'Plaintext (16 bytes max)' : 'Ciphertext (32 hex chars)'}
        </label>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          maxLength={isEncrypt ? 16 : 32}
          rows="3"
          className="w-full p-2 border border-cyan-500/30 rounded bg-[#0a192f] text-cyan-300 placeholder-cyan-500/50 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
          placeholder={isEncrypt ? 'Enter up to 16 characters...' : 'Enter 32 hex characters...'}
        />
        <div className="text-right text-sm text-cyan-500/70">{inputText.length} / {isEncrypt ? 16 : 32}</div>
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
      
      {/* Action Buttons */}
      <div className="flex gap-2">
         <button
          onClick={handleRun}
          disabled={isLoading}
          className="w-1/2 p-3 bg-cyan-900 hover:bg-cyan-800 text-cyan-400 rounded border border-cyan-500/30 shadow-[0_0_10px_rgba(0,255,255,0.2)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Running...' : 'Run Step-by-Step'}
        </button>
        <button
          onClick={handleRunAndComplete}
          disabled={isLoading}
          className="w-1/2 p-3 bg-green-900 hover:bg-green-800 text-green-300 rounded border border-green-500/30 shadow-[0_0_10px_rgba(0,255,150,0.2)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Running...' : 'Get Final Result'}
        </button>
      </div>
    </div>
  );
}