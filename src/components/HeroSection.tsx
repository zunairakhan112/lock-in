import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ThreeBackground } from './ThreeBackground';
import { AnimatedText } from './AnimatedText';
import { LockInLogo } from './LockInLogo';

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    // Animate stat items with slight delay to ensure DOM is ready
    const timer = setTimeout(() => {
      if (!heroRef.current) return;
      const statItems = heroRef.current.querySelectorAll('.stat-item');
      if (statItems.length > 0) {
        gsap.fromTo(
          statItems,
          { opacity: 0, scale: 0.8, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'back.out(1.5)', delay: 1.2 }
        );
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0">
        <ThreeBackground variant="waves" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative z-10">
        <div className="text-center space-y-8">
          <AnimatedText type="scale" delay={0.2}>
            <div className="inline-block px-4 py-2 bg-red-600/10 border border-red-600/30 text-red-500 text-xs tracking-widest">
              AALTOES PRESENTS
            </div>
          </AnimatedText>
          
          <AnimatedText type="glitch" delay={0.4}>
            <h1>
              <LockInLogo size="hero" />
            </h1>
          </AnimatedText>
          
          <AnimatedText type="reveal" delay={0.8}>
            <p className="text-2xl sm:text-4xl lg:text-5xl text-red-600 tracking-tight" style={{ fontWeight: 800 }}>
              5 Days. 3 Teams. Prove It.
            </p>
          </AnimatedText>
          
          <AnimatedText type="reveal" delay={1}>
            <div className="max-w-2xl mx-auto space-y-4 text-gray-400">
              <p className="text-lg">
                The most intense startup validation sprint in the ecosystem.
              </p>
              <p>
                Three teams. Five days locked in at Startup Sauna. Real validation, real sales, real GTM.
                No theory. No fluff. Just execution.
              </p>
            </div>
          </AnimatedText>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <div className="stat-item text-center">
              <div className="text-5xl sm:text-7xl tracking-tighter text-red-600" style={{ fontWeight: 900 }}>5</div>
              <div className="text-sm text-gray-500">Days</div>
            </div>
            <div className="hidden sm:block text-gray-700 text-3xl">×</div>
            <div className="stat-item text-center">
              <div className="text-5xl sm:text-7xl tracking-tighter text-red-600" style={{ fontWeight: 900 }}>3</div>
              <div className="text-sm text-gray-500">Teams</div>
            </div>
            <div className="hidden sm:block text-gray-700 text-3xl">×</div>
            <div className="stat-item text-center">
              <div className="text-5xl sm:text-7xl tracking-tighter text-red-600" style={{ fontWeight: 900 }}>24/7</div>
              <div className="text-sm text-gray-500">Intensity</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}