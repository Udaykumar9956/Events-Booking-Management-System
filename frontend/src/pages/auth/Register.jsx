import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../features/auth/authThunks";

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      userName: userName.trim(), // Double check if your backend needs 'username' or 'userName'
      email: email.trim().toLowerCase(),
      password,
    };

    try {
      // .unwrap() throws an error if the registration fails
      await dispatch(registerUser(payload)).unwrap();
      
      // If we reach here, registration was successful
      navigate("/auth/login");
    } catch (err) {
      // The error is now caught and shown in the UI via the 'error' state
      console.error("Registration failed:", err);
    }
  };

  return (
    <section className="bg-[#020617] min-h-screen flex items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] -z-0"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-fuchsia-600/5 rounded-full blur-[100px] -z-0"></div>

      <div className="w-full max-w-xl bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-xl shadow-2xl relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-violet-600 mb-6 italic font-black text-white text-xl">
            friends
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight">
            Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Account</span>
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="First Name"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full bg-slate-950/50 border border-white/10 px-5 py-4 rounded-2xl text-white focus:border-violet-500 outline-none"
            />
            <input
              type="text"
              placeholder="Last Name"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full bg-slate-950/50 border border-white/10 px-5 py-4 rounded-2xl text-white focus:border-violet-500 outline-none"
            />
          </div>

          <input
            type="text"
            placeholder="Username"
            required
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full bg-slate-950/50 border border-white/10 px-5 py-4 rounded-2xl text-white focus:border-violet-500 outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-slate-950/50 border border-white/10 px-5 py-4 rounded-2xl text-white focus:border-violet-500 outline-none"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950/50 border border-white/10 px-5 py-4 rounded-2xl text-white focus:border-violet-500 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-500"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 py-3 px-4 rounded-xl">
              <p className="text-rose-500 text-xs font-bold text-center">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-500 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Register Platform"}
          </button>
        </form>

        <p className="text-xs text-slate-500 text-center mt-10 font-bold uppercase tracking-widest">
          Already a member? 
          <Link to="/auth/login" className="text-violet-500 hover:text-violet-400 ml-2">Sign In</Link>
        </p>
      </div>
    </section>
  );
}