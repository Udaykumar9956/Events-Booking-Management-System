export default function Contact() {
  return (
    <section className="bg-[#020617] min-h-screen text-slate-300 relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        
        {/* Page Header */}
        <div className="mb-20 text-center">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-black uppercase tracking-[0.2em]">
            Support Center
          </span>
          <h1 className="text-5xl md:text-6xl font-black text-white leading-tight">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Touch</span>
          </h1>
          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Need help with a booking? Or looking to host your next major event? 
            Our dedicated support team is available around the clock.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Contact Info (4 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white mb-6">Support Channels</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-600/20 flex items-center justify-center text-violet-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-white font-bold text-lg">bookings@myevents.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">Call Support</p>
                    <p className="text-white font-bold text-lg">+91 7780563409</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats Card */}
            <div className="bg-gradient-to-br from-violet-600/20 to-transparent border border-white/10 rounded-[2.5rem] p-8">
              <h4 className="text-white font-bold mb-2">Ticketing Hours</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our booking system is automated and <span className="text-emerald-400 font-bold">Live 24/7</span>. 
                Human support is available: <br />
                <span className="text-white">Mon – Fri: 09:00 — 21:00 IST</span>
              </p>
            </div>
          </div>

          {/* Contact Form (7 Columns) */}
          <div className="lg:col-span-7">
            <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 md:p-12 shadow-2xl relative group">
              {/* Internal Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/10 blur-3xl rounded-full -z-10"></div>
              
              <h3 className="text-2xl font-bold text-white mb-8">Send an Inquiry</h3>

              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">First Name</label>
                    <input
                      type="text"
                      placeholder="koppoju"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Last Name</label>
                    <input
                      type="text"
                      placeholder="Uday kumar"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      placeholder="udaykumar@gmail.com"
                      className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700"
                    />
                    <button
                      type="button"
                      className="px-6 py-4 rounded-2xl border border-violet-500 text-violet-500 hover:bg-violet-500 hover:text-white font-bold text-xs uppercase tracking-widest transition-all"
                      onClick={() => alert("Verification code sent to your email!")}
                    >
                      Verify
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea
                    rows="4"
                    placeholder="Tell us about your event or issue..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-violet-600 hover:bg-violet-500 text-white py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-[1.01] active:scale-[0.99]"
                >
                  Confirm & Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}