"use client";

import { useEffect, useRef, useState } from 'react';

const manifestoText = `to connect their brains and voices 
to my platform 
and run simulations on consensus 
in an attempt 
to save the world 
from otherwise inevitable 
civilizational collapse.`;

const BrainConnection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [fadeInComplete, setFadeInComplete] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);
    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const sectionTop = sectionRef.current?.offsetTop || 0;
            const fadeStart = sectionTop - window.innerHeight + 200;
            const fadeEnd = sectionTop;
            
            if (scrollY > fadeStart) {
                const fadeProgress = Math.min(1, (scrollY - fadeStart) / (fadeEnd - fadeStart));
                setOpacity(fadeProgress);
            } else {
                setOpacity(0);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        setTimeout(() => setFadeInComplete(true), 1000);
                        observer.unobserve(section);
                    }
                });
            },
            { threshold: 0.1 }
        );

        observer.observe(section);

        return () => {
            if (section) {
                observer.unobserve(section);
            }
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#1a1a1a] text-text-primary flex min-h-screen items-center justify-center py-[120px] px-10"
            style={{ opacity, transition: 'opacity 0.5s ease-in-out' }}
        >
            {/* Mysterious background ambiance */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/5 blur-[100px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
                <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-green-500/5 blur-[80px] rounded-full animate-pulse" style={{ animationDelay: '4s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto flex max-w-[1000px] flex-col items-center justify-center space-y-[120px]">
                {/* Manifesto - appears only here */}
                <div className={`
                    transition-all duration-[2000ms] ease-in-out
                    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                `}>
                    <div className="text-text-primary/90 font-light leading-relaxed text-center whitespace-pre-line pointer-events-auto">
                        <div style={{ fontSize: 'clamp(1.25rem, 3vw, 2.25rem)', letterSpacing: "0.02em" }}>
                            {manifestoText}
                        </div>
                    </div>
                </div>

                {/* Visual divider */}
                <div className={`
                    w-full transition-all duration-[2000ms] ease-in-out
                    ${fadeInComplete ? 'opacity-30' : 'opacity-0'}
                `}>
                    <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>

                {/* Mysterious imagery placeholder */}
                <div className={`
                    max-w-[600px] transition-all duration-[2000ms] ease-in-out delay-1000
                    ${fadeInComplete ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                `}>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-red-500/10 blur-3xl" />
                        <div className="relative aspect-square rounded-lg bg-gradient-to-br from-slate-900/50 to-black/50 border border-white/5" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-to-br from-white/5 to-transparent" />
                    </div>
                </div>
            </div>

            {/* Subtle particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-px h-px bg-white/10 animate-drifts"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 20}s`,
                            animationDuration: `${20 + Math.random() * 10}s`
                        }}
                    />
                ))}
            </div>

            <style jsx>{`
                @keyframes drifts {
                    0%, 100% {
                        transform: translateY(0px) translateX(0px);
                        opacity: 0;
                    }
                    10%, 90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100vh) translateX(50px);
                        opacity: 0;
                    }
                }
                .animate-drifts {
                    animation: drifts var(--duration, 30s) linear infinite;
                }
            `}</style>
        </section>
    );
};

export default BrainConnection;