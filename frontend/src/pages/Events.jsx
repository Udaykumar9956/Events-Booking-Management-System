import EventCard from "../components/EventCard";

export default function Events() {
  const events = [
    {
      id: 1,
      title: "Tech Conference 2026",
      date: "12 Aug 2026",
      location: "Mumbai, India",
      description: "Join industry leaders to explore the latest trends in technology.",
      status: "Tickets Available",
      category: "Tech",
      price: "₹1,499",
      ticketsLeft: "45 Tickets Left"
    },
    {
      id: 2,
      title: "Startup Meetup",
      date: "25 Sep 2026",
      location: "Bangalore, India",
      description: "Network with founders, investors, and innovators.",
      status: "Limited Seats",
      category: "Business",
      price: "₹799",
      ticketsLeft: "Last 5 Seats"
    },
    {
      id: 3,
      title: "Music Night Live",
      date: "10 Oct 2026",
      location: "Delhi, India",
      description: "Experience an unforgettable night of live music.",
      status: "Sold Out",
      category: "Music",
      price: "₹2,499",
      ticketsLeft: "Sold Out"
    },
    {
      id: 4,
      title: "AI & ML Workshop",
      date: "05 Nov 2026",
      location: "Hyderabad, India",
      description: "Hands-on workshop on Artificial Intelligence and ML.",
      status: "Tickets Available",
      category: "Workshop",
      price: "₹999",
      ticketsLeft: "12 Tickets Left"
    },
  ];

  return (
    <section className="bg-[#020617] min-h-screen text-slate-300 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-violet-600/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">

        {/* Page Header */}
        <div className="mb-16">
          <span className="text-violet-500 font-black text-xs uppercase tracking-[0.3em] mb-4 block">
            Discovery Engine
          </span>
          <h1 className="text-5xl font-black text-white tracking-tight">
            Explore All <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Events</span>
          </h1>
          <p className="text-slate-500 mt-4 text-lg font-medium max-w-xl">
            Filter through hundreds of live experiences and secure your spot instantly.
          </p>
        </div>

        {/* Premium Filter Bar */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-4 backdrop-blur-md flex flex-col md:flex-row gap-6 items-center justify-between mb-12 shadow-2xl">
          <div className="flex flex-wrap gap-2 px-2">
            {["All", "Tech", "Music", "Workshop", "Business"].map((cat) => (
              <button 
                key={cat}
                className={`px-6 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all
                ${cat === "All" 
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20" 
                  : "bg-transparent text-slate-500 hover:bg-white/5 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input Placeholder (UI) */}
          <div className="w-full md:w-72 relative px-2">
            <input 
              type="text" 
              placeholder="Search by city..." 
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-5 py-3 text-xs text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700"
            />
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* Load More Placeholder */}
        <div className="mt-20 text-center">
           <button className="px-10 py-4 rounded-2xl border border-white/10 text-slate-400 font-black text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              Load More Events
           </button>
        </div>

      </div>
    </section>
  );
}