

// import { useState } from "react";
// import API from "../api/api";
// import useAuth from "../hooks/useAuth";
// import { useNavigate } from "react-router-dom";
// import { Eye, EyeOff } from "lucide-react";

// export default function LoginRegister() {
//   const [mode, setMode] = useState("login");
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const [error, setError] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const { login } = useAuth();
//   const nav = useNavigate();

//   const submit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (mode === "register" && !form.name.trim()) {
//       setError("Name is required for registration.");
//       return;
//     }
//     if (!form.email.trim() || !form.password.trim()) {
//       setError("Email and Password are required.");
//       return;
//     }

//     try {
//       if (mode === "register") {
//         await API.post("/auth/register", form);
//         setMode("login");
//         setForm({ name: "", email: "", password: "" });
//         setError("✅ Registered! Please login.");
//       } else {
//         const { data } = await API.post("/auth/login", {
//           email: form.email,
//           password: form.password,
//         });
//         login(data);
//         nav("/");
//       }
//     } catch (e) {
//       setError(e?.response?.data?.message || "Request failed");
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen px-4 bg-gradient-to-br from-emerald-950 via-teal-950 to-black">
//       <div className="bg-gradient-to-br from-emerald-900/30 to-teal-950/40 backdrop-blur-xl border border-emerald-500/20 rounded-2xl shadow-2xl p-8 w-full max-w-md transform transition-all hover:scale-[1.02] duration-300">
        
//         <h2 className="text-3xl font-extrabold mb-6 text-center text-white drop-shadow-lg">
//           {mode === "login" ? "Welcome Back 👋" : "Create Account ✨"}
//         </h2>

//         {error && (
//           <div className="mb-4 text-sm text-white bg-emerald-800/20 border border-emerald-500/30 px-3 py-2 rounded-xl text-center">
//             {error}
//           </div>
//         )}

//         <form onSubmit={submit} className="space-y-4">
//           {mode === "register" && (
//             <input
//               className="w-full px-4 py-2 rounded-lg bg-emerald-950/40 text-white placeholder-gray-400 border border-emerald-500/20 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition"
//               placeholder="Full Name"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />
//           )}

//           <input
//             className="w-full px-4 py-2 rounded-lg bg-emerald-950/40 text-white placeholder-gray-400 border border-emerald-500/20 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition"
//             type="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//           />

//           {/* Password with toggle */}
//           <div className="relative">
//             <input
//               className="w-full px-4 py-2 rounded-lg bg-emerald-950/40 text-white placeholder-gray-400 border border-emerald-500/20 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition pr-10"
//               type={showPassword ? "text" : "password"}
//               placeholder="Password"
//               value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//             />
//             <button
//               type="button"
//               className="absolute right-3 top-2.5 text-gray-400 hover:text-white transition"
//               onClick={() => setShowPassword(!showPassword)}
//             >
//               {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//             </button>
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-gradient-to-r from-green-400 to-emerald-500 text-slate-950 font-bold px-6 py-2 rounded-lg shadow-lg transform transition hover:scale-105 hover:shadow-xl hover:brightness-110 duration-300"
//           >
//             {mode === "login" ? "Login 🚀" : "Register 🎉"}
//           </button>
//         </form>

//         <p className="mt-4 text-sm text-center text-gray-300">
//           {mode === "login" ? "No account?" : "Already registered?"}{" "}
//           <button
//             className="text-white font-semibold border-b border-white hover:text-gray-200 hover:border-gray-200 transition"
//             onClick={() => setMode(mode === "login" ? "register" : "login")}
//           >
//             {mode === "login" ? "Create one" : "Login"}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import API from "../api/api";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Calendar, Ticket, Users } from "lucide-react";

export default function LoginRegister() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (mode === "register" && !form.name.trim()) {
      setError("Name is required for registration.");
      return;
    }
    if (!form.email.trim() || !form.password.trim()) {
      setError("Email and Password are required.");
      return;
    }

    try {
      if (mode === "register") {
        await API.post("/auth/register", form);
        setMode("login");
        setForm({ name: "", email: "", password: "" });
        setError("✅ Registered! Please login.");
      } else {
        const { data } = await API.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        login(data);
        nav("/");
      }
    } catch (e) {
      setError(e?.response?.data?.message || "Request failed");
    }
  };

  // Shared theme style for primary buttons (Identical to Landing Page)
  const btnStyle = "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-slate-950 shadow-cyan-500/10 hover:shadow-cyan-500/30";

  return (
    // 100% Identical wrapper context to the Landing Page background layout
    <div className="relative bg-slate-950 text-slate-100 scroll-smooth min-h-screen overflow-hidden flex justify-center items-center px-4">
      
      {/* Background Floating Ambient Orbs (Identical sizing, position, and blurs to Landing Page) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-10 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>
      </div>

      {/* Auth Form Card Wrapper (Uses the exact same bg glassmorphism as landing elements) */}
      <div className="w-full max-w-md p-8 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-md shadow-2xl relative z-10 transition duration-300 hover:border-cyan-500/10">
        
        {/* Header Title featuring matching layout text-gradient */}
        <h2 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm">
          {mode === "login" ? "Welcome Back 👋" : "Create Account ✨"}
        </h2>

        {error && (
          <div className="mb-4 text-sm text-slate-200 bg-slate-950/60 border border-cyan-500/20 px-3 py-2 rounded-xl text-center backdrop-blur-sm">
            {error}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">
          {mode === "register" && (
            <input
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/50 text-white placeholder-slate-500 border border-white/10 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all duration-200"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          )}

          <input
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900/50 text-white placeholder-slate-500 border border-white/10 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all duration-200"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          {/* Password element with matching inline toggle control layout */}
          <div className="relative">
            <input
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/50 text-white placeholder-slate-500 border border-white/10 focus:ring-2 focus:ring-cyan-500 focus:outline-none transition-all duration-200 pr-10"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-slate-500 hover:text-slate-300 transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Unified Form Action Button */}
          <button
            type="submit"
            className={`w-full font-bold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-98 shadow-lg ${btnStyle}`}
          >
            {mode === "login" ? "Login 🚀" : "Register 🎉"}
          </button>
        </form>

        {/* Dynamic Mode Switcher Links */}
        <p className="mt-6 text-sm text-center text-slate-400">
          {mode === "login" ? "No account yet?" : "Already registered?"}{" "}
          <button
            className="text-cyan-400 font-semibold border-b border-transparent hover:border-cyan-400 hover:text-cyan-300 transition-all duration-200"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
          >
            {mode === "login" ? "Create one" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}