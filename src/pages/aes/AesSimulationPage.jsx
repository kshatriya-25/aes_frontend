import React, { useEffect } from 'react';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { SimulationHeader } from './components/SimulationHeader';
import { InputSection } from './components/InputSection';
import { SimulationArea } from './components/SimulationArea';

export function AesSimulationPage() {
  const [plaintext, setPlaintext] = useState('Hello SonaText!');
  const [secretKey, setSecretKey] = useState('ThisIsASecretKey');
  const [simulationSteps, setSimulationSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  // Particle animation effect
  useEffect(() => {
    console.log('Initializing particle system');
    
    // Create multiple particles
    const particles = [];
    const particleCount = 150; // Increased particle count
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: #00ffff;
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        z-index: 10;
        box-shadow: 0 0 5px #00ffff, 0 0 10px #00ffff;
        opacity: ${Math.random() * 0.7 + 0.3};
      `;
      document.body.appendChild(particle);
      
      particles.push({
        element: particle,
        x: parseFloat(particle.style.left),
        y: parseFloat(particle.style.top),
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        size: parseFloat(particle.style.width),
      });
    }
    
    // Animation loop
    let animationId;
    const animate = () => {
      particles.forEach(particle => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Boundary checks with wrapping
        if (particle.x > 100) particle.x = 0;
        if (particle.x < 0) particle.x = 100;
        if (particle.y > 100) particle.y = 0;
        if (particle.y < 0) particle.y = 100;
        
        // Apply new position
        particle.element.style.left = `${particle.x}%`;
        particle.element.style.top = `${particle.y}%`;
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    // Cleanup
    return () => {
      console.log('Cleaning up particle system');
      cancelAnimationFrame(animationId);
      particles.forEach(particle => {
        if (particle.element.parentNode) {
          particle.element.parentNode.removeChild(particle.element);
        }
      });
    };
  }, []);

  const aesMutation = useMutation({
    mutationFn: () => {
      return new Promise((resolve) =>
        setTimeout(() => {
          const steps = [{
            step_name: 'Round 1: SubBytes',
            before: ['54', '68', '69', '73', '41', '54', '33', 'A0', '41', '41', '13', 'A0', '53', '65', 'AC', '72'],
            after: ['C6', 'F1', 'E4', 'F9', '41', 'B1', 'B1', '94', '98', '41', 'B7', '2A', '2A', '98', 'B2', 'D8'],
          }];
          resolve({ data: { steps } });
        }, 1000)
      );
    },
    onSuccess: (data) => {
      setSimulationSteps(data.data.steps);
      setCurrentStep(0);
    },
    onError: (error) => {
      console.error('AES Simulation Error:', error);
      alert('Failed to run simulation. Check console for details.');
    },
  });

  const handleNext = () => {
    if (currentStep < simulationSteps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleReset = () => {
    setSimulationSteps([]);
    setCurrentStep(0);
    setPlaintext('Hello SonaText!');
    setSecretKey('ThisIsASecretKey');
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-white font-mono bg-black">
      <div className="fixed top-0 left-0 w-full h-full z-0 bg-[#0a192f] overflow-hidden"></div>
      <div className="relative z-20 max-w-7xl mx-auto p-8 border border-cyan-500/30 rounded-xl shadow-[0_0_30px_rgba(0,255,255,0.2)] backdrop-blur-md bg-black/40">
        <SimulationHeader />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <InputSection
            plaintext={plaintext}
            setPlaintext={setPlaintext}
            secretKey={secretKey}
            setSecretKey={setSecretKey}
            handleEncrypt={() => aesMutation.mutate()}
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
  );
}