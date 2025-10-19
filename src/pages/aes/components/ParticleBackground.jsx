import React, { useEffect } from 'react';

export function ParticleBackground() {
  // Simple single particle for testing
  const particle = {
    id: 1,
    posX: 50,
    posY: 50,
    size: 20,
    opacity: 1,
    duration: 3,
    delay: 0,
  };

  // Log to verify component is rendering
  useEffect(() => {
    console.log('ParticleBackground component mounted');
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 bg-[#0a192f] overflow-hidden">
      <style>{`
        @keyframes float {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 100px); }
        }
        
        .particle {
          position: absolute;
          background: #00ffff;
          border-radius: 50%;
          animation: float 3s infinite linear;
        }
      `}</style>
      <div
        className="particle"
        style={{
          left: `${particle.posX}%`,
          top: `${particle.posY}%`,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          opacity: particle.opacity,
        }}
      />
    </div>
  );
}