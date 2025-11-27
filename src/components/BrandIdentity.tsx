import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeBackground } from './ThreeBackground';
import { LockInLogo } from './LockInLogo';
import { Check, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function BrandIdentity() {
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionsRef.current) return;

    const timer = setTimeout(() => {
      if (!sectionsRef.current) return;
      const sections = sectionsRef.current.querySelectorAll('.brand-section');
      if (sections.length > 0) {
        sections.forEach((section) => {
          gsap.fromTo(
            section,
            { opacity: 0, y: 60 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 85%',
              },
            }
          );
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-black min-h-screen">
      <div className="absolute inset-0 opacity-20">
        <ThreeBackground variant="geometric" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10" ref={sectionsRef}>
        {/* Header */}
        <div className="mb-16 text-center brand-section">
          <h1 
            className="text-5xl sm:text-7xl tracking-tighter mb-4"
            style={{
              fontWeight: 900,
              letterSpacing: '-0.05em',
              textShadow: '4px 4px 0 rgba(220, 38, 38, 0.3)'
            }}
          >
            BRAND IDENTITY
          </h1>
          <p className="text-xl text-gray-400">THE LOCK-IN Campaign Design System</p>
        </div>

        {/* Logo & Identity */}
        <section className="mb-20 brand-section">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8 flex items-center gap-3">
            <span className="text-red-600">01</span>
            Logo & Identity
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Primary Logo */}
            <div className="bg-black border-2 border-red-600 p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-xs text-gray-600">PRIMARY LOGO</div>
              <div className="flex flex-col items-center justify-center h-64">
                <h3 className="text-center">
                  <LockInLogo size="lg" />
                </h3>
              </div>
            </div>

            {/* Wordmark Only */}
            <div className="bg-white p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-xs text-gray-400">ON LIGHT</div>
              <div className="flex items-center justify-center h-64">
                <div className="text-black text-center">
                  <div 
                    className="text-4xl sm:text-5xl lg:text-6xl tracking-tighter"
                    style={{
                      fontWeight: 900,
                      letterSpacing: '-0.05em',
                    }}
                  >
                    THE LOCK-IN
                  </div>
                </div>
              </div>
            </div>

            {/* Alternative Style */}
            <div className="bg-red-600 p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-xs text-white/60">ON RED</div>
              <div className="flex items-center justify-center h-48">
                <LockInLogo size="md" />
              </div>
            </div>

            {/* Tagline */}
            <div className="bg-black border border-red-600/30 p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-xs text-gray-600">TAGLINE</div>
              <div className="flex items-center justify-center h-48">
                <div className="text-center">
                  <p 
                    className="text-3xl text-red-600 tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    5 DAYS • 3 TEAMS • PROVE IT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Typography System */}
        <section className="mb-20 brand-section">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8 flex items-center gap-3">
            <span className="text-red-600">02</span>
            Typography System
          </h2>

          <div className="space-y-6">
            {/* Display */}
            <div className="bg-black border border-red-600/30 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-red-600 tracking-wider mb-1">DISPLAY / HERO</div>
                  <div className="text-xs text-gray-500">Weight: 900 • Tracking: -0.05em • Enhanced Depth</div>
                </div>
                <div className="text-xs text-gray-600">Use for: Main headers, posters</div>
              </div>
              <LockInLogo size="xl" />
            </div>

            {/* Headline */}
            <div className="bg-black border border-red-600/30 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-red-600 tracking-wider mb-1">HEADLINE</div>
                  <div className="text-xs text-gray-500">Weight: 800 • Tracking: -0.03em</div>
                </div>
                <div className="text-xs text-gray-600">Use for: Section titles, emphasis</div>
              </div>
              <h2 
                className="text-4xl sm:text-5xl tracking-tight"
                style={{
                  fontWeight: 800,
                  letterSpacing: '-0.03em'
                }}
              >
                5 Days. 3 Teams. Prove It.
              </h2>
            </div>

            {/* Subheading */}
            <div className="bg-black border border-red-600/30 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-red-600 tracking-wider mb-1">SUBHEADING</div>
                  <div className="text-xs text-gray-500">Weight: 700 • Tracking: 0</div>
                </div>
                <div className="text-xs text-gray-600">Use for: Subsections, card headers</div>
              </div>
              <h3 
                className="text-2xl sm:text-3xl"
                style={{ fontWeight: 700 }}
              >
                Real validation. Real sales. Real GTM.
              </h3>
            </div>

            {/* Labels / Tags */}
            <div className="bg-black border border-red-600/30 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-red-600 tracking-wider mb-1">LABELS / TAGS</div>
                  <div className="text-xs text-gray-500">Weight: 600-700 • Tracking: 0.2-0.3em • Uppercase</div>
                </div>
                <div className="text-xs text-gray-600">Use for: Categories, badges</div>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="text-xs tracking-[0.25em] text-red-600 uppercase" style={{ fontWeight: 600 }}>
                  AALTOES PRESENTS
                </span>
                <span className="text-xs tracking-[0.2em] text-white uppercase bg-red-600 px-3 py-1" style={{ fontWeight: 700 }}>
                  APPLICATIONS OPEN
                </span>
                <span className="text-xs tracking-wider text-gray-500 uppercase" style={{ fontWeight: 600 }}>
                  STARTUP SAUNA
                </span>
              </div>
            </div>

            {/* Body Text */}
            <div className="bg-black border border-red-600/30 p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-xs text-red-600 tracking-wider mb-1">BODY TEXT</div>
                  <div className="text-xs text-gray-500">Weight: 400 • Line Height: 1.6</div>
                </div>
                <div className="text-xs text-gray-600">Use for: Descriptions, copy</div>
              </div>
              <p className="text-gray-400" style={{ lineHeight: 1.6 }}>
                The most intense startup validation sprint in the ecosystem. Three teams will lock themselves 
                in at Startup Sauna for five days to validate their ideas through real customer conversations, 
                actual sales, and concrete go-to-market execution. No theory. No fluff. Just results.
              </p>
            </div>
          </div>
        </section>

        {/* Color System */}
        <section className="mb-20 brand-section">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8 flex items-center gap-3">
            <span className="text-red-600">03</span>
            Color System
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Primary Red */}
            <div className="space-y-3">
              <div className="h-40 bg-red-600 border-2 border-red-600 shadow-[0_0_30px_rgba(220,38,38,0.6)] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm tracking-wider mb-1">PRIMARY</div>
                    <div className="text-xs opacity-80">URGENCY • ACTION</div>
                  </div>
                </div>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Red 600</span>
                  <code className="text-red-600">#DC2626</code>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">RGB</span>
                  <code className="text-gray-400">220, 38, 38</code>
                </div>
              </div>
              <div className="text-xs text-gray-600">
                Use for: CTAs, emphasis, accents, borders, key information
              </div>
            </div>

            {/* Black */}
            <div className="space-y-3">
              <div className="h-40 bg-black border-2 border-white/20 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm tracking-wider mb-1">BASE</div>
                    <div className="text-xs opacity-80">INTENSITY • FOCUS</div>
                  </div>
                </div>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Black</span>
                  <code className="text-white">#000000</code>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">RGB</span>
                  <code className="text-gray-400">0, 0, 0</code>
                </div>
              </div>
              <div className="text-xs text-gray-600">
                Use for: Backgrounds, primary surfaces, creating contrast
              </div>
            </div>

            {/* White */}
            <div className="space-y-3">
              <div className="h-40 bg-white border-2 border-gray-300 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-black">
                    <div className="text-sm tracking-wider mb-1">CONTRAST</div>
                    <div className="text-xs opacity-60">CLARITY • SPACE</div>
                  </div>
                </div>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">White</span>
                  <code className="text-white">#FFFFFF</code>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">RGB</span>
                  <code className="text-gray-400">255, 255, 255</code>
                </div>
              </div>
              <div className="text-xs text-gray-600">
                Use for: Text on dark, QR codes, icons, light backgrounds
              </div>
            </div>

            {/* Gray Scale */}
            <div className="md:col-span-2 lg:col-span-3 space-y-3">
              <div className="text-sm text-gray-400 mb-4">GRAY SCALE • For hierarchy and secondary content</div>
              <div className="grid grid-cols-4 gap-3">
                <div className="space-y-2">
                  <div className="h-24 bg-gray-900 border border-gray-800"></div>
                  <div className="text-xs">
                    <div className="text-gray-500">Gray 900</div>
                    <code className="text-gray-600">#111827</code>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-gray-700 border border-gray-600"></div>
                  <div className="text-xs">
                    <div className="text-gray-500">Gray 700</div>
                    <code className="text-gray-600">#374151</code>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-gray-500 border border-gray-400"></div>
                  <div className="text-xs">
                    <div className="text-gray-500">Gray 500</div>
                    <code className="text-gray-600">#6B7280</code>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-24 bg-gray-300 border border-gray-200"></div>
                  <div className="text-xs">
                    <div className="text-gray-500">Gray 300</div>
                    <code className="text-gray-600">#D1D5DB</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Imagery Style */}
        <section className="mb-20 brand-section">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8 flex items-center gap-3">
            <span className="text-red-600">04</span>
            Imagery & Visual Style
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* 3D Wireframe Graphics */}
            <div className="bg-black border-2 border-red-600 p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-50">
                <ThreeBackground variant="geometric" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="text-xs tracking-wider text-red-600">3D WIREFRAME GRAPHICS</div>
                <p className="text-sm text-gray-400">
                  Low-poly, wireframe 3D elements that create depth and movement. Always in red (#DC2626) 
                  with transparency for layering.
                </p>
                <div className="flex items-center gap-2 pt-4">
                  <Check className="w-4 h-4 text-red-600" />
                  <span className="text-xs text-gray-500">Geometric shapes (boxes, tetrahedrons, icosahedrons)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-red-600" />
                  <span className="text-xs text-gray-500">Wireframe rendering with 60-80% opacity</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-red-600" />
                  <span className="text-xs text-gray-500">Subtle rotation and floating animations</span>
                </div>
              </div>
            </div>

            {/* Logo Typography */}
            <div className="bg-black border-2 border-red-600 p-8 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <div className="text-xs tracking-wider text-red-600">LOGO WITH DEPTH</div>
                <div className="flex items-center justify-center py-8">
                  <LockInLogo size="lg" />
                </div>
                <p className="text-sm text-gray-400">
                  Bold typography with enhanced depth via multi-layer shadows. Use for hero elements, 
                  posters, and primary branding. Always maintain the dramatic red shadow effect.
                </p>
              </div>
            </div>

            {/* Particle Systems */}
            <div className="bg-black border border-red-600/30 p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-60">
                <ThreeBackground variant="particles" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="text-xs tracking-wider text-red-600">PARTICLE SYSTEMS</div>
                <p className="text-sm text-gray-400">
                  Interconnected particle fields suggesting network, intensity, and constant motion. 
                  Use for backgrounds and atmospheric effects.
                </p>
              </div>
            </div>

            {/* Wave Grids */}
            <div className="bg-black border border-red-600/30 p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-50">
                <ThreeBackground variant="waves" />
              </div>
              <div className="relative z-10 space-y-4">
                <div className="text-xs tracking-wider text-red-600">WAVE GRIDS</div>
                <p className="text-sm text-gray-400">
                  Animated wave grids creating rhythm and flow. Perfect for sections about process, 
                  journey, or progression.
                </p>
              </div>
            </div>
          </div>

          {/* Image Treatment Rules */}
          <div className="bg-red-600/10 border border-red-600/30 p-8">
            <h3 className="text-xl tracking-tight mb-4" style={{ fontWeight: 700 }}>Image Treatment Rules</h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white mb-1" style={{ fontWeight: 600 }}>High Contrast</div>
                    <div className="text-gray-400">Boost contrast and reduce mid-tones for dramatic effect</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white mb-1" style={{ fontWeight: 600 }}>Red Accent Overlay</div>
                    <div className="text-gray-400">Apply subtle red (#DC2626) overlay at 10-20% opacity</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white mb-1" style={{ fontWeight: 600 }}>Grain Texture</div>
                    <div className="text-gray-400">Add film grain for gritty, authentic feel</div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-gray-500 mb-1" style={{ fontWeight: 600 }}>No Stock Photo Look</div>
                    <div className="text-gray-600">Avoid overly polished or staged imagery</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-gray-500 mb-1" style={{ fontWeight: 600 }}>No Soft Pastels</div>
                    <div className="text-gray-600">Avoid muted colors or soft aesthetics</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <X className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-gray-500 mb-1" style={{ fontWeight: 600 }}>No Complex Backgrounds</div>
                    <div className="text-gray-600">Keep backgrounds simple to maintain focus</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tone of Voice */}
        <section className="mb-20 brand-section">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8 flex items-center gap-3">
            <span className="text-red-600">05</span>
            Tone of Voice
          </h2>

          <div className="space-y-6">
            {/* Overview */}
            <div className="bg-black border-2 border-red-600 p-8">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                <div>
                  <div 
                    className="text-3xl text-red-600 mb-2 tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    DIRECT
                  </div>
                  <div className="text-xs text-gray-500">No fluff, straight talk</div>
                </div>
                <div>
                  <div 
                    className="text-3xl text-red-600 mb-2 tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    URGENT
                  </div>
                  <div className="text-xs text-gray-500">Time-sensitive, action-driven</div>
                </div>
                <div>
                  <div 
                    className="text-3xl text-red-600 mb-2 tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    INTENSE
                  </div>
                  <div className="text-xs text-gray-500">High stakes, high energy</div>
                </div>
                <div>
                  <div 
                    className="text-3xl text-red-600 mb-2 tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    REAL
                  </div>
                  <div className="text-xs text-gray-500">Authentic, no BS</div>
                </div>
              </div>
            </div>

            {/* Examples - Do vs Don't */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* DO */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Check className="w-6 h-6 text-red-600" />
                  <h3 className="text-xl tracking-tight" style={{ fontWeight: 700 }}>DO: Write Like This</h3>
                </div>

                <div className="bg-black border border-red-600/30 p-6 space-y-4">
                  <div>
                    <div className="text-xs text-red-600 mb-2">DIRECT & ACTION-ORIENTED</div>
                    <p className="text-sm text-gray-300">
                      "Lock yourself in. Validate your idea. Five days. Real customers. Real results."
                    </p>
                  </div>
                  <div className="h-px bg-red-600/20"></div>
                  <div>
                    <div className="text-xs text-red-600 mb-2">URGENT & TIME-BOUND</div>
                    <p className="text-sm text-gray-300">
                      "Applications close in 48 hours. Three teams only. Miss this, wait another year."
                    </p>
                  </div>
                  <div className="h-px bg-red-600/20"></div>
                  <div>
                    <div className="text-xs text-red-600 mb-2">INTENSE & CHALLENGING</div>
                    <p className="text-sm text-gray-300">
                      "No theory. No workshops. Just five days of execution that will make or break your idea."
                    </p>
                  </div>
                  <div className="h-px bg-red-600/20"></div>
                  <div>
                    <div className="text-xs text-red-600 mb-2">REAL & AUTHENTIC</div>
                    <p className="text-sm text-gray-300">
                      "This isn't a hackathon. This is where ideas meet reality. Most won't survive. Prove yours will."
                    </p>
                  </div>
                </div>
              </div>

              {/* DON'T */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <X className="w-6 h-6 text-gray-600" />
                  <h3 className="text-xl tracking-tight text-gray-500" style={{ fontWeight: 700 }}>DON'T: Avoid This</h3>
                </div>

                <div className="bg-gray-900 border border-gray-800 p-6 space-y-4 opacity-60">
                  <div>
                    <div className="text-xs text-gray-600 mb-2">TOO SOFT & VAGUE</div>
                    <p className="text-sm text-gray-500">
                      "Join us for an exciting opportunity to explore your startup journey in a supportive environment."
                    </p>
                  </div>
                  <div className="h-px bg-gray-800"></div>
                  <div>
                    <div className="text-xs text-gray-600 mb-2">TOO CASUAL</div>
                    <p className="text-sm text-gray-500">
                      "Hey! We're doing this cool thing where teams hang out and work on their ideas. Wanna join? 😊"
                    </p>
                  </div>
                  <div className="h-px bg-gray-800"></div>
                  <div>
                    <div className="text-xs text-gray-600 mb-2">TOO CORPORATE</div>
                    <p className="text-sm text-gray-500">
                      "We invite qualified applicants to participate in our innovative validation methodology program."
                    </p>
                  </div>
                  <div className="h-px bg-gray-800"></div>
                  <div>
                    <div className="text-xs text-gray-600 mb-2">TOO PROMOTIONAL</div>
                    <p className="text-sm text-gray-500">
                      "Amazing opportunity! Incredible mentors! Life-changing experience! Don't miss out!!!"
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Phrases */}
        <section className="mb-20 brand-section">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8 flex items-center gap-3">
            <span className="text-red-600">06</span>
            Key Phrases & Messaging
          </h2>

          <div className="space-y-6">
            {/* Core Tagline */}
            <div className="bg-red-600 p-12 text-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <ThreeBackground variant="geometric" />
              </div>
              <div className="relative z-10">
                <div className="text-xs tracking-[0.3em] mb-4 opacity-80">CORE TAGLINE</div>
                <h3 
                  className="text-4xl sm:text-6xl tracking-tight"
                  style={{
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    textShadow: '4px 4px 0 rgba(0, 0, 0, 0.2)'
                  }}
                >
                  5 DAYS • 3 TEAMS • PROVE IT
                </h3>
              </div>
            </div>

            {/* Primary Messages */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-black border-2 border-red-600 p-8">
                <div className="text-xs tracking-wider text-red-600 mb-4">PRIMARY POSITIONING</div>
                <div className="space-y-3">
                  <p 
                    className="text-2xl tracking-tight"
                    style={{ fontWeight: 800, lineHeight: 1.3 }}
                  >
                    "The most intense startup validation sprint in the ecosystem"
                  </p>
                  <p className="text-sm text-gray-500">Use for: Hero sections, press releases, official descriptions</p>
                </div>
              </div>

              <div className="bg-black border-2 border-red-600 p-8">
                <div className="text-xs tracking-wider text-red-600 mb-4">SECONDARY POSITIONING</div>
                <div className="space-y-3">
                  <p 
                    className="text-2xl tracking-tight"
                    style={{ fontWeight: 800, lineHeight: 1.3 }}
                  >
                    "Where ideas meet reality"
                  </p>
                  <p className="text-sm text-gray-500">Use for: Social media, concise communications</p>
                </div>
              </div>
            </div>

            {/* Message Pillars */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-black border border-red-600/30 p-6">
                <div className="text-xs tracking-wider text-red-600 mb-3">NO THEORY</div>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• "Real customers, not mockups"</li>
                  <li>• "Actual sales, not pitches"</li>
                  <li>• "Concrete GTM, not plans"</li>
                  <li>• "Validation, not validation theater"</li>
                </ul>
              </div>

              <div className="bg-black border border-red-600/30 p-6">
                <div className="text-xs tracking-wider text-red-600 mb-3">INTENSITY</div>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• "Lock yourself in"</li>
                  <li>• "120 hours of execution"</li>
                  <li>• "No excuses, just results"</li>
                  <li>• "Make or break your idea"</li>
                </ul>
              </div>

              <div className="bg-black border border-red-600/30 p-6">
                <div className="text-xs tracking-wider text-red-600 mb-3">EXCLUSIVITY</div>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• "Only 3 teams selected"</li>
                  <li>• "Applications close [DATE]"</li>
                  <li>• "Do you have what it takes?"</li>
                  <li>• "Prove it"</li>
                </ul>
              </div>
            </div>

            {/* Call-to-Action Phrases */}
            <div className="bg-red-600/10 border border-red-600/30 p-8">
              <div className="text-xs tracking-wider text-red-600 mb-6">CALL-TO-ACTION PHRASES</div>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-black border border-red-600/30 p-4">
                  <div 
                    className="text-xl tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    PROVE IT
                  </div>
                </div>
                <div className="bg-black border border-red-600/30 p-4">
                  <div 
                    className="text-xl tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    APPLY NOW
                  </div>
                </div>
                <div className="bg-black border border-red-600/30 p-4">
                  <div 
                    className="text-xl tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    LOCK IN
                  </div>
                </div>
                <div className="bg-black border border-red-600/30 p-4">
                  <div 
                    className="text-xl tracking-tight"
                    style={{ fontWeight: 800 }}
                  >
                    GET INVOLVED
                  </div>
                </div>
              </div>
            </div>

            {/* Hashtags */}
            <div className="bg-black border border-red-600/30 p-6 text-center">
              <div className="text-xs tracking-wider text-red-600 mb-4">OFFICIAL HASHTAGS</div>
              <div className="flex flex-wrap justify-center gap-4 text-lg text-gray-400">
                <span>#TheLockIn</span>
                <span className="text-gray-700">•</span>
                <span>#Aaltoes</span>
                <span className="text-gray-700">•</span>
                <span>#StartupSauna</span>
                <span className="text-gray-700">•</span>
                <span>#ProveIt</span>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Guidelines */}
        <section className="brand-section">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8 flex items-center gap-3">
            <span className="text-red-600">07</span>
            Usage Guidelines
          </h2>

          <div className="bg-red-600/5 border border-red-600/20 p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl tracking-tight mb-4 flex items-center gap-2" style={{ fontWeight: 700 }}>
                  <Check className="w-5 h-5 text-red-600" />
                  Always Maintain
                </h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>• High contrast between text and background</li>
                  <li>• Bold, aggressive typography for headlines</li>
                  <li>• Red as accent color, never as primary background (except for impact moments)</li>
                  <li>• 3D elements should enhance, not distract</li>
                  <li>• Consistent use of the lock icon across all materials</li>
                  <li>• Direct, urgent tone in all copy</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl tracking-tight mb-4 flex items-center gap-2 text-gray-500" style={{ fontWeight: 700 }}>
                  <X className="w-5 h-5 text-gray-600" />
                  Never Do
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Use gradients or soft colors</li>
                  <li>• Rotate or distort the wordmark</li>
                  <li>• Mix multiple 3D background styles in one design</li>
                  <li>• Use light gray text on white backgrounds</li>
                  <li>• Add drop shadows to text (use hard shadows only)</li>
                  <li>• Write long, flowery copy</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-red-600/20">
              <p className="text-sm text-gray-500 text-center">
                Questions about brand usage? Contact the Aaltoes marketing team.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}