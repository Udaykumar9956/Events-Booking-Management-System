export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#020617] text-slate-400 border-t border-white/5 relative overflow-hidden">
      {/* Subtle Glow Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">

          {/* Brand & Mission (Takes 4 columns) */}
          <div className="md:col-span-4 space-y-6">
            <h3 className="text-2xl font-black text-white tracking-tighter flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center text-sm italic">Friends</span>
              EVENTS<span className="text-violet-500">Booking</span>
            </h3>
            <p className="text-sm leading-relaxed font-medium text-slate-500 max-w-xs">
              The next-generation booking engine for high-impact experiences. Discover, manage, and secure your entry to global events with a single tap.
            </p>
            {/* Social Icons Placeholder */}
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-violet-500 transition-colors cursor-pointer">
                   <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Links (2 columns each) */}
          <div className="md:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Platform</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="/" className="hover:text-violet-400 transition-colors">Home</a></li>
              <li><a href="/events" className="hover:text-violet-400 transition-colors">Explore Events</a></li>
              <li><a href="/about" className="hover:text-violet-400 transition-colors">About</a></li>
              <li><a href="/contact" className="hover:text-violet-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Legal/Support (2 columns each) */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Support & Legal</h4>
            <ul className="space-y-4 text-sm font-bold">
              <li><a href="#" className="hover:text-violet-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-violet-400 transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          {/* Direct Contact (3 columns) */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">HQ Operations</h4>
            <div className="space-y-4 text-sm font-medium">
              <p className="flex items-center gap-3">
                 <span className="w-1 h-1 rounded-full bg-violet-500"></span>
                 support@friendseventsbooking.com
              </p>
              <p className="flex items-center gap-3">
                 <span className="w-1 h-1 rounded-full bg-violet-500"></span>
                 +91 7780563408
              </p>
              <p className="flex items-center gap-3">
                 <span className="w-1 h-1 rounded-full bg-violet-500"></span>
                 Hyderabad, India
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
            © {currentYear} Friends EVENTS booking INFRASTRUCTURE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
             <span className="text-emerald-500 italic">● System Status: Online</span>
             <span>Version 2.0.4</span>
          </div>
        </div>

      </div>
    </footer>
  );
}