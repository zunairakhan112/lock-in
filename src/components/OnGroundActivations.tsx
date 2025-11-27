import { MapPin, Camera, Zap, Users, Rocket, Trophy, Radio, Target, Flame, Megaphone } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeBackground } from './ThreeBackground';
import { AnimatedText } from './AnimatedText';

gsap.registerPlugin(ScrollTrigger);

export function OnGroundActivations() {
  const strategiesRef = useRef<HTMLDivElement>(null);
  const locationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate strategy cards
    if (strategiesRef.current) {
      const cards = strategiesRef.current.querySelectorAll('.strategy-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: strategiesRef.current,
            start: 'top 80%',
          },
        }
      );
    }

    // Animate location cards
    if (locationsRef.current) {
      const cards = locationsRef.current.querySelectorAll('.location-card');
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          scrollTrigger: {
            trigger: locationsRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  const activationStrategies = [
    {
      icon: Zap,
      title: 'The 60-Minute Builder Challenge',
      tagline: 'Prove you can build. Right here. Right now.',
      description: 'Set up pop-up coding stations at high-traffic campus locations with 60-minute mini-challenges. Winners get instant LOCK-IN application fast-track + prizes.',
      locations: ['Startup Sauna Lobby', 'Aalto Learning Hub', 'Töölö Campus Library'],
      recordable: true,
      timeline: 'Week 1-2 (Multiple sessions)',
      requirements: [
        '3-5 laptops with dev environments pre-loaded',
        'Portable tables, chairs, and power strips',
        'Live leaderboard display screen',
        'Video recording setup for highlight reels',
        'Branded challenge cards with QR codes'
      ],
      contentStrategy: 'Record time-lapse of fastest builders, post winner announcements on social with "Can you beat this time?" CTA'
    },
    {
      icon: Rocket,
      title: 'Drone Pamphlet Drop',
      tagline: 'Your invitation is falling from the sky.',
      description: 'Coordinate drone-dropped pamphlet distribution during peak campus hours. Each pamphlet contains a unique QR code linking to exclusive application access or bonus content.',
      locations: ['Otaniemi Main Quad', 'Dipoli Square', 'Learning Centre Courtyard'],
      recordable: true,
      timeline: 'Week 1 (Weather-dependent)',
      requirements: [
        'Licensed drone operator with permits',
        'Lightweight pamphlets (max 20g each)',
        'Unique QR codes for tracking engagement',
        'Safety crew and ground coordination',
        'Weather backup plan'
      ],
      contentStrategy: 'Epic aerial footage of the drop, ground-level reaction videos, QR code redemption counter shown real-time'
    },
    {
      icon: Flame,
      title: 'Lock-In Ground Artwork Installation',
      tagline: '5 DAYS. 3 TEAMS. PROVE IT. Written in 10-meter letters.',
      description: 'Create massive temporary ground artwork at public spaces using chalk, biodegradable paint, or light projections. Include scannable QR codes integrated into the design.',
      locations: ['Kamppi Square', 'Esplanadi Park', 'Aalto Main Entrance'],
      recordable: true,
      timeline: 'Week 1-2 (Early morning installations)',
      requirements: [
        'City permits for public art installations',
        'Biodegradable/washable materials',
        'Large-scale stencils for consistency',
        'Time-lapse camera setup',
        'Drone for aerial documentation'
      ],
      contentStrategy: 'Time-lapse of creation process, aerial reveal shots, public reaction videos, before/after comparisons'
    },
    {
      icon: Trophy,
      title: 'Pitch Battle Royale',
      tagline: '90 seconds. No slides. Just your idea.',
      description: 'Host rapid-fire pitch competitions in public spaces. Anyone can jump in, pitch their startup idea in 90 seconds, get real-time feedback from judges, win prizes.',
      locations: ['Maria 01 Lobby', 'Startup Sauna', 'Aalto Cafeteria'],
      recordable: true,
      timeline: 'Week 2 (2-3 events)',
      requirements: [
        'Portable microphone and speaker',
        'Branded backdrop for recordings',
        'Timer display visible to audience',
        'Prize pool (LOCK-IN applications included)',
        '3-5 ecosystem judges'
      ],
      contentStrategy: 'Best pitch compilations, epic fails (with permission), judge reactions, crowd voting moments'
    },
    {
      icon: Radio,
      title: 'Guerrilla Street Team',
      tagline: 'Red jacket crew. Black cards. No escape.',
      description: 'Deploy branded street teams in red LOCK-IN jackets to high-traffic areas during peak hours. Hand out premium black invitation cards with metallic red foil.',
      locations: ['Kamppi Metro', 'Aalto Main Building', 'Slush Venue (if timing aligns)', 'Helsinki Central Station'],
      recordable: true,
      timeline: 'Weeks 1-3 (Daily rotations)',
      requirements: [
        'Branded red jackets/hoodies for team',
        'Premium printed invitation cards',
        'Team briefing on target personas',
        'Tracking system for card distribution',
        'GoPro for POV content'
      ],
      contentStrategy: 'POV street team footage, "You\'ve been LOCKED" reaction videos, card reveal unboxings'
    },
    {
      icon: Target,
      title: 'QR Code Treasure Hunt',
      tagline: 'Find 5 codes. Unlock the truth.',
      description: 'Place cryptic QR codes at strategic locations around campus and Helsinki. Each code reveals clues about THE LOCK-IN, final code gives application advantage.',
      locations: ['Across Aalto Campus', 'Startup hubs', 'Tech company offices', 'Popular student spots'],
      recordable: true,
      timeline: 'Week 1-2 (2-week hunt)',
      requirements: [
        'Unique QR codes with backend tracking',
        'Weatherproof stickers/posters',
        'Progressive clue system',
        'Leaderboard website',
        'Prize for first 50 completers'
      ],
      contentStrategy: 'Hunt launch video with cryptic teaser, finder celebration posts, leaderboard updates, final reveal'
    },
    {
      icon: Users,
      title: 'Late-Night Builder Sessions',
      tagline: 'Real builders work after midnight.',
      description: 'Host exclusive 11PM-2AM working sessions at Startup Sauna. Free energy drinks, pizza, and direct access to successful founders. Build together, get recruited.',
      locations: ['Startup Sauna Co-working Space'],
      recordable: true,
      timeline: 'Weeks 2-3 (Friday/Saturday nights)',
      requirements: [
        'Building access clearance',
        'Food and beverage sponsors',
        'Founder/mentor confirmations',
        'Ambient recording setup',
        'Music playlist and atmosphere'
      ],
      contentStrategy: '2AM building montages, founder wisdom clips, "this is what dedication looks like" content'
    },
    {
      icon: Camera,
      title: 'Video Booth Confessionals',
      tagline: 'Why do you build? Tell us in 30 seconds.',
      description: 'Set up branded video booths where builders record 30-second "why I build" confessionals. Best ones featured in campaign content, all participants get merch.',
      locations: ['Startup Sauna', 'Aalto Design Factory', 'Maria 01'],
      recordable: true,
      timeline: 'Weeks 1-3 (Always-on booths)',
      requirements: [
        'Portable photo booth setup',
        'Ring light and quality camera',
        'Branded backdrop',
        'Teleprompter with question prompts',
        'Instant upload system'
      ],
      contentStrategy: 'Daily "Builder Story" posts, compilation reels, emotional montages, community spotlight series'
    },
    {
      icon: Megaphone,
      title: 'Campus Takeover Day',
      tagline: 'One day. One message. Everywhere.',
      description: 'Coordinate a full campus takeover: chalk messages, poster bombing, human billboards, flash presentations in lectures (with permission), red balloons everywhere.',
      locations: ['Entire Aalto Campus'],
      recordable: true,
      timeline: 'Week 2 (Single day, maximum impact)',
      requirements: [
        'Large volunteer coordination team',
        'Hundreds of posters, stickers, materials',
        'Professor permissions for presentations',
        'Cleanup crew and biodegradable materials',
        'Multiple documentation teams'
      ],
      contentStrategy: 'Before/after campus transformation, aerial drone sweep, time-lapse of takeover, student reactions'
    },
    {
      icon: MapPin,
      title: 'Pop-Up Mentorship Stands',
      tagline: 'Free 10-minute sessions. Real founders. No BS.',
      description: 'Position successful Aaltoes alumni at pop-up stands offering 10-minute mentorship sessions. Book a slot via QR code, get advice, learn about LOCK-IN.',
      locations: ['Aalto Cafeterias', 'Main Building Lobby', 'Design Factory'],
      recordable: true,
      timeline: 'Week 2-3 (Lunch hours)',
      requirements: [
        'Mentor confirmations and scheduling',
        'Portable stand with branding',
        'Booking system/QR codes',
        'Mentor bios and credentials display',
        'Ambient recording for b-roll'
      ],
      contentStrategy: 'Mentor spotlight posts, advice snippet videos, "I got 10 minutes with [founder]" testimonials'
    }
  ];

  const keyLocations = [
    {
      name: 'Startup Sauna',
      address: 'Betonimiehenkuja 3, Espoo',
      why: 'Home base. Maximum brand association. Controlled environment.',
      capacity: 'Large',
      permits: 'Pre-approved',
      peakTimes: 'Weekdays 9-17, Events 17-21'
    },
    {
      name: 'Aalto Learning Hub',
      address: 'Otaniementie 9, Espoo',
      why: 'Highest student traffic on campus. Central location.',
      capacity: 'Medium',
      permits: 'Required (Student Union)',
      peakTimes: 'Weekdays 10-16'
    },
    {
      name: 'Maria 01',
      address: 'Lapinlahdenkatu 16, Helsinki',
      why: 'Startup ecosystem hub. Target audience concentration.',
      capacity: 'Medium',
      permits: 'Community manager approval',
      peakTimes: 'Weekdays 9-18, Events variable'
    },
    {
      name: 'Kamppi Square',
      address: 'Kamppi, Helsinki',
      why: 'Maximum foot traffic. Public visibility. Viral potential.',
      capacity: 'Large',
      permits: 'City permit required',
      peakTimes: 'Weekdays 16-19, Weekends 12-17'
    },
    {
      name: 'Dipoli Main Hall',
      address: 'Otakaari 24, Espoo',
      why: 'Iconic Aalto location. High-quality builder concentration.',
      capacity: 'Large',
      permits: 'Required (Building services)',
      peakTimes: 'Events only'
    },
    {
      name: 'Esplanadi Park',
      address: 'Esplanadi, Helsinki',
      why: 'Helsinki landmark. Media attention. Tourist + local mix.',
      capacity: 'Large',
      permits: 'City permit + weather dependent',
      peakTimes: 'Weekends 11-16 (Nov weather permitting)'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Hero Section with 3D Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <ThreeBackground variant="geometric" />
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <AnimatedText
            text="ON-GROUND"
            className="text-7xl sm:text-9xl tracking-tighter mb-6"
            stagger={0.03}
          />
          <div className="h-1 w-32 bg-red-600 mx-auto mb-8"></div>
          <h2 className="text-2xl sm:text-4xl tracking-tight mb-6 text-gray-300">
            Face-to-Face Activation Strategies
          </h2>
          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto">
            Guerrilla marketing, public stunts, and direct engagement tactics to recruit the highest-quality builders for THE LOCK-IN. Every activation designed for viral content and real results.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative z-10 px-4 sm:px-8 py-24 max-w-7xl mx-auto space-y-32">
        
        {/* Strategy Overview */}
        <section>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Strategic Approach</h2>
          <p className="text-gray-500 mb-12">High-impact, low-cost activations that generate content and conversions</p>
          
          <div className="grid sm:grid-cols-3 gap-6 mb-12">
            <div className="bg-red-600/10 border border-red-600/30 p-6">
              <div className="text-4xl mb-2">🎯</div>
              <h3 className="tracking-tight mb-2">Target Quality</h3>
              <p className="text-sm text-gray-400">Focus on builders, not browsers. Every activation filters for action-takers.</p>
            </div>
            <div className="bg-red-600/10 border border-red-600/30 p-6">
              <div className="text-4xl mb-2">📹</div>
              <h3 className="tracking-tight mb-2">Content First</h3>
              <p className="text-sm text-gray-400">Every activation recorded for social amplification. F2F meets digital hype.</p>
            </div>
            <div className="bg-red-600/10 border border-red-600/30 p-6">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="tracking-tight mb-2">Rapid Deployment</h3>
              <p className="text-sm text-gray-400">Guerrilla tactics. Move fast, create buzz, disappear. Repeat.</p>
            </div>
          </div>
        </section>

        {/* Activation Strategies */}
        <section ref={strategiesRef}>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">10 Activation Tactics</h2>
          <p className="text-gray-500 mb-12">Detailed execution plans for maximum on-ground impact</p>
          
          <div className="space-y-8">
            {activationStrategies.map((strategy, index) => {
              const Icon = strategy.icon;
              return (
                <div key={index} className="strategy-card bg-black border-2 border-red-600/20 hover:border-red-600/50 transition-colors">
                  <div className="p-8">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-16 h-16 bg-red-600 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl tracking-tight">{strategy.title}</h3>
                          {strategy.recordable && (
                            <span className="px-3 py-1 bg-red-600/20 border border-red-600/40 text-xs tracking-wider flex items-center gap-1">
                              <Camera className="w-3 h-3" />
                              RECORDABLE
                            </span>
                          )}
                        </div>
                        <p className="text-red-600 italic mb-3">{strategy.tagline}</p>
                        <p className="text-gray-300">{strategy.description}</p>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-red-600/20">
                      {/* Locations */}
                      <div>
                        <h4 className="text-sm tracking-wider text-red-600 mb-3">TARGET LOCATIONS</h4>
                        <ul className="space-y-2">
                          {strategy.locations.map((location, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-400">
                              <MapPin className="w-4 h-4 text-red-600 flex-shrink-0" />
                              {location}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Requirements */}
                      <div>
                        <h4 className="text-sm tracking-wider text-red-600 mb-3">REQUIREMENTS</h4>
                        <ul className="space-y-1.5">
                          {strategy.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                              <span className="text-red-600 mt-0.5">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Timeline & Content Strategy */}
                    <div className="grid md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-red-600/20">
                      <div>
                        <h4 className="text-sm tracking-wider text-red-600 mb-2">TIMELINE</h4>
                        <p className="text-sm text-gray-300">{strategy.timeline}</p>
                      </div>
                      <div>
                        <h4 className="text-sm tracking-wider text-red-600 mb-2">CONTENT STRATEGY</h4>
                        <p className="text-sm text-gray-300">{strategy.contentStrategy}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Key Locations */}
        <section ref={locationsRef}>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Priority Locations</h2>
          <p className="text-gray-500 mb-12">Strategic venues mapped for maximum builder reach</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyLocations.map((location, index) => (
              <div key={index} className="location-card bg-black border-2 border-red-600/20 p-6 hover:border-red-600/40 transition-colors">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="tracking-tight mb-1">{location.name}</h3>
                    <p className="text-xs text-gray-500">{location.address}</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-red-600 text-xs tracking-wider">WHY:</span>
                    <p className="text-gray-400 mt-1">{location.why}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-red-600/10">
                    <div>
                      <span className="text-xs text-gray-600">Capacity</span>
                      <p className="text-gray-300">{location.capacity}</p>
                    </div>
                    <div>
                      <span className="text-xs text-gray-600">Permits</span>
                      <p className="text-gray-300 text-xs">{location.permits}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-red-600/10">
                    <span className="text-xs text-gray-600">Peak Times</span>
                    <p className="text-gray-300 text-xs mt-1">{location.peakTimes}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Execution Timeline */}
        <section>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">3-Week Execution Plan</h2>
          <p className="text-gray-500 mb-12">Phased rollout for sustained momentum and media coverage</p>
          
          <div className="space-y-6">
            <div className="bg-black border-l-4 border-red-600 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="px-3 py-1 bg-red-600 text-sm tracking-wider">WEEK 1</div>
                <h3 className="tracking-tight">SHOCK & AWE</h3>
              </div>
              <p className="text-gray-400 mb-4">Launch with maximum impact. Drone drop, ground artwork, QR treasure hunt begins. Street team deployment starts.</p>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-red-600/5 border border-red-600/20 p-3">
                  <span className="text-red-600">Monday:</span> Drone drop + Ground artwork installation
                </div>
                <div className="bg-red-600/5 border border-red-600/20 p-3">
                  <span className="text-red-600">Tuesday-Friday:</span> QR hunt launch, Street team daily rotations
                </div>
              </div>
            </div>

            <div className="bg-black border-l-4 border-red-600 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="px-3 py-1 bg-red-600 text-sm tracking-wider">WEEK 2</div>
                <h3 className="tracking-tight">ENGAGEMENT & PROOF</h3>
              </div>
              <p className="text-gray-400 mb-4">Activate participation. Builder challenges, pitch battles, campus takeover day. Show the community in action.</p>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-red-600/5 border border-red-600/20 p-3">
                  <span className="text-red-600">Tuesday:</span> Campus Takeover Day
                </div>
                <div className="bg-red-600/5 border border-red-600/20 p-3">
                  <span className="text-red-600">Wed-Fri:</span> Builder Challenges, Pitch Battles, Mentorship stands
                </div>
              </div>
            </div>

            <div className="bg-black border-l-4 border-red-600 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="px-3 py-1 bg-red-600 text-sm tracking-wider">WEEK 3</div>
                <h3 className="tracking-tight">CLOSING URGENCY</h3>
              </div>
              <p className="text-gray-400 mb-4">Final push. Late-night sessions, video confessionals compilation, treasure hunt winners announced. Application deadline emphasis.</p>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-red-600/5 border border-red-600/20 p-3">
                  <span className="text-red-600">Fri-Sat:</span> Late-Night Builder Sessions (final chances)
                </div>
                <div className="bg-red-600/5 border border-red-600/20 p-3">
                  <span className="text-red-600">Sunday:</span> Application deadline + Winner announcements
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content Distribution Plan */}
        <section>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Recording & Distribution</h2>
          <p className="text-gray-500 mb-12">Turn on-ground activations into digital amplification</p>
          
          <div className="bg-black border-2 border-red-600/20 p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="tracking-tight mb-4 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-red-600" />
                  Recording Setup
                </h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Dedicated videographer for each major activation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>GoPro POV footage from street team</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Drone pilot for aerial establishing shots</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Participant consent forms for all recordings</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Same-day rough cut uploads for momentum</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="tracking-tight mb-4 flex items-center gap-2">
                  <Megaphone className="w-5 h-5 text-red-600" />
                  Distribution Strategy
                </h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Daily Instagram Stories from each activation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Weekly compilation reels for LinkedIn/FB</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Behind-the-scenes content for engagement</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Participant testimonials featured daily</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">•</span>
                    <span>Post-campaign documentary edit (3-5 min)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-red-600/20">
              <h4 className="text-sm tracking-wider text-red-600 mb-4">CONTENT THEMES FOR VIRAL POTENTIAL</h4>
              <div className="grid sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-red-600/5 border border-red-600/20 p-3 text-center">
                  <div className="text-2xl mb-1">🔥</div>
                  <div className="text-gray-400">Epic moments</div>
                </div>
                <div className="bg-red-600/5 border border-red-600/20 p-3 text-center">
                  <div className="text-2xl mb-1">😮</div>
                  <div className="text-gray-400">Shock reactions</div>
                </div>
                <div className="bg-red-600/5 border border-red-600/20 p-3 text-center">
                  <div className="text-2xl mb-1">💪</div>
                  <div className="text-gray-400">Builder prowess</div>
                </div>
                <div className="bg-red-600/5 border border-red-600/20 p-3 text-center">
                  <div className="text-2xl mb-1">❤️</div>
                  <div className="text-gray-400">Community moments</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
