import { Target, Users, Megaphone, Calendar, Award, Clock } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeBackground } from './ThreeBackground';
import { AnimatedText } from './AnimatedText';

gsap.registerPlugin(ScrollTrigger);

export function CampaignOverview() {
  const objectivesRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    // Animate objectives cards
    if (objectivesRef.current) {
      const cards = objectivesRef.current.querySelectorAll('.objective-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 100, rotationX: -15 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: objectivesRef.current,
            start: 'top 80%',
          },
        }
      );
    }

    // Animate timeline items
    if (timelineRef.current) {
      const items = timelineRef.current.querySelectorAll('.timeline-item');
      gsap.fromTo(
        items,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  const objectives = [
    {
      icon: Target,
      title: 'High-Quality Applications',
      description: 'Attract ambitious teams with validated ideas ready for intensive market testing',
      tactics: [
        'Emphasize prestige and selection process (exclusivity)',
        'Highlight access to top mentors and Aaltoes ecosystem',
        'Showcase past success stories from similar programs',
        'Personal outreach to promising teams in the community',
      ],
    },
    {
      icon: Megaphone,
      title: 'Public Awareness',
      description: 'Position as the year\'s marquee event - a publicity stunt that sets the tone',
      tactics: [
        'Live updates during the 5 days (behind-the-scenes content)',
        'Public showcase/demo day at the end',
        'Media partnerships with startup publications',
        'Countdown campaign building anticipation',
      ],
    },
    {
      icon: Users,
      title: 'Mentor & Alumni Engagement',
      description: 'Rally the ecosystem to support and witness the intensity firsthand',
      tactics: [
        'VIP "visiting hours" for mentors and alumni',
        'Exclusive mentor appreciation event',
        'Real-time slack/discord updates with mentor call-outs',
        'Alumni testimonials about impact of mentorship',
      ],
    },
  ];

  const timeline = [
    { week: 'Week 1', phase: 'Launch & Applications Open', action: 'Teaser campaign, reveal concept, open applications' },
    { week: 'Week 2', phase: 'Application Push & Selection', action: 'Full promotional push, close applications, select teams' },
    { week: 'Week 3', phase: 'Team Announcement', action: 'Introduce the 3 teams, their ideas, build hype' },
    { week: 'Week 4', phase: 'THE LOCK-IN', action: 'Live coverage, daily updates, Demo Day' },
  ];

  const brandElements = [
    {
      element: 'Color Palette',
      details: 'Black (#000000), Red (#DC2626), White (#FFFFFF), Gray accents',
    },
    {
      element: 'Typography',
      details: 'Bold, condensed typefaces. ALL CAPS for headlines. High contrast.',
    },
    {
      element: 'Imagery',
      details: 'Dark, intense, behind-the-scenes. Show the grind, not the glamour.',
    },
    {
      element: 'Tone of Voice',
      details: 'Direct. No BS. Intense but not aggressive. Urgent but professional.',
    },
    {
      element: 'Key Phrases',
      details: '"Prove it." "No excuses." "Real validation." "5 days to market."',
    },
  ];

  return (
    <div className="relative bg-black text-white min-h-screen">
      <div className="absolute inset-0 opacity-20">
        <ThreeBackground variant="waves" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Campaign Strategy */}
        <section>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Campaign Strategy</h2>
          <p className="text-gray-500 mb-12">Three-pronged approach to maximize impact</p>
          <div className="grid md:grid-cols-3 gap-8" ref={objectivesRef}>
            {objectives.map((obj) => (
              <div key={obj.title} className="bg-red-600/5 border border-red-600/20 p-6 space-y-4 objective-card">
                <obj.icon className="w-8 h-8 text-red-600" />
                <h3 className="text-xl tracking-tight">{obj.title}</h3>
                <p className="text-sm text-gray-400">{obj.description}</p>
                <ul className="space-y-2">
                  {obj.tactics.map((tactic, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start">
                      <span className="text-red-600 mr-2">▸</span>
                      <span>{tactic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Campaign Timeline</h2>
          <p className="text-gray-500 mb-12">4-week intensive campaign from launch to Lock-In</p>
          <div className="space-y-4" ref={timelineRef}>
            {timeline.map((item, i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-black border border-red-600/20 hover:border-red-600/40 transition-colors timeline-item"
              >
                <div className="flex items-center gap-4 sm:w-1/4">
                  <div className="w-8 h-8 bg-red-600 flex items-center justify-center text-xs shrink-0">
                    {i + 1}
                  </div>
                  <div className="text-sm text-gray-500">{item.week}</div>
                </div>
                <div className="sm:w-1/4">
                  <div className="text-red-600 tracking-tight">{item.phase}</div>
                </div>
                <div className="sm:w-1/2 text-sm text-gray-400">{item.action}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Key Messages */}
        <section className="bg-red-600 p-8 sm:p-12">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-8">Key Messages by Audience</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="tracking-tight mb-3">For Applicants</h3>
              <p className="text-sm text-red-100">
                "This isn't another hackathon. This is where ideas meet reality. 5 days of pure validation.
                Prove your concept can survive in the market or pivot fast. Elite mentorship. Zero fluff."
              </p>
            </div>
            <div>
              <h3 className="tracking-tight mb-3">For General Public</h3>
              <p className="text-sm text-red-100">
                "Watch 3 teams lock themselves in for 5 days. No sleep. No excuses. Real startups being built
                in real-time. This is how ideas become businesses."
              </p>
            </div>
            <div>
              <h3 className="tracking-tight mb-3">For Mentors & Alumni</h3>
              <p className="text-sm text-red-100">
                "Your expertise. 5 intense days. 3 teams who will actually listen. Come witness or guide the
                most focused validation sprint of the year. Your impact matters."
              </p>
            </div>
          </div>
        </section>

        {/* Distribution Channels */}
        <section>
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Distribution Channels</h2>
          <p className="text-gray-500 mb-12">Multi-channel approach for maximum reach across the ecosystem</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Telegram Channels */}
            <div className="bg-black border-2 border-red-600/30 p-6 hover:border-red-600/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 flex items-center justify-center">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="tracking-tight">Telegram Channels</h3>
                  <p className="text-xs text-gray-500">40+ communities</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Student Communities: Aaltoes, Build It, Dash</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">International Groups: ESN, Aalto International</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Technical Guilds: TiK, AaltoAI, Data Guild</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Housing & Social: JMT11, Otaniemi, AS</span>
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div className="bg-black border-2 border-red-600/30 p-6 hover:border-red-600/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="tracking-tight">Social Media</h3>
                  <p className="text-xs text-gray-500">Multi-platform</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">LinkedIn: Aaltoes, IDBM Alumni</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Instagram: Posts + Stories</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Facebook & Twitter: Aaltoes Channels</span>
                </li>
              </ul>
            </div>

            {/* Event Platforms */}
            <div className="bg-black border-2 border-red-600/30 p-6 hover:border-red-600/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="tracking-tight">Event Platforms</h3>
                  <p className="text-xs text-gray-500">Digital listings</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">kide.app & Eventbrite: Event Listings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Helsinki & Espoo: City Event Calendars</span>
                </li>
              </ul>
            </div>

            {/* Aalto Newsletters */}
            <div className="bg-black border-2 border-red-600/30 p-6 hover:border-red-600/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 flex items-center justify-center">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="tracking-tight">Aalto Newsletters</h3>
                  <p className="text-xs text-gray-500">Direct reach</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">KY Newsletter</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">CS Department</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">AYY Newsletter</span>
                </li>
              </ul>
            </div>

            {/* Ecosystem Partners */}
            <div className="bg-black border-2 border-red-600/30 p-6 hover:border-red-600/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="tracking-tight">Ecosystem Partners</h3>
                  <p className="text-xs text-gray-500">Network amplification</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Startup Refugees</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">XR Center Helsinki</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Slush Network</span>
                </li>
              </ul>
            </div>

            {/* Physical Presence */}
            <div className="bg-black border-2 border-red-600/30 p-6 hover:border-red-600/50 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-600 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="tracking-tight">Physical Presence</h3>
                  <p className="text-xs text-gray-500">Print materials</p>
                </div>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Startup Sauna: A2/A3 Posters</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Aalto Campus: High-traffic Areas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span className="text-gray-400">Maria 01: Community Boards</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-red-600/5 border border-red-600/20 p-4">
              <div className="text-red-600 mb-2">📱 Telegram Reach</div>
              <div className="text-gray-400">40+ communities including Aaltoes actives, international students, technical guilds, and housing groups</div>
            </div>
            <div className="bg-red-600/5 border border-red-600/20 p-4">
              <div className="text-red-600 mb-2">🎯 Target Precision</div>
              <div className="text-gray-400">Segmented approach across student communities, alumni networks, and ecosystem partners</div>
            </div>
            <div className="bg-red-600/5 border border-red-600/20 p-4">
              <div className="text-red-600 mb-2">🌐 Total Coverage</div>
              <div className="text-gray-400">Digital + Physical + Ecosystem = Maximum visibility across all touchpoints</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}