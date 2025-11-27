import { Instagram, Linkedin, Twitter, Download } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeBackground } from './ThreeBackground';

gsap.registerPlugin(ScrollTrigger);

export function SocialMediaAssets() {
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionsRef.current) return;

    const cards = sectionsRef.current.querySelectorAll('.social-card');
    
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50, rotationX: -10 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
          },
        }
      );
    });
  }, []);

  return (
    <div className="relative bg-black text-white min-h-screen">
      <div className="absolute inset-0 opacity-15">
        <ThreeBackground variant="waves" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10" ref={sectionsRef}>
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl tracking-tight mb-2">Social Media Assets</h2>
          <p className="text-gray-500">Platform-optimized content for Instagram, LinkedIn, and Twitter/X</p>
        </div>

        <div className="space-y-16">
          {/* Instagram Posts */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Instagram className="w-6 h-6 text-red-600" />
              <h3 className="text-2xl tracking-tight">Instagram Posts</h3>
              <span className="text-sm text-gray-500">1080 × 1080 px</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Announcement Post */}
              <div className="space-y-3">
                <div className="aspect-square bg-black border-2 border-red-600 relative overflow-hidden social-card">
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    <div>
                      <div className="text-xs tracking-[0.25em] text-red-600 mb-4 uppercase" style={{ fontWeight: 600 }}>
                        NEW PROGRAM ALERT
                      </div>
                      <h3 
                        className="text-4xl tracking-tighter leading-none"
                        style={{
                          fontWeight: 900,
                          letterSpacing: '-0.04em',
                          textShadow: '3px 3px 0 rgba(220, 38, 38, 0.3)',
                          textTransform: 'uppercase'
                        }}
                      >
                        THE<br />LOCK-IN
                      </h3>
                    </div>
                    <div>
                      <div className="text-red-600 text-xl tracking-tight mb-3" style={{ fontWeight: 800 }}>
                        5 DAYS • 3 TEAMS • PROVE IT
                      </div>
                      <p className="text-sm text-gray-400 mb-4">
                        The most intense startup validation sprint. Applications open soon. 🔒
                      </p>
                      <div className="text-xs text-gray-600">#TheLockIn #Aaltoes</div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Announcement Post</div>
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600/10 border border-red-600/30 hover:bg-red-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>

              {/* Team Spotlight Template */}
              <div className="space-y-3 social-card">
                <div className="aspect-square bg-black border-2 border-red-600 relative overflow-hidden">
                  <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 right-0 bg-red-600 px-6 py-3">
                      <div className="text-xs tracking-widest">MEET THE TEAM</div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-4 px-8">
                        <div className="w-24 h-24 mx-auto bg-gray-800 rounded-full border-2 border-red-600"></div>
                        <div>
                          <div className="text-2xl tracking-tight mb-2">[TEAM NAME]</div>
                          <div className="text-sm text-gray-400 mb-4">[ONE-LINE IDEA]</div>
                        </div>
                        <div className="text-xs text-gray-600">
                          Follow their journey<br />Day 1-5 at Startup Sauna
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 px-6 py-3 bg-black/80">
                      <div className="text-xs">#TheLockIn Day [X]</div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Team Spotlight (Template)</div>
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600/10 border border-red-600/30 hover:bg-red-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>

              {/* Daily Update Template */}
              <div className="space-y-3 social-card">
                <div className="aspect-square bg-red-600 relative overflow-hidden">
                  <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center">
                    <div className="text-xs tracking-widest mb-4 opacity-80">THE LOCK-IN</div>
                    <div className="text-8xl tracking-tighter leading-none mb-4">2</div>
                    <div className="text-xl tracking-tight mb-8">DAYS IN</div>
                    <div className="space-y-2 text-sm">
                      <div>✓ 47 customer calls</div>
                      <div>✓ 3 pivots</div>
                      <div>✓ $2.3K in pre-sales</div>
                      <div>✓ Zero sleep</div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Daily Update (Template)</div>
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600/10 border border-red-600/30 hover:bg-red-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </section>

          {/* Instagram Stories */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Instagram className="w-6 h-6 text-red-600" />
              <h3 className="text-2xl tracking-tight">Instagram Stories</h3>
              <span className="text-sm text-gray-500">1080 × 1920 px</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Countdown Story */}
              <div className="space-y-3 social-card">
                <div className="aspect-[9/16] bg-black border border-red-600 relative overflow-hidden">
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div className="text-xs tracking-widest text-red-600">THE LOCK-IN</div>
                    <div className="text-center">
                      <div className="text-7xl tracking-tighter leading-none text-red-600 mb-3">3</div>
                      <div className="text-xl tracking-tight">DAYS UNTIL<br/>APPLICATIONS CLOSE</div>
                    </div>
                    <div className="text-center">
                      <div className="inline-block px-6 py-3 bg-red-600 text-sm tracking-wider">
                        SWIPE UP TO APPLY
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Countdown Story</div>
              </div>

              {/* Behind the Scenes */}
              <div className="space-y-3 social-card">
                <div className="aspect-[9/16] bg-gradient-to-b from-black to-red-950 border border-red-600 relative overflow-hidden">
                  <div className="absolute top-6 left-6 right-6">
                    <div className="flex items-center gap-2 text-xs">
                      <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                      <span>LIVE from Startup Sauna</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center px-6">
                      <div className="text-sm text-gray-400 mb-2">Day 3 • 2:47 AM</div>
                      <p className="text-lg">Team Alpha just landed their first paying customer 🔥</p>
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-xs text-gray-500 text-center">#TheLockIn</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Live Update Story</div>
              </div>

              {/* Q&A Template */}
              <div className="space-y-3 social-card">
                <div className="aspect-[9/16] bg-red-600 border border-red-600 relative overflow-hidden">
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    <div>
                      <div className="text-xs tracking-widest mb-6 opacity-80">THE LOCK-IN</div>
                      <h3 className="text-3xl tracking-tighter leading-tight mb-4">
                        Got questions about the program?
                      </h3>
                      <p className="text-sm opacity-90">
                        Ask us anything about applications, requirements, or what to expect.
                      </p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded text-center">
                      <div className="text-sm tracking-wider">ASK A QUESTION</div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Q&A Story</div>
              </div>

              {/* Poll Template */}
              <div className="space-y-3 social-card">
                <div className="aspect-[9/16] bg-black border border-red-600 relative overflow-hidden">
                  <div className="absolute inset-0 p-6 flex flex-col justify-center">
                    <div className="text-xs tracking-widest text-red-600 mb-6 text-center">
                      THE LOCK-IN
                    </div>
                    <div className="text-xl tracking-tight text-center mb-8">
                      Could you do 5 days<br />locked in?
                    </div>
                    <div className="space-y-3">
                      <div className="bg-gray-900 p-4 text-center border border-gray-800">
                        YES, BRING IT ON 🔥
                      </div>
                      <div className="bg-gray-900 p-4 text-center border border-gray-800">
                        NO, TOO INTENSE 😅
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Poll Story</div>
              </div>
            </div>
          </section>

          {/* LinkedIn Posts */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Linkedin className="w-6 h-6 text-red-600" />
              <h3 className="text-2xl tracking-tight">LinkedIn Posts</h3>
              <span className="text-sm text-gray-500">1200 × 627 px</span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Professional Announcement */}
              <div className="space-y-3 social-card">
                <div className="aspect-[1200/627] bg-black border-2 border-red-600 relative overflow-hidden">
                  <div className="absolute inset-0 p-8 flex items-center">
                    <div className="w-1/2">
                      <div className="text-xs tracking-widest text-red-600 mb-3">
                        AALTOES LAUNCHES
                      </div>
                      <h3 className="text-3xl sm:text-4xl tracking-tighter leading-none mb-4">
                        THE LOCK-IN
                      </h3>
                      <p className="text-sm text-gray-400 mb-4">
                        A 5-day intensive startup validation program at Startup Sauna
                      </p>
                      <div className="text-xs text-gray-600">Applications open • Limited to 3 teams</div>
                    </div>
                    <div className="w-1/2 flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <div>
                          <div className="text-5xl text-red-600 tracking-tighter">5</div>
                          <div className="text-xs text-gray-500">Days</div>
                        </div>
                        <div className="text-red-600">×</div>
                        <div>
                          <div className="text-5xl text-red-600 tracking-tighter">3</div>
                          <div className="text-xs text-gray-500">Teams</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Program Announcement</div>
                <div className="p-4 bg-red-600/5 border border-red-600/20 text-sm text-gray-300">
                  <p className="mb-3">
                    <strong className="text-white">Suggested Copy:</strong>
                  </p>
                  <p className="mb-2">
                    We're launching THE LOCK-IN – a 5-day intensive validation program where 3 selected teams
                    lock themselves in at Startup Sauna to validate their ideas through real customer
                    conversations, actual sales, and concrete GTM execution.
                  </p>
                  <p className="mb-2">
                    This isn't theory. It's not another workshop. It's 120 hours of pure execution with access
                    to our ecosystem's top mentors and alumni.
                  </p>
                  <p>
                    Applications open [DATE]. Think you have what it takes? 🔒
                  </p>
                </div>
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600/10 border border-red-600/30 hover:bg-red-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  Export Asset + Copy
                </button>
              </div>

              {/* Mentor Call */}
              <div className="space-y-3 social-card">
                <div className="aspect-[1200/627] bg-red-600 relative overflow-hidden">
                  <div className="absolute inset-0 p-8 flex flex-col justify-center text-center">
                    <div className="text-xs tracking-widest mb-4 opacity-80">CALLING MENTORS & ALUMNI</div>
                    <h3 className="text-3xl sm:text-4xl tracking-tighter leading-none mb-6">
                      YOUR EXPERTISE<br />CAN SHAPE 3 STARTUPS<br />IN 5 DAYS
                    </h3>
                    <p className="text-sm max-w-lg mx-auto mb-6">
                      Join us at THE LOCK-IN. Guide teams through intensive validation. Make an impact when it
                      matters most.
                    </p>
                    <div className="text-xs opacity-80">AALTOES.COM/LOCKIN</div>
                  </div>
                </div>
                <div className="text-xs text-gray-500">Mentor Recruitment</div>
                <div className="p-4 bg-red-600/5 border border-red-600/20 text-sm text-gray-300">
                  <p className="mb-3">
                    <strong className="text-white">Suggested Copy:</strong>
                  </p>
                  <p className="mb-2">
                    To our incredible ecosystem of mentors and alumni: We need you for THE LOCK-IN.
                  </p>
                  <p className="mb-2">
                    3 teams. 5 days. They'll be pushing their ideas to the limit at Startup Sauna. Your
                    guidance during these critical moments could be the difference between validation and
                    failure.
                  </p>
                  <p>
                    Whether you can commit to mentor sessions or just want to visit and share insights, every
                    contribution counts. Interested? Let's talk. 🎯
                  </p>
                </div>
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600/10 border border-red-600/30 hover:bg-red-600 transition-colors text-sm">
                  <Download className="w-4 h-4" />
                  Export Asset + Copy
                </button>
              </div>
            </div>
          </section>

          {/* Twitter/X Posts */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Twitter className="w-6 h-6 text-red-600" />
              <h3 className="text-2xl tracking-tight">Twitter/X Posts</h3>
              <span className="text-sm text-gray-500">1200 × 675 px</span>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Launch Tweet */}
                <div className="space-y-3 social-card">
                  <div className="aspect-video bg-black border-2 border-red-600 relative overflow-hidden">
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                      <div className="text-xs tracking-widest text-red-600 mb-3">NEW FROM @AALTOES</div>
                      <h3 className="text-3xl sm:text-4xl tracking-tighter leading-none mb-4">
                        THE LOCK-IN
                      </h3>
                      <div className="space-y-1 text-red-600">
                        <div>5 DAYS</div>
                        <div>3 TEAMS</div>
                        <div>PROVE IT</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-red-600/5 border border-red-600/20">
                    <p className="text-sm text-gray-300 mb-2">
                      <strong className="text-white">Tweet:</strong>
                    </p>
                    <p className="text-sm text-gray-400">
                      Introducing THE LOCK-IN 🔒<br />
                      <br />
                      5 days at Startup Sauna<br />
                      3 teams<br />
                      Real validation, real sales, real GTM<br />
                      <br />
                      Applications opening soon.<br />
                      <br />
                      This is not a hackathon. This is where ideas meet reality.<br />
                      <br />
                      #TheLockIn
                    </p>
                  </div>
                </div>

                {/* Live Thread Opener */}
                <div className="space-y-3 social-card">
                  <div className="aspect-video bg-gradient-to-br from-red-600 to-red-900 relative overflow-hidden">
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                        <div className="text-xs tracking-widest">LIVE THREAD</div>
                      </div>
                      <h3 className="text-3xl tracking-tighter leading-none mb-3">
                        DAY 1<br />HAS BEGUN
                      </h3>
                      <p className="text-sm opacity-90">
                        Follow along as 3 teams validate<br />their ideas in real-time
                      </p>
                    </div>
                  </div>
                  <div className="p-4 bg-red-600/5 border border-red-600/20">
                    <p className="text-sm text-gray-300 mb-2">
                      <strong className="text-white">Tweet:</strong>
                    </p>
                    <p className="text-sm text-gray-400">
                      🧵 THE LOCK-IN: DAY 1<br />
                      <br />
                      3 teams just locked themselves in @StartupSauna for 5 days.<br />
                      <br />
                      The goal? Validate their startup ideas through real customer conversations, actual sales,
                      and concrete GTM.<br />
                      <br />
                      Follow this thread for live updates. It's going to be intense. 🔥<br />
                      <br />
                      #TheLockIn
                    </p>
                  </div>
                </div>
              </div>

              {/* Tweet Templates */}
              <div className="bg-red-600/5 border border-red-600/20 p-6 space-y-4">
                <h4 className="tracking-tight text-red-600">Quick Tweet Templates</h4>
                <div className="space-y-4">
                  <div className="p-3 bg-black border border-gray-800">
                    <p className="text-xs text-gray-500 mb-1">Teaser:</p>
                    <p className="text-sm text-gray-300">
                      Something intense is coming to @StartupSauna.<br />
                      5 days. 3 teams. No BS.<br />
                      Stay tuned. 🔒
                    </p>
                  </div>
                  <div className="p-3 bg-black border border-gray-800">
                    <p className="text-xs text-gray-500 mb-1">Application Reminder:</p>
                    <p className="text-sm text-gray-300">
                      THE LOCK-IN applications close in 48 hours.<br />
                      <br />
                      Do you have:<br />
                      ✓ An idea to validate<br />
                      ✓ A committed team<br />
                      ✓ 5 days to give it everything<br />
                      <br />
                      Apply: [LINK]<br />
                      #TheLockIn
                    </p>
                  </div>
                  <div className="p-3 bg-black border border-gray-800">
                    <p className="text-xs text-gray-500 mb-1">Live Update:</p>
                    <p className="text-sm text-gray-300">
                      THE LOCK-IN • Day 3 • 11:34 PM<br />
                      <br />
                      Team Beta just pivoted their entire go-to-market strategy after 27 customer calls today.<br />
                      <br />
                      This is what real validation looks like. 🔥<br />
                      #TheLockIn
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}