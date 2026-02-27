import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../features/auth/authThunks";

export default function Login() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      userName: userName.trim(),
      password,
    };

    const res = await dispatch(loginUser(payload));
    if (res.meta.requestStatus === "fulfilled") {
      navigate("/");
    }
  };

  return (
    <section className="bg-[#020617] min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] -z-0"></div>

      <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-xl shadow-2xl relative z-10">
        
        {/* Brand/Logo Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center italic font-black text-white shadow-lg shadow-violet-600/20">
            friends
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-black text-white text-center tracking-tight">
          Welcome <span className="text-violet-500">Back</span>
        </h2>
        <p className="text-slate-500 text-center mt-3 text-sm font-medium">
          Access your personalized event dashboard.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-10 space-y-6">

          {/* Username */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest ml-1">
              Username
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your username"
              required
              className="w-full bg-slate-950/50 border border-white/10 px-5 py-4 rounded-2xl text-white text-sm focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-700 font-medium"
            />
          </div>

          {/* Password */}
          <div className="space-y-2 relative">
            <div className="flex justify-between items-center px-1">
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest">
                Password
                </label>
                <Link to="/auth/forgot-password" size="sm" className="text-[10px] font-bold text-violet-500 hover:text-violet-400 uppercase tracking-tighter">
                    Forgot?
                </Link>
            </div>
            <div className="relative">
                <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-slate-950/50 border border-white/10 px-5 py-4 pr-14 rounded-2xl text-white text-sm focus:outline-none focus:border-violet-500 transition-all placeholder:text-slate-800 font-medium"
                />
                <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-violet-500 transition-colors"
                >
                {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                )}
                </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 py-3 px-4 rounded-xl">
                <p className="text-rose-500 text-xs font-bold text-center">
                {error}
                </p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            {loading ? "Verifying..." : (
                <span className="flex items-center justify-center gap-2">
                    Authorize Login
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                </span>
            )}
          </button>
        </form>

        {/* Register Redirect */}
        <p className="text-xs text-slate-500 text-center mt-8 font-bold uppercase tracking-widest">
          New to the platform?
          <Link
            to="/auth/register"
            className="text-violet-500 hover:text-violet-400 ml-2 transition-colors"
          >
            Create Account
          </Link>
        </p>

      </div>
    </section>
  );
}