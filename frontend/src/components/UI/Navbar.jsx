import { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const role = isAuthenticated ? user?.role : "guest";

  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const showMyBookings = role === "user" || role === "organizer";
  const showDashboard = role === "organizer" || role === "admin";
  const dashboardPath = role === "admin" ? "/admin/dashboard" : "/dashboard";

  const renderAuthLinks = (isMobile = false) => {
    const btnBase = "px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300";
    const primaryBtn = "bg-violet-600 text-white hover:bg-violet-500 shadow-lg shadow-violet-600/20";
    const outlineBtn = "border border-white/10 text-white hover:bg-white/5 hover:border-white/20";
    const btnMobile = "w-full text-center py-4";

    if (!isAuthenticated) {
      return (
        <div className={`flex ${isMobile ? 'flex-col space-y-3 pt-4' : 'items-center space-x-3'}`}>
          <Link to="/auth/login" className={`${btnBase} ${outlineBtn} ${isMobile ? btnMobile : ""}`}>
            Login
          </Link>
          <Link to="/auth/register" className={`${btnBase} ${primaryBtn} ${isMobile ? btnMobile : ""}`}>
            Join Now
          </Link>
        </div>
      );
    }

    return (
      <div className={`flex ${isMobile ? 'flex-col space-y-3 pt-4' : 'items-center space-x-3'}`}>
        {showMyBookings && (
          <Link to="/my-booking" className={`${btnBase} ${outlineBtn} ${isMobile ? btnMobile : ""}`}>
            My Tickets
          </Link>
        )}
        {showDashboard && (
          <Link to={dashboardPath} className={`${btnBase} ${outlineBtn} ${isMobile ? btnMobile : ""}`}>
            Console
          </Link>
        )}
        <Link to="/my-profile/1" className="group flex items-center gap-3">
          {!isMobile && (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-sm">{user?.name?.charAt(0) || 'U'}</span>
            </div>
          )}
          {isMobile && (
             <span className={`${btnBase} ${primaryBtn} ${btnMobile}`}>My Profile</span>
          )}
        </Link>
      </div>
    );
  };

  return (
    <nav className="sticky top-0 z-[100] bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center italic font-black text-white group-hover:rotate-12 transition-transform">Friends</div>
            <span className="text-xl font-black text-white tracking-tighter">
             EVENTS<span className="text-violet-500">Bookings</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {["Home", "Events", "About", "Contact"].map((item) => (
              <Link 
                key={item} 
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
                className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* Right Side Tools */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Minimal Search */}
            <div className="relative group">
               <input 
                type="text" 
                placeholder="Search events..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-4 pr-10 text-xs text-white focus:w-64 w-40 transition-all outline-none focus:border-violet-500/50 placeholder:text-slate-600"
               />
               <SearchIcon className="absolute right-3 top-2.5 w-4 h-4 text-slate-500" />
            </div>
            
            <div className="h-6 w-px bg-white/10 mx-2" />
            
            {renderAuthLinks()}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="text-slate-400">
               <SearchIcon className="w-6 h-6" />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 text-white"
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="lg:hidden px-6 py-4 bg-[#020617] border-b border-white/5">
          <input 
            type="text" 
            placeholder="Search events..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:border-violet-500"
          />
        </div>
      )}

      {/* Mobile Sidebar-style Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#020617] border-b border-white/5 px-8 pb-10 pt-4 space-y-6 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col space-y-4">
            {["Home", "Events", "About", "Contact"].map((item) => (
              <Link 
                key={item} 
                onClick={() => setIsOpen(false)}
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
                className="text-lg font-black text-white"
              >
                {item}
              </Link>
            ))}
          </div>
          <div className="h-px bg-white/5 w-full" />
          {renderAuthLinks(true)}
        </div>
      )}
    </nav>
  );
}

/* --- Simple Internal SVG Components --- */
const SearchIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);