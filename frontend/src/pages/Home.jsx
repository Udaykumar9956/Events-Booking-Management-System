import Hero from "../components/UI/Hero";
import EventCard from "../components/EventCard";

export default function Home() {
  const events = [
    {
      id: 1,
      title: "Tech Summit: AI Frontiers",
      date: "12 Aug 2025",
      location: "Mumbai, India",
      description: "Dive deep into the world of Generative AI and Neural Networks with global experts.",
      status: "Tickets Available",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "The Founders Mixer",
      date: "25 Sep 2025",
      location: "Bangalore, India",
      description: "An exclusive evening for series-A founders and venture capitalists to connect.",
      status: "Limited Seats",
      category: "Business",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Neon Symphony Live",
      date: "10 Oct 2025",
      location: "Delhi, India",
      description: "An immersive audiovisual experience featuring the best of electronic music.",
      status: "Sold Out",
      category: "Entertainment",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-[#020617] min-h-screen text-slate-200 selection:bg-violet-500/30">
      <Hero />
      
      <section className="max-w-7xl mx-auto px-6 py-24">
        {/* Modern Dark Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="relative">
            <div className="absolute -left-4 top-0 w-1 h-full bg-violet-600 rounded-full shadow-[0_0_15px_rgba(139,92,246,0.5)]"></div>
            <h2 className="text-5xl font-black text-white tracking-tight mb-3">
              Upcoming <span className="text-violet-500">Experiences</span>
            </h2>
            <p className="text-slate-400 max-w-md text-lg font-medium">
              Don't just attend. Be part of the moment.
            </p>
          </div>

          <button className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-violet-500/50 text-white font-bold transition-all group">
            Browse All
            <div className="p-1 bg-violet-600 rounded-full group-hover:translate-x-1 transition-transform">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}