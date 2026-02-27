export default function BookingForm() {
  return (
    <section className="bg-[#020617] min-h-screen text-slate-300 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-3xl mx-auto px-6 py-20 relative z-10">

        {/* Header Section */}
        <div className="mb-12 text-center">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-black uppercase tracking-widest">
            Secure Checkout
          </span>
          <h2 className="text-4xl font-black text-white tracking-tight">
            Finalize <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Your Booking</span>
          </h2>
          <p className="text-slate-500 mt-4 font-medium">
            Complete the form below to secure your entry. Your digital tickets will be sent to your email instantly.
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-xl shadow-2xl relative">
          {/* Subtle Ticket Cut-out effect (Visual only) */}
          <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-[#020617] rounded-r-full border-r border-white/10 hidden md:block"></div>
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-[#020617] rounded-l-full border-l border-white/10 hidden md:block"></div>

          <form className="space-y-8">

            {/* Name Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
                  First Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rahul"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700 font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
                  Last Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Sharma"
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700 font-medium"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="where should we send the tickets?"
                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700 font-medium"
              />
            </div>

            {/* Selection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
                  Ticket Quantity
                </label>
                <select
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all appearance-none cursor-pointer font-bold"
                >
                  <option className="bg-[#020617]">01 Ticket</option>
                  <option className="bg-[#020617]">02 Tickets</option>
                  <option className="bg-[#020617]">03 Tickets</option>
                  <option className="bg-[#020617]">04 Tickets</option>
                  <option className="bg-[#020617]">05 Tickets</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
                  Ticket Type
                </label>
                <select
                  className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all appearance-none cursor-pointer font-bold"
                >
                  <option className="bg-[#020617]">General Access</option>
                  <option className="bg-[#020617]">VIP Front Row</option>
                  <option className="bg-[#020617]">Early Bird Special</option>
                </select>
              </div>
            </div>

            {/* Special Requirements */}
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
                Special Requests
              </label>
              <textarea
                rows="3"
                placeholder="Dietary requirements, accessibility needs, etc."
                className="w-full bg-slate-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700 resize-none font-medium"
              />
            </div>

            {/* Action Section */}
            <div className="pt-6 border-t border-white/5 space-y-4">
              <div className="flex justify-between items-center px-2">
                <span className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Total Amount</span>
                <span className="text-white font-black text-2xl">₹1,499.00</span>
              </div>
              
              <button
                type="submit"
                className="w-full bg-violet-600 hover:bg-violet-500 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-[1.01] active:scale-[0.99]"
              >
                Confirm & Pay Now
              </button>
              
              <p className="text-center text-[10px] text-slate-600 font-bold uppercase tracking-tighter">
                🔒 Encrypted Secure Payment. No hidden fees.
              </p>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
}