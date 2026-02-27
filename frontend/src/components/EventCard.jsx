import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  const isSoldOut = event.status === "Sold Out";
  const isLimited = event.status === "Limited Seats";

  return (
    <div className="group relative bg-slate-900/40 backdrop-blur-sm rounded-[2.5rem] border border-white/5 hover:border-violet-500/40 hover:bg-slate-900/60 transition-all duration-500 flex flex-col h-full overflow-hidden">
      
      {/* Dynamic Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Image Section */}
      <div className="relative h-64 m-3 overflow-hidden rounded-[2rem]">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
        />
        <div className="absolute bottom-4 left-4">
          <span className="px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 text-white text-[11px] font-bold uppercase tracking-[0.2em]">
            {event.category}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-8 pb-8 pt-4 flex flex-col flex-grow relative z-10">
        <h3 className="text-2xl font-bold text-white group-hover:text-violet-400 transition-colors duration-300 mb-2">
          {event.title}
        </h3>

        <div className="flex items-center gap-2 text-slate-400 font-medium text-sm mb-4">
          <span className="text-violet-500">◈</span> {event.date} • {event.location}
        </div>

        <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 mb-8 italic">
          "{event.description}"
        </p>

        {/* New Action Bar */}
        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Status</span>
            <span className={`text-sm font-black ${
              isSoldOut ? 'text-rose-500' : isLimited ? 'text-amber-400' : 'text-emerald-400'
            }`}>
              {event.status.toUpperCase()}
            </span>
          </div>

          <Link
            to={`/event/${event.id}`}
            className={`px-6 py-3 rounded-2xl text-sm font-black transition-all ${
              isSoldOut 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-white/5' 
              : 'bg-violet-600 text-white hover:bg-white hover:text-black shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-white/20'
            }`}
          >
            {isSoldOut ? 'Closed' : 'Get Tickets'}
          </Link>
        </div>
      </div>
    </div>
  );
}