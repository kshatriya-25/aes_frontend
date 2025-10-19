export function InputSection({ plaintext, setPlaintext, secretKey, setSecretKey, handleEncrypt, isLoading }) {
  return (
    <div className="bg-gray-900/60 border border-gray-700 p-6 rounded-lg col-span-1 animate-fade-in-up shadow-lg shadow-cyan-500/10">
      <h2 className="text-xl font-semibold mb-4 text-cyan-300 animate-neon">Input Section</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="plaintext" className="block mb-2 text-gray-300">Enter Plaintext</label>
          <input
            id="plaintext"
            type="text"
            value={plaintext}
            onChange={(e) => setPlaintext(e.target.value)}
            className="w-full bg-gray-800/60 border border-cyan-500/40 p-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <div>
          <label htmlFor="key" className="block mb-2 text-gray-300">Enter 16/24/32 Byte Key</label>
          <input
            id="key"
            type="text"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            className="w-full bg-gray-800/60 border border-cyan-500/40 p-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
        </div>
        <button
          onClick={handleEncrypt}
          disabled={isLoading}
          className="w-full bg-cyan-500/80 hover:bg-cyan-600/80 backdrop-blur-sm border border-cyan-400 text-white font-bold py-2 px-4 rounded transition-all"
        >
          {isLoading ? 'Encrypting...' : 'Start Encryption'}
        </button>
      </div>
    </div>
  );
}