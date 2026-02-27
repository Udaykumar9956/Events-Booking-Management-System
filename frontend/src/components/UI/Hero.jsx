import EventCard from "../EventCard";

export default function Hero() {
  const event = {
    id: 1,
    title: "Global Tech Summit 2026",
    date: "24 March 2026",
    location: "Convention Center, Mumbai",
    description: "The ultimate gathering for innovators and tech enthusiasts.",
    status: "Tickets Available",
    category: "Technology"
  };

  return (
    <section className="relative bg-[#020617] pt-32 pb-20 overflow-hidden border-b border-white/5">
      {/* Visual Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Search & CTA */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              42 Events Live This Week
            </div>

            <h1 className="text-6xl lg:text-7xl font-black text-white leading-none tracking-tight">
              Book Your Next <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400">
                Experience.
              </span>
            </h1>

            <p className="text-slate-400 text-lg font-medium max-w-lg leading-relaxed">
              Discover, manage, and book tickets for the most exclusive events. From tech conferences to live concerts, we handle the details.
            </p>

            {/* Booking Search Bar */}
            <div className="max-w-xl bg-white/5 border border-white/10 p-2 rounded-[2rem] backdrop-blur-xl flex flex-col md:flex-row items-center gap-2 shadow-2xl">
              <div className="flex-1 px-4 py-3 text-white text-sm font-medium opacity-60">
                Search events, cities, or categories...
              </div>
              <button className="w-full md:w-auto bg-violet-600 hover:bg-violet-500 text-white px-8 py-3 rounded-[1.5rem] font-bold text-sm transition-all shadow-lg shadow-violet-600/20">
                Find Tickets
              </button>
            </div>
          </div>

          {/* Right: Featured Preview */}
          <div className="relative flex justify-center lg:justify-end">
            {/* Live Booking Pulse */}
            <div className="absolute -top-10 left-0 bg-slate-900 border border-white/10 p-4 rounded-3xl shadow-2xl z-20 hidden md:block animate-bounce">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-xs font-bold font-mono">
                  +1
                </div>
                <p className="text-white text-[10px] font-bold uppercase tracking-tighter">New Ticket Booked</p>
              </div>
            </div>

            {/* Preview Card */}
            <div className="w-full max-w-[380px] transform rotate-2 hover:rotate-0 transition-all duration-700">
               <div className="bg-slate-900 border border-white/10 p-6 rounded-[2.5rem] shadow-2xl">
                  <div className="h-40 bg-violet-600/20 rounded-2xl mb-4 flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-violet-600 to-indigo-900 opacity-60"></div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                  <p className="text-slate-400 text-xs mb-4">{event.date} • {event.location}</p>
                  <button className="w-full py-3 bg-white text-black font-black text-xs rounded-xl hover:bg-violet-500 hover:text-white transition-all">
                    GET TICKETS
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}