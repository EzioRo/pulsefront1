import React, { useEffect, useState } from 'react';
import { useMap } from '../context/MapContext';
import { scrollySteps } from '../data/scrollySteps';

const ScrollytellingOverlay: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isScrollyActive, setIsScrollyActive] = useState(true);
  const { map } = useMap();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      if (!isScrollyActive || !map) return;

      const scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      const stepIndex = Math.floor(scrollProgress * scrollySteps.length);
      const clampedStep = Math.min(Math.max(stepIndex, 0), scrollySteps.length - 1);

      if (clampedStep !== currentStep) {
        setCurrentStep(clampedStep);
        
        const step = scrollySteps[clampedStep];
        
        // Smooth flyTo animation
        map.flyTo({
          center: step.center,
          zoom: step.zoom,
          bearing: step.bearing || 0,
          pitch: step.pitch || 0,
          duration: step.duration || 2500,
          curve: 1.42,
          easing: (t) => t * (2 - t)
        });

        // Auto-disable scrollytelling after 10 seconds of inactivity
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          setIsScrollyActive(false);
        }, 10000);
      }
    };

    if (isScrollyActive) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      // Make body scrollable for scrollytelling
      document.body.style.height = `${scrollySteps.length * 100}vh`;
    } else {
      document.body.style.height = '100vh';
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [map, currentStep, isScrollyActive]);

  const currentStepData = scrollySteps[currentStep];

  return (
    <div className={`absolute inset-0 pointer-events-none z-5 transition-opacity duration-1000 ${
      isScrollyActive ? 'opacity-100' : 'opacity-0'
    }`}>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center max-w-2xl px-8">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            {currentStepData?.title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
            {currentStepData?.description}
          </p>
          
          {currentStep === 0 && (
            <div className="mt-8 text-gray-400 text-sm animate-bounce">
              <p>Scroll to explore</p>
            </div>
          )}
        </div>
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
        <div className="flex space-x-2">
          {scrollySteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentStep ? 'bg-cyan-400 w-8' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ScrollytellingOverlay;