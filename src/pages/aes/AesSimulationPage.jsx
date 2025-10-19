import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { SimulationHeader } from './components/SimulationHeader';
import { InputSection } from './components/InputSection';
import { SimulationArea } from './components/SimulationArea';
import { runAesSimulation, runAesDecryption } from '@/api/aesService';

export function AesSimulationPage() {
  const [mode, setMode] = useState('encrypt'); // 'encrypt' or 'decrypt'
  const [inputText, setInputText] = useState('This is a test!!');
  const [secretKey, setSecretKey] = useState('Thats my Kung Fu');
  const [simulationSteps, setSimulationSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [error, setError] = useState(null);

  // Reusable mutation configuration
  const commonMutationOptions = (onComplete) => ({
    onSuccess: (data) => {
      setSimulationSteps(data.steps);
      setError(null);
      if (onComplete) onComplete(data);
    },
    onError: (err) => {
      const errorMessage = err.response?.data?.detail || 'Operation failed.';
      setError(errorMessage);
      setSimulationSteps([]);
    },
  });

  const aesEncryptionMutation = useMutation({
    mutationFn: runAesSimulation,
    ...commonMutationOptions((data) => setCurrentStep(0)),
  });

  const aesDecryptionMutation = useMutation({
    mutationFn: runAesDecryption,
    ...commonMutationOptions((data) => setCurrentStep(0)),
  });

  const runMutation = (mutation, params, onComplete) => {
    mutation.mutate(params, {
      onSuccess: (data) => {
        setSimulationSteps(data.steps);
        setError(null);
        onComplete(data);
      },
      onError: (err) => {
        const errorMessage = err.response?.data?.detail || 'Operation failed.';
        setError(errorMessage);
        setSimulationSteps([]);
      },
    });
  };

  const validateAndRun = (onComplete) => {
    setError(null);

    if (secretKey.length !== 16) {
      setError('Secret Key must be exactly 16 characters.');
      return;
    }

    if (mode === 'encrypt') {
      runMutation(aesEncryptionMutation, { plaintext: inputText, key: secretKey }, onComplete);
    } else {
      if (!/^[0-9a-fA-F]{32}$/.test(inputText)) {
        setError('Ciphertext must be a 32-character hexadecimal string.');
        return;
      }
      runMutation(aesDecryptionMutation, { ciphertext_hex: inputText, key: secretKey }, onComplete);
    }
  };

  const handleRun = () => {
    validateAndRun((data) => setCurrentStep(0)); // Start from step 0
  };

  const handleRunAndComplete = () => {
    validateAndRun((data) => setCurrentStep(data.steps.length - 1)); // Jump to final step
  };

  const handleNext = () => {
    if (currentStep < simulationSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setSimulationSteps([]);
    setCurrentStep(0);
    setError(null);
    setInputText(mode === 'encrypt' ? 'This is a test!!' : '');
    setSecretKey('Thats my Kung Fu');
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    handleReset();
  };

  const isLoading = aesEncryptionMutation.isLoading || aesDecryptionMutation.isLoading;

  return (
    <div className="relative min-h-screen text-white font-mono bg-transparent">
      <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-8">
        <div className="border border-cyan-500/30 rounded-xl shadow-[0_0_30px_rgba(0,255,255,0.2)] backdrop-blur-md bg-black/40 p-6">
          <SimulationHeader />
          {error && (
            <div className="my-4 p-3 bg-red-900/50 border border-red-500 text-red-300 rounded-md text-center">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-4">
            <InputSection
              mode={mode}
              handleModeChange={handleModeChange}
              inputText={inputText}
              setInputText={setInputText}
              secretKey={secretKey}
              setSecretKey={setSecretKey}
              handleRun={handleRun}
              handleRunAndComplete={handleRunAndComplete}
              isLoading={isLoading}
            />
            <SimulationArea
              simulationSteps={simulationSteps}
              currentStep={currentStep}
              handlePrevious={handlePrevious}
              handleNext={handleNext}
              handleReset={handleReset}
              mode={mode}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
