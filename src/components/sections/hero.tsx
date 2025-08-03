"use client";

import { useState, useEffect } from "react";

const HeroSection = () => {
  const [opacity, setOpacity] = useState(1);
  const [showManifesto, setShowManifesto] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const fadeOutDistance = 600;
      const newOpacity = Math.max(0, 1 - scrollY / fadeOutDistance);
      
      setOpacity(newOpacity);
      
      // Show manifesto after slight scroll
      setShowManifesto(scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative flex items-center justify-center w-full min-h-screen bg-primary-black overflow-hidden">
      {/* Floating Orb with Multi-color Gradients */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity, transform: `scale(${1 + (1 - opacity) * 0.2})` }}
      >
        <div className="relative w-[50vmin] h-[50vmin]">
          <div className="absolute inset-0 animate-orb-glow w-full h-full rounded-full">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 via-purple-500/30 to-red-500/30 blur-3xl" />
            <div className="absolute inset-4 rounded-full bg-gradient-to-tl from-green-500/20 via-orange-500/20 to-yellow-500/20 blur-2xl" />
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-green-500/10 blur-xl" />
          </div>
          
          {/* Inner core with rotating gradients */}
          <div className="absolute inset-[15%] rounded-full">
            <div className="w-full h-full animate-rotate-glow rounded-full">
              <div className="absolute inset-0 rounded-full bg-gradient-conic from-blue-500 via-red-500 via-green-500 via-orange-500 via-yellow-500 via-purple-500 to-blue-500 blur-sm" />
            </div>
          </div>
          
          {/* Mystery particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-[2px] h-[2px] rounded-full bg-white/20 animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 10}s`,
                  animationDuration: `${15 + Math.random() * 10}s`
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Manifesto Text - Only appears once */}
      <div 
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 pointer-events-none`}
        style={{ opacity: showManifesto ? 1 : 0 }}
      >
        <div className="relative z-10 px-4 max-w-4xl mx-auto">
          <div className="text-text-primary/90 font-light leading-relaxed text-center whitespace-pre-line" style={{ fontSize: 'clamp(1.125rem, 2.5vw, 1.5rem)' }}>
to connect their brains and voices 
to my platform 
and run simulations on consensus 
in an attempt 
to save the world 
from otherwise inevitable 
civilizational collapse.
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes orb-glow {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            filter: brightness(1);
          }
          33% {
            transform: scale(1.05) rotate(120deg);
            filter: brightness(1.2);
          }
          66% {
            transform: scale(0.95) rotate(240deg);
            filter: brightness(0.8);
          }
        }
        
        @keyframes rotate-glow {
          0% {
            transform: rotate(0deg) scale(1);
          }
          50% {
            transform: rotate(180deg) scale(1.1);
          }
          100% {
            transform: rotate(360deg) scale(1);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) scale(0.8);
            opacity: 0;
          }
        }
        
        .animate-orb-glow {
          animation: orb-glow 8s ease-in-out infinite;
        }
        
        .animate-rotate-glow {
          animation: rotate-glow 20s linear infinite;
        }
        
        .animate-float {
          animation: float 15s ease-in-out infinite;
        }
        
        .bg-gradient-conic {
          background: conic-gradient(
            from 0deg,
            rgba(59, 130, 246, 0.8) 0%,
            rgba(239, 68, 68, 0.8) 16%,
            rgba(34, 197, 94, 0.8) 32%,
            rgba(249, 115, 22, 0.8) 48%,
            rgba(234, 179, 8, 0.8) 64%,
            rgba(147, 51, 234, 0.8) 80%,
            rgba(59, 130, 246, 0.8) 100%
          );
        }
      `}</style>
    </section>
  );
};

export default HeroSection;