import { Calendar, Clock, Users, Target, TrendingUp, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeBackground } from './ThreeBackground';

gsap.registerPlugin(ScrollTrigger);

export function TimelineAssets() {
  const phasesRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phasesRef.current) {
      const phases = phasesRef.current.querySelectorAll('.phase-item');
      phases.forEach((phase, index) => {
        gsap.fromTo(
          phase,
          { opacity: 0, x: -100, rotationY: -10 },
          {
            opacity: 1,
            x: 0,
            rotationY: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: phase,
              start: 'top 85%',
            },
          }
        );
      });
    }

    if (calendarRef.current) {
      const days = calendarRef.current.querySelectorAll('.calendar-day');
      gsap.fromTo(
        days,
        { opacity: 0, scale: 0.8, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: calendarRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  const phases = [
    {
      phase: 'Launch & Applications Open',
      week: 'Week 1',
      icon: Target,
      color: 'bg-red-900',
      tasks: [
        {
          asset: 'Official announcement',
          description: 'Full reveal of THE LOCK-IN concept, dates, application process',
          channels: ['All social media', 'Website', 'Email'],
        },
        {
          asset: 'Hero posters',
          description: 'Deploy all main promotional posters across target locations',
          channels: ['Campus', 'Maria 01', 'Startup Sauna'],
        },
        {
          asset: 'Application portal launch',
          description: 'Dedicated landing page with application form',
          channels: ['Website'],
        },
        {
          asset: 'Daily application reminders',
          description: 'Countdown posts, testimonials, FAQs',
          channels: ['Instagram Stories', 'Twitter'],
        },
        {
          asset: 'Mentor announcement',
          description: 'Reveal participating mentors to attract quality teams',
          channels: ['LinkedIn', 'Email'],
        },
      ],
    },
    {
      phase: 'Application Push & Selection',
      week: 'Week 2',
      icon: Users,
      color: 'bg-red-700',
      tasks: [
        {
          asset: 'Last 48 hours push',
          description: 'Urgent messaging, final call posters',
          channels: ['All channels'],
        },
        {
          asset: 'Applicant spotlight teasers',
          description: 'Anonymous stats about quality of applications',
          channels: ['Instagram', 'LinkedIn'],
        },
        {
          asset: 'Selection process tease',
          description: 'Behind-the-scenes of judging, build anticipation',
          channels: ['Instagram Stories'],
        },
      ],
    },
    {
      phase: 'Team Announcement',
      week: 'Week 3',
      icon: Award,
      color: 'bg-red-600',
      tasks: [
        {
          asset: 'Team announcement',
          description: 'Introduce the 3 selected teams, their ideas',
          channels: ['Instagram', 'LinkedIn', 'Twitter', 'Website'],
        },
        {
          asset: 'Team profile assets',
          description: 'Individual posts/graphics for each team',
          channels: ['All social media'],
        },
        {
          asset: 'Event countdown',
          description: 'Daily countdown to Day 1 of THE LOCK-IN',
          channels: ['Instagram Stories', 'Twitter'],
        },
        {
          asset: 'Pre-event hype',
          description: 'Behind-the-scenes prep, team interviews',
          channels: ['All channels'],
        },
      ],
    },
    {
      phase: 'THE LOCK-IN',
      week: 'Week 4',
      icon: TrendingUp,
      color: 'bg-red-600',
      tasks: [
        {
          asset: 'Daily recap posts',
          description: 'End of day summaries with stats and highlights',
          channels: ['Instagram Feed', 'LinkedIn'],
        },
        {
          asset: 'Hourly story updates',
          description: 'Real-time behind-the-scenes, team progress',
          channels: ['Instagram Stories'],
        },
        {
          asset: 'Live tweet threads',
          description: 'Play-by-play updates, quotable moments',
          channels: ['Twitter'],
        },
        {
          asset: 'Mentor visit spotlights',
          description: 'Feature mentors as they visit and advise',
          channels: ['LinkedIn', 'Instagram'],
        },
        {
          asset: 'Demo Day promotion',
          description: 'Invite public to final presentations on Day 5',
          channels: ['All channels'],
        },
        {
          asset: 'Results announcement',
          description: 'Share outcomes, metrics, learnings from each team',
          channels: ['Instagram', 'LinkedIn', 'Website'],
        },
        {
          asset: 'Documentary-style recap',
          description: '5-day highlight reel video',
          channels: ['Instagram Reels', 'YouTube', 'LinkedIn'],
        },
      ],
    },
  ];

  const contentCalendar = [
    { day: 'Day 1', morning: 'Teams arrive', afternoon: 'First customer calls', evening: 'Day 1 learnings' },
    {
      day: 'Day 2',
      morning: 'Mentor sessions',
      afternoon: 'Pivot or persevere',
      evening: 'Progress metrics',
    },
    { day: 'Day 3', morning: 'Sales push begins', afternoon: 'First revenue?', evening: 'Midpoint check' },
    {
      day: 'Day 4',
      morning: 'GTM refinement',
      afternoon: 'Final validation',
      evening: 'Prep for presentations',
    },
    { day: 'Day 5', morning: 'Final push', afternoon: 'Demo Day', evening: 'Winners announced' },
  ];

  return (
    <div className="relative bg-black text-white min-h-screen">
      <div className="absolute inset-0 opacity-15">
        <ThreeBackground variant="waves" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10" ref={sectionsRef}>
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Campaign Timeline & Content Calendar</h2>
          <p className="text-gray-500">Week-by-week execution plan with all assets and channels</p>
        </div>

        <div className="space-y-12">
          {/* Phased Timeline */}
          <section>
            <h3 className="text-2xl tracking-tight mb-8">Campaign Phases</h3>
            <div className="space-y-6" ref={phasesRef}>
              {phases.map((phase, i) => (
                <div key={i} className="border border-red-600/20 overflow-hidden phase-item">
                  <div className={`${phase.color} p-4 sm:p-6 flex items-center gap-4`}>
                    <phase.icon className="w-6 h-6 shrink-0" />
                    <div className="flex-1">
                      <h4 className="text-xl tracking-tight">{phase.phase}</h4>
                      <p className="text-sm opacity-80">{phase.week}</p>
                    </div>
                  </div>
                  <div className="bg-black p-4 sm:p-6 space-y-4">
                    {phase.tasks.map((task, j) => (
                      <div
                        key={j}
                        className="bg-red-600/5 border border-red-600/20 p-4 hover:border-red-600/40 transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3 mb-2">
                          <h5 className="tracking-tight text-red-600 sm:w-1/3">{task.asset}</h5>
                          <p className="text-sm text-gray-400 sm:w-2/3">{task.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {task.channels.map((channel, k) => (
                            <span
                              key={k}
                              className="text-xs px-2 py-1 bg-red-600/20 text-red-400 border border-red-600/30"
                            >
                              {channel}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Live Event Content Calendar */}
          <section className="bg-red-600/5 border border-red-600/20 p-6 sm:p-8" ref={calendarRef}>
            <h3 className="text-2xl tracking-tight mb-2">Live Event Content Calendar</h3>
            <p className="text-sm text-gray-500 mb-8">
              Day-by-day content themes during THE LOCK-IN (customize based on actual events)
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {contentCalendar.map((day, i) => (
                <div key={i} className="bg-black border border-red-600/30 p-4 space-y-3 calendar-day">
                  <div className="text-center pb-3 border-b border-red-600/30">
                    <div className="text-2xl tracking-tight text-red-600">{day.day}</div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div>
                      <div className="text-xs text-gray-600">Morning</div>
                      <div className="text-gray-300">{day.morning}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Afternoon</div>
                      <div className="text-gray-300">{day.afternoon}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Evening</div>
                      <div className="text-gray-300">{day.evening}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Hashtag Strategy */}
          <section>
            <h3 className="text-2xl tracking-tight mb-8">Hashtag & Engagement Strategy</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-600/5 border border-red-600/20 p-6">
                <h4 className="tracking-tight text-red-600 mb-4">Primary Hashtags</h4>
                <div className="space-y-2">
                  <div className="text-sm text-gray-300">#TheLockIn (campaign-specific)</div>
                  <div className="text-sm text-gray-300">#Aaltoes</div>
                  <div className="text-sm text-gray-300">#StartupSauna</div>
                  <div className="text-sm text-gray-300">#StartupValidation</div>
                </div>
              </div>
              <div className="bg-red-600/5 border border-red-600/20 p-6">
                <h4 className="tracking-tight text-red-600 mb-4">Secondary Hashtags</h4>
                <div className="space-y-2">
                  <div className="text-sm text-gray-300">#FinnishStartups</div>
                  <div className="text-sm text-gray-300">#StartupLife</div>
                  <div className="text-sm text-gray-300">#EntrepreneurshipEducation</div>
                  <div className="text-sm text-gray-300">#LeanStartup</div>
                </div>
              </div>
            </div>
          </section>

          {/* Engagement Tactics */}
          <section className="bg-black border border-red-600/20 p-6 sm:p-8">
            <h3 className="text-2xl tracking-tight mb-6">Engagement Tactics</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="text-red-600">Pre-Event</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>▸ Polls: "Could you do this?"</li>
                  <li>▸ Q&A sessions on Instagram</li>
                  <li>▸ Share applicant testimonials</li>
                  <li>▸ Countdown stickers</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-red-600">During Event</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>▸ Live polls on team progress</li>
                  <li>▸ Behind-the-scenes stories</li>
                  <li>▸ Quote graphics from teams</li>
                  <li>▸ Ask audience for advice</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="text-red-600">Post-Event</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>▸ Results reveal (staggered)</li>
                  <li>▸ Lessons learned series</li>
                  <li>▸ Team follow-up spotlights</li>
                  <li>▸ "Where are they now"</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Visual Content Guidelines */}
          <section>
            <h3 className="text-2xl tracking-tight mb-8">Visual Content Guidelines for Live Event</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="tracking-tight text-red-600">Photo Opportunities</h4>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Teams working late (dim lighting, intensity)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Whiteboards filled with ideas/pivots</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Mentor-team conversations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Empty coffee cups, pizza boxes (the grind)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Teams making customer calls</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Celebration moments (first sale, etc.)</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="tracking-tight text-red-600">Video Content Ideas</h4>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Time-lapse of day-to-night work</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Quick team interviews (1-min)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>"Day in the life" following one team</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Mentor wisdom snippets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Final pitch practice sessions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-600">▸</span>
                    <span>Full demo day presentations</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Partnership & Cross-Promotion */}
          <section className="bg-red-600 p-6 sm:p-8">
            <h3 className="text-2xl tracking-tight mb-6">Partnership & Cross-Promotion</h3>
            <div className="grid sm:grid-cols-3 gap-6">
              <div>
                <h4 className="tracking-tight mb-3">Media Channels</h4>
                <ul className="text-sm space-y-1 opacity-90">
                  <li>▸ Facebook, Instagram, Twitter</li>
                  <li>▸ Email Lists</li>
                  <li>▸ Youtube, Tiktok</li>
                  <li>▸ Journalists Networks</li>
                </ul>
              </div>
              <div>
                <h4 className="tracking-tight mb-3">Ecosystem Partners</h4>
                <ul className="text-sm space-y-1 opacity-90">
                  <li>▸ Other ES's  collabs</li>
                  <li>▸ Other Aalto student orgs</li>
                  <li>▸ Ecosystem organizations (Junction, Slush, etc.)</li>
                  <li>▸ Corporate innovation teams</li>
                </ul>
              </div>
              <div>
                <h4 className="tracking-tight mb-3">Alumni Network</h4>
                <ul className="text-sm space-y-1 opacity-90">
                  <li>▸ Personal messages to key alumni</li>
                  <li>▸ Alumni-specific email campaign</li>
                  <li>▸ LinkedIn posts tagging alumni</li>
                  <li>▸ Alumni testimonial videos</li>
                </ul>
              </div>
            </div>
          </section>

          
        </div>
      </div>
    </div>
  );
}