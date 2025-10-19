// src/providers/CyberSecurityProvider.jsx
import React, { useEffect } from 'react';

export function CyberSecurityProvider({ children }) {
  useEffect(() => {
    console.log('Initializing global cybersecurity theme');
    
    // Set global background
    const originalBgColor = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#0a192f';
    document.body.style.margin = '0';
    document.body.style.overflowX = 'hidden';
    
    // Cybersecurity symbols and characters
    const cyberSymbols = ['0', '1', '<', '>', '{', '}', '[', ']', '(', ')', '*', '&', '^', '%', '$', '#', '@', '!', '~', '`', '-', '_', '+', '=', '|', '\\', '/', '?', '.', ',', ';', ':'];
    
    // Create multiple particles
    const particles = [];
    const particleCount = 150; // Reduced count for better performance
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      const randomSymbol = cyberSymbols[Math.floor(Math.random() * cyberSymbols.length)];
      
      particle.style.cssText = `
        position: fixed;
        font-family: 'Courier New', monospace;
        font-size: ${Math.random() * 12 + 8}px;
        color: #00ffff;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        z-index: 9999;
        text-shadow: 0 0 5px #00ffff, 0 0 10px #00ffff;
        opacity: ${Math.random() * 0.7 + 0.3};
        pointer-events: none;
        user-select: none;
      `;
      
      particle.textContent = randomSymbol;
      document.body.appendChild(particle);
      
      particles.push({
        element: particle,
        x: parseFloat(particle.style.left),
        y: parseFloat(particle.style.top),
        // Slower movement speed
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        symbol: randomSymbol,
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
        
        // Occasionally change symbol for dynamic effect (less frequent)
        if (Math.random() < 0.002) {
          particle.element.textContent = cyberSymbols[Math.floor(Math.random() * cyberSymbols.length)];
        }
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    // Cleanup
    return () => {
      console.log('Cleaning up global cybersecurity theme');
      // Reset body styles on cleanup
      document.body.style.backgroundColor = originalBgColor;
      document.body.style.margin = '';
      document.body.style.overflowX = '';
      cancelAnimationFrame(animationId);
      particles.forEach(particle => {
        if (particle.element.parentNode) {
          particle.element.parentNode.removeChild(particle.element);
        }
      });
    };
  }, []);

  return children;
}