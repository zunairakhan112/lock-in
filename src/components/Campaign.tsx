import { useState, useEffect, useRef } from 'react';
import { HeroSection } from './HeroSection';
import { CampaignOverview } from './CampaignOverview';
import { BrandIdentity } from './BrandIdentity';
import { Assets } from './Assets';
import { TimelineAssets } from './TimelineAssets';
import { OnGroundActivations } from './OnGroundActivations';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ParticleField } from './ParticleField';
import { LockInLogo } from './LockInLogo';
import aaltoesLogo from 'figma:asset/39ac97c6aae2824df6afd9c1e5a5001faa21d725.png';

export function Campaign() {
  const [activeSection, setActiveSection] = useState('overview');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Animate navigation on load
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, []);

  const sections = [
    { id: 'overview', label: 'Overview' },
    { id: 'brand', label: 'Brand Identity' },
    { id: 'assets', label: 'Assets' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'onground', label: 'On-Ground' },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-red-600/20" ref={navRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <img src={aaltoesLogo} alt="Aaltoes" className="h-10 w-auto" />
              <div>
                <LockInLogo size="xs" />
                <p className="text-xs text-red-500">Campaign Materials</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`px-4 py-2 transition-colors ${
                    activeSection === section.id
                      ? 'bg-red-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-red-600/10'
                  }`}
                >
                  {section.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 z-50 bg-red-600 rounded-lg overflow-hidden shadow-2xl">
        <div className="grid grid-cols-4 gap-px bg-black">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`px-2 py-3 text-xs transition-colors ${
                activeSection === section.id
                  ? 'bg-red-600 text-white'
                  : 'bg-black text-gray-400'
              }`}
            >
              {section.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="pt-16">
        {activeSection === 'overview' && (
          <>
            <HeroSection />
            <CampaignOverview />
          </>
        )}
        {activeSection === 'brand' && <BrandIdentity />}
        {activeSection === 'assets' && <Assets />}
        {activeSection === 'timeline' && <TimelineAssets />}
        {activeSection === 'onground' && <OnGroundActivations />}
      </main>
    </div>
  );
}