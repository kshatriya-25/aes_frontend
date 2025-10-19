export function SimulationHeader() {
  return (
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center space-x-4">
        {/* Make sure your logo path is correct */}
        <img src="/src/assets/logo.png" alt="Sona College of Technology Logo" className="h-12" />
      </div>
      <div className="flex space-x-2">
        <button className="bg-cyan-700/40 border border-cyan-400 text-white px-4 py-2 rounded-lg transition-all hover:bg-cyan-600/40">
          Encryption Simulation
        </button>
        <button className="bg-gray-700/50 border border-gray-500 text-white px-4 py-2 rounded-lg transition-all hover:bg-gray-600/50">
          Decryption Simulation
        </button>
      </div>
    </div>
  );
}