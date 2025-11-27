import { Download } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeBackground } from './ThreeBackground';
import { LockInLogo } from './LockInLogo';

gsap.registerPlugin(ScrollTrigger);

export function PosterGallery() {
  const postersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!postersRef.current) return;

    const posters = postersRef.current.querySelectorAll('.poster-card');
    
    posters.forEach((poster) => {
      gsap.fromTo(
        poster,
        { opacity: 0, scale: 0.8, rotationY: -20 },
        {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: poster,
            start: 'top 85%',
          },
        }
      );

      // Hover animation
      poster.addEventListener('mouseenter', () => {
        gsap.to(poster, { scale: 1.02, duration: 0.3, ease: 'power2.out' });
      });
      poster.addEventListener('mouseleave', () => {
        gsap.to(poster, { scale: 1, duration: 0.3, ease: 'power2.out' });
      });
    });
  }, []);

  const posters = [
    {
      id: 'hero',
      title: 'Main Hero Poster',
      description: 'Primary promotional poster for high-traffic areas',
      specs: 'A2 (420 × 594 mm)',
    },
    {
      id: 'application',
      title: 'Application Call',
      description: 'Poster driving applications with QR code',
      specs: 'A3 (297 × 420 mm)',
    },
    {
      id: 'mentor',
      title: 'Mentor Recruitment',
      description: 'Targeting ecosystem and alumni',
      specs: 'A3 (297 × 420 mm)',
    },
    {
      id: 'countdown',
      title: 'Event Countdown',
      description: 'Building anticipation before the lock-in',
      specs: 'A3 (297 × 420 mm)',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Poster Designs</h2>
        <p className="text-gray-500">Print-ready promotional posters for physical spaces</p>
      </div>

      <div className="grid gap-12" ref={postersRef}>
        {/* Main Hero Poster */}
        <div className="space-y-4 poster-card">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl tracking-tight">Main Hero Poster</h3>
              <p className="text-sm text-gray-500">A2 (420 × 594 mm) • Primary promotional material</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 transition-colors text-sm">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <div className="bg-black border border-red-600/20 p-8 sm:p-12">
            <div className="max-w-2xl mx-auto aspect-[1/1.414] bg-black border-2 border-red-600 relative overflow-hidden">
              {/* 3D Background */}
              <div className="absolute inset-0">
                <ThreeBackground variant="geometric" />
              </div>
              {/* Poster Design */}
              <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 relative z-10">
                <div>
                  <div className="text-xs tracking-[0.3em] text-red-600 mb-4 uppercase">AALTOES PRESENTS</div>
                  <h1 className="mb-4">
                    <LockInLogo size="xl" />
                  </h1>
                  <div className="space-y-2 text-red-600 text-xl sm:text-3xl tracking-tight" style={{ fontWeight: 800 }}>
                    <div>5 DAYS</div>
                    <div>3 TEAMS</div>
                    <div>PROVE IT</div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="h-px bg-red-600/30 shadow-[0_0_10px_rgba(220,38,38,0.5)]"></div>
                  <div className="space-y-3 text-sm">
                    <p className="text-gray-400">
                      Lock yourself in. Validate your idea. Real customers. Real sales. Real GTM.
                    </p>
                    <div className="space-y-1">
                      <div className="text-red-600" style={{ fontWeight: 700 }}>Applications Close: [DATE]</div>
                      <div className="text-gray-500">Startup Sauna, Espoo</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-600 tracking-wider">AALTOES.COM/LOCKIN</div>
                    <div className="w-16 h-16 bg-white flex items-center justify-center text-xs">QR</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Application Poster */}
        <div className="space-y-4 poster-card">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl tracking-tight">Application Call Poster</h3>
              <p className="text-sm text-gray-500">A3 (297 × 420 mm) • Drive applications</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 transition-colors text-sm">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <div className="bg-black border border-red-600/20 p-8 sm:p-12">
            <div className="max-w-xl mx-auto aspect-[1/1.414] bg-black border-2 border-red-600 relative overflow-hidden">
              {/* 3D Background */}
              <div className="absolute inset-0 opacity-40">
                <ThreeBackground variant="particles" />
              </div>
              <div className="absolute inset-0 p-8 relative z-10">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="inline-block px-3 py-1 bg-red-600 text-xs tracking-[0.2em] mb-6 uppercase" style={{ fontWeight: 700 }}>
                      APPLICATIONS OPEN
                    </div>
                    <h2 
                      className="text-4xl sm:text-5xl tracking-tighter leading-none mb-8"
                      style={{
                        fontWeight: 900,
                        letterSpacing: '-0.04em',
                        textShadow: '4px 4px 0 rgba(220, 38, 38, 0.3)',
                        textTransform: 'uppercase'
                      }}
                    >
                      DO YOU HAVE<br />WHAT IT<br />TAKES?
                    </h2>

                    <div className="space-y-4 text-sm">
                      <div className="flex items-start gap-3">
                        <div className="text-red-600 shrink-0 text-lg">✓</div>
                        <div className="text-gray-300">An idea you're ready to validate</div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="text-red-600 shrink-0 text-lg">✓</div>
                        <div className="text-gray-300">A team of 2-4 people</div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="text-red-600 shrink-0 text-lg">✓</div>
                        <div className="text-gray-300">5 days of complete commitment</div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="text-red-600 shrink-0 text-lg">✓</div>
                        <div className="text-gray-300">No excuses, just execution</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="h-px bg-red-600/30 shadow-[0_0_10px_rgba(220,38,38,0.5)]"></div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-4xl text-red-600 tracking-tighter" style={{ fontWeight: 900 }}>5</div>
                        <div className="text-xs text-gray-500 tracking-wider">DAYS</div>
                      </div>
                      <div>
                        <div className="text-4xl text-red-600 tracking-tighter" style={{ fontWeight: 900 }}>3</div>
                        <div className="text-xs text-gray-500 tracking-wider">TEAMS</div>
                      </div>
                      <div>
                        <div className="text-4xl text-red-600 tracking-tighter" style={{ fontWeight: 900 }}>∞</div>
                        <div className="text-xs text-gray-500 tracking-wider">IMPACT</div>
                      </div>
                    </div>
                    <div className="bg-red-600 p-4 text-center shadow-[0_0_20px_rgba(220,38,38,0.6)]">
                      <div className="text-sm tracking-[0.2em] uppercase" style={{ fontWeight: 800 }}>APPLY NOW</div>
                      <div className="text-xs opacity-80 tracking-wider">AALTOES.COM/LOCKIN</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mentor Recruitment Poster */}
        <div className="space-y-4 poster-card">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl tracking-tight">Mentor Recruitment Poster</h3>
              <p className="text-sm text-gray-500">A3 (297 × 420 mm) • Target ecosystem & alumni</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 transition-colors text-sm">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <div className="bg-black border border-red-600/20 p-8 sm:p-12">
            <div className="max-w-xl mx-auto aspect-[1/1.414] bg-black border-2 border-red-600 relative overflow-hidden">
              <div className="absolute inset-0 opacity-50">
                <ThreeBackground variant="waves" />
              </div>
              <div className="absolute inset-0 p-8 relative z-10">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="text-xs tracking-[0.25em] text-red-600 mb-6 uppercase" style={{ fontWeight: 600 }}>
                      CALLING ALL MENTORS & ALUMNI
                    </div>
                    <h2 
                      className="text-4xl sm:text-5xl tracking-tighter leading-none mb-6"
                      style={{
                        fontWeight: 900,
                        letterSpacing: '-0.04em',
                        textShadow: '4px 4px 0 rgba(220, 38, 38, 0.3)',
                        textTransform: 'uppercase'
                      }}
                    >
                      YOUR<br />EXPERTISE<br />MATTERS
                    </h2>

                    <p className="text-sm text-gray-400 mb-8" style={{ lineHeight: 1.6 }}>
                      3 teams. 5 days locked in at Startup Sauna. They're validating real ideas with real
                      customers. They need your guidance.
                    </p>

                    <div className="space-y-3 text-sm border-l-2 border-red-600 pl-4 shadow-[2px_0_10px_rgba(220,38,38,0.3)]">
                      <div>
                        <div className="text-red-600" style={{ fontWeight: 700 }}>Mentor Sessions</div>
                        <div className="text-xs text-gray-500">Share your expertise, guide strategy</div>
                      </div>
                      <div>
                        <div className="text-red-600" style={{ fontWeight: 700 }}>Open Hours</div>
                        <div className="text-xs text-gray-500">Visit anytime, witness the intensity</div>
                      </div>
                      <div>
                        <div className="text-red-600" style={{ fontWeight: 700 }}>Demo Day</div>
                        <div className="text-xs text-gray-500">See the results of 5 days' work</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-red-600/10 border border-red-600/30 p-4 shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                      <div className="text-xs text-red-500 mb-1 tracking-wider">THE LOCK-IN</div>
                      <div className="text-xl tracking-tight" style={{ fontWeight: 800 }}>[DATE RANGE]</div>
                      <div className="text-xs text-gray-500">Startup Sauna, Espoo</div>
                    </div>
                    <div className="text-center py-3 bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.6)]">
                      <div className="text-sm tracking-[0.2em] uppercase" style={{ fontWeight: 800 }}>GET INVOLVED</div>
                      <div className="text-xs opacity-80 tracking-wider">AALTOES.COM/LOCKIN</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Countdown Poster */}
        <div className="space-y-4 poster-card">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-2xl tracking-tight">Countdown Poster</h3>
              <p className="text-sm text-gray-500">A3 (297 × 420 mm) • Build anticipation</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 transition-colors text-sm">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
          <div className="bg-black border border-red-600/20 p-8 sm:p-12">
            <div className="max-w-xl mx-auto aspect-[1/1.414] bg-red-600 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <ThreeBackground variant="geometric" />
              </div>
              <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center relative z-10">
                <div className="text-xs tracking-[0.3em] mb-4 opacity-80 uppercase" style={{ fontWeight: 600 }}>THE LOCK-IN STARTS IN</div>
                <div 
                  className="text-8xl sm:text-9xl tracking-tighter leading-none mb-6"
                  style={{
                    fontWeight: 900,
                    textShadow: '8px 8px 0 rgba(0, 0, 0, 0.3)'
                  }}
                >
                  3
                </div>
                <div className="text-2xl tracking-tight mb-12" style={{ fontWeight: 800, letterSpacing: '0.1em' }}>DAYS</div>



                <div className="space-y-3 mb-12" style={{ fontWeight: 700 }}>
                  <div className="text-sm tracking-wider">3 TEAMS</div>
                  <div className="text-sm tracking-wider">5 DAYS OF VALIDATION</div>
                  <div className="text-sm tracking-wider">STARTUP SAUNA</div>
                </div>

                <div className="w-full max-w-xs space-y-3">
                  <div className="h-px bg-white/30 shadow-[0_0_10px_rgba(255,255,255,0.3)]"></div>
                  <div className="text-xs tracking-wider" style={{ fontWeight: 600 }}>FOLLOW LIVE UPDATES</div>
                  <div className="text-xs opacity-80">@AALTOES • #THELOCKIN</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}