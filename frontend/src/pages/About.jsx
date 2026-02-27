export default function About() {
  const features = [
    { title: "One-Click Booking", desc: "Seamless checkout process designed for high-conversion ticket sales." },
    { title: "Secure Ticketing", desc: "Encrypted QR codes and reliable data handling for entry management." },
    { title: "Global Scale", desc: "Built to handle everything from local meetups to stadium-sized concerts." },
    { title: "Live Analytics", desc: "Real-time updates for organizers on ticket sales and attendee check-ins." },
  ];

  return (
    <section className="bg-[#020617] min-h-screen text-slate-300 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 py-24">
        
        {/* Page Header */}
        <div className="mb-20 text-center relative">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold uppercase tracking-widest">
            Our Infrastructure
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
              Event Management
            </span>
          </h1>
          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto font-medium">
            We’ve built a robust ecosystem where discovery meets effortless booking. 
            From organizers to attendees, we bridge the gap with cutting-edge tech.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-white">
              Redefining how the <br /> world gathers.
            </h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              We provide a centralized booking engine where users can explore trending events, 
              organizers can scale their registrations, and the entire process is handled 
              with enterprise-grade security.
            </p>
            <div className="pt-4">
               <button className="px-8 py-3 bg-violet-600 hover:bg-violet-500 text-white font-black rounded-2xl transition-all shadow-lg shadow-violet-600/20">
                 Explore Our API
               </button>
            </div>
          </div>

          {/* Mission Glass Card */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-slate-900 border border-white/10 rounded-[2.5rem] p-10 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-sm italic">M</span>
                Our Mission
              </h3>
              <p className="text-slate-400 leading-relaxed font-medium">
                To empower communities by making event discovery and ticket booking 
                as simple as a single tap. We believe technology should get out of the 
                way so the experience can take center stage.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Grid */}
        <div className="mb-32">
          <h2 className="text-3xl font-black text-white mb-12 text-center tracking-tight">
            Engineered for <span className="text-violet-500 text-italic">Performance</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:border-violet-500/50 transition-all duration-300 group">
                <div className="w-12 h-12 bg-violet-600/20 rounded-2xl mb-6 flex items-center justify-center text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition-all">
                   <span className="font-black">0{i+1}</span>
                </div>
                <h4 className="text-lg font-bold text-white mb-3 tracking-tight">
                  {f.title}
                </h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section with Glassmorphism */}
        <div className="relative overflow-hidden bg-gradient-to-br from-violet-600/20 to-fuchsia-600/5 border border-white/10 rounded-[3rem] p-12 backdrop-blur-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 text-center relative z-10">
            <div>
              <h3 className="text-5xl font-black text-white mb-2">500+</h3>
              <p className="text-violet-400 font-bold uppercase tracking-widest text-[10px]">Events Hosted</p>
            </div>
            <div className="border-x border-white/10">
              <h3 className="text-5xl font-black text-white mb-2">120k+</h3>
              <p className="text-violet-400 font-bold uppercase tracking-widest text-[10px]">Tickets Sold</p>
            </div>
            <div>
              <h3 className="text-5xl font-black text-white mb-2">99.9%</h3>
              <p className="text-violet-400 font-bold uppercase tracking-widest text-[10px]">Uptime Rate</p>
            </div>
          </div>
          {/* Decorative Internal Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        </div>

      </div>
    </section>
  );
}