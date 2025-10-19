const MatrixDisplay = ({ title, data }) => (
  <div className="text-center">
    <h3 className="mb-2 text-gray-300">{title}</h3>
    <div className="grid grid-cols-4 gap-2 bg-gray-800/60 p-4 rounded-lg font-mono text-lg border border-cyan-500/30">
      {data.map((byte, index) => <span key={index}>{byte}</span>)}
    </div>
  </div>
);

export function SimulationArea({ simulationSteps, currentStep, handlePrevious, handleNext, handleReset }) {
  const currentStepData = simulationSteps[currentStep];

  return (
    <div className="bg-gray-900/60 border border-gray-700 p-6 rounded-lg col-span-2 animate-fade-in-up shadow-lg shadow-cyan-500/10" style={{ animationDelay: '0.2s' }}>
      <h2 className="text-xl font-semibold mb-4 text-cyan-300 animate-neon">Simulation Area</h2>
      {simulationSteps.length > 0 && currentStepData ? (
        <div>
          <div className="grid grid-cols-2 gap-4 items-center">
            <MatrixDisplay title={`Before Step: ${currentStepData.step_name}`} data={currentStepData.before} />
            <div className="text-center text-5xl text-cyan-400 animate-pulse">→</div>
            <MatrixDisplay title={`After Step: ${currentStepData.step_name}`} data={currentStepData.after} />
          </div>
          <div className="mt-6 bg-gray-800/60 p-4 rounded-lg border-l-4 border-cyan-400">
            <h3 className="font-semibold text-cyan-300">Current Step Explanation</h3>
            <p className="text-gray-300">SubBytes: Each byte in the state matrix is replaced with the corresponding value from the AES S-box, a non-linear substitution table.</p>
          </div>
          <div className="flex justify-end space-x-4 mt-6">
            <button onClick={handlePrevious} disabled={currentStep === 0} className="bg-gray-600/50 border border-gray-500 px-4 py-2 rounded text-white disabled:opacity-50 transition-all">Previous</button>
            <button onClick={handleNext} disabled={currentStep >= simulationSteps.length - 1} className="bg-gray-600/50 border border-gray-500 px-4 py-2 rounded text-white disabled:opacity-50 transition-all">Next Step</button>
            <button onClick={handleReset} className="bg-red-500/70 border border-red-400 px-4 py-2 rounded text-white transition-all">Reset Simulation</button>
            <button className="bg-gray-600/50 border border-gray-500 px-4 py-2 rounded text-white transition-all">Go to End</button>
          </div>
        </div>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <p>Click "Start Encryption" to begin the simulation.</p>
        </div>
      )}
    </div>
  );
}