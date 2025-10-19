import React, { useState, useMemo } from 'react';
import { StateMatrix } from './StateMatrix';

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const unpadAndDecode = (hexArray) => {
  const bytes = hexArray.map(hex => parseInt(hex, 16));
  if (bytes.length === 0) return "";

  const paddingValue = bytes[bytes.length - 1];
  
  // A simple check for PKCS#7 padding. If the last byte is a valid padding value
  // and all the preceding padding bytes match, we strip it.
  if (paddingValue > 0 && paddingValue <= 16) {
    const paddingStart = bytes.length - paddingValue;
    const potentialPadding = bytes.slice(paddingStart);
    const isValidPadding = potentialPadding.every(val => val === paddingValue);

    if (isValidPadding) {
      const unpaddedBytes = bytes.slice(0, paddingStart);
      // Use TextDecoder for robust UTF-8 decoding.
      return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(unpaddedBytes));
    }
  }

  // If not valid padding, decode the whole block (for the 16-byte unpadded case)
  return new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(bytes));
};

export function SimulationArea({ simulationSteps, currentStep, handlePrevious, handleNext, handleReset, mode }) {
  const [copied, setCopied] = useState(false);
  const step = simulationSteps[currentStep];
  const isLastStep = currentStep === simulationSteps.length - 1;
  const isEncryptMode = mode === 'encrypt';

  const finalOutput = useMemo(() => {
    if (!isLastStep || !step) return null;
    if (isEncryptMode) {
      return step.after.join('');
    }
    try {
      return unpadAndDecode(step.after);
    } catch {
      return "[Error: Decrypted data is not valid UTF-8]";
    }
  }, [isLastStep, step, isEncryptMode]);

  if (simulationSteps.length === 0) {
    return (
      <div className="md:col-span-2 flex items-center justify-center p-8 border-2 border-dashed border-cyan-500/30 rounded-lg min-h-[300px]">
        <p className="text-cyan-300/70 text-center">Select a mode, enter your data, and click "Run".</p>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(finalOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="md:col-span-2">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-cyan-400">{step.step_name}</h2>
        <span className="px-3 py-1 text-sm bg-cyan-900/70 border border-cyan-500/30 rounded-full">
          Step {currentStep + 1} / {simulationSteps.length}
        </span>
      </div>
      <div className="flex flex-col md:flex-row items-center justify-around gap-4 animate-fade-in-up">
        {step.before && step.before.length > 0 ? (
          <>
            <StateMatrix title="State Before" data={step.before} />
            <div className="text-4xl text-cyan-500 font-mono mx-4 transform md:rotate-0 rotate-90">→</div>
            <StateMatrix title="State After" data={step.after} highlightChanges={step.before} />
          </>
        ) : (
          <StateMatrix title="State After" data={step.after} />
        )}
      </div>
      <p className="mt-6 p-4 bg-[#0a192f]/50 border border-cyan-500/20 rounded-md text-cyan-300/90 text-sm leading-relaxed">
        <strong>Explanation:</strong> {step.explanation}
      </p>
      {isLastStep && (
        <div className="mt-6 p-4 bg-gray-900/70 border border-cyan-700/50 rounded-lg animate-fade-in-up">
          <h3 className="text-lg font-semibold text-green-400 mb-2">
            ✅ {isEncryptMode ? 'Encryption Complete: Final Ciphertext' : 'Decryption Complete: Original Plaintext'}
          </h3>
          <div className="relative flex items-center p-3 bg-black rounded-md font-mono text-green-300 break-all">
            <span className="flex-grow">{finalOutput}</span>
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 p-2 bg-gray-700 hover:bg-gray-600 rounded-md text-gray-300 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? 'Copied!' : <CopyIcon />}
            </button>
          </div>
        </div>
      )}
      <div className="flex justify-between items-center mt-6">
        <button onClick={handlePrevious} disabled={currentStep === 0} className="px-4 py-2 bg-cyan-900 hover:bg-cyan-800 text-cyan-400 rounded border border-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed">
          Previous
        </button>
        <button onClick={handleReset} className="px-4 py-2 bg-red-900 hover:bg-red-800 text-red-300 rounded border border-red-500/30">
          Reset
        </button>
        <button onClick={handleNext} disabled={isLastStep} className="px-4 py-2 bg-cyan-900 hover:bg-cyan-800 text-cyan-400 rounded border border-cyan-500/30 disabled:opacity-50 disabled:cursor-not-allowed">
          Next
        </button>
      </div>
    </div>
  );
}