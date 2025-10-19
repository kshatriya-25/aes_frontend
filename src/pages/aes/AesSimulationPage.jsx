import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { SimulationHeader } from './components/SimulationHeader';
import { InputSection } from './components/InputSection';
import { SimulationArea } from './components/SimulationArea';
import { runAesSimulation } from '@/api/aesService'; // Import the new service

export function AesSimulationPage() {
  const [plaintext, setPlaintext] = useState('This is a test!!'); // 16 chars
  const [secretKey, setSecretKey] = useState('Thats my Kung Fu'); // 16 chars
  const [simulationSteps, setSimulationSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState(null);

  const aesMutation = useMutation({
    mutationFn: runAesSimulation, // Use the actual API call
    onSuccess: (data) => {
      setSimulationSteps(data.steps);
      setCurrentStep(0);
      setError(null);
    },
    onError: (error) => {
      console.error('AES Simulation Error:', error);
      const errorMessage = error.response?.data?.detail || 'Failed to run simulation. Check console for details.';
      setError(errorMessage);
      setSimulationSteps([]);
    },
  });

  const handleEncrypt = () => {
    if (plaintext.length === 0 || secretKey.length === 0) {
      setError("Plaintext and Secret Key cannot be empty.");
      return;
    }
    if (secretKey.length !== 16) {
      setError("For this simulation, the Secret Key must be exactly 16 characters.");
      return;
    }
    setError(null);
    aesMutation.mutate({ plaintext, key: secretKey });
  };

  const handleNext = () => {
    if (currentStep < simulationSteps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleReset = () => {
    setSimulationSteps([]);
    setCurrentStep(0);
    setError(null);
    setPlaintext('This is a test!!');
    setSecretKey('Thats my Kung Fu');
  };

  return (
    <div className="relative min-h-screen text-white font-mono bg-transparent">
      <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-8">
        <div className="border border-cyan-500/30 rounded-xl shadow-[0_0_30px_rgba(0,255,255,0.2)] backdrop-blur-md bg-black/40 p-6">
          <SimulationHeader />
          {error && <div className="my-4 p-3 bg-red-900/50 border border-red-500 text-red-300 rounded-md text-center">{error}</div>}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            <InputSection
              plaintext={plaintext}
              setPlaintext={setPlaintext}
              secretKey={secretKey}
              setSecretKey={setSecretKey}
              handleEncrypt={handleEncrypt}
              isLoading={aesMutation.isLoading}
            />
            <SimulationArea
              simulationSteps={simulationSteps}
              currentStep={currentStep}
              handlePrevious={handlePrevious}
              handleNext={handleNext}
              handleReset={handleReset}
            />
          </div>
        </div>
      </div>
    </div>
  );
}