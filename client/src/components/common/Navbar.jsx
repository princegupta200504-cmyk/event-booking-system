



// // import { Link, useNavigate } from "react-router-dom";
// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import useAuth from "../../hooks/useAuth";
// // import { Menu, X } from "lucide-react";

// // export default function Navbar() {
// //   const { auth, logout } = useAuth();
// //   const nav = useNavigate();
// //   const [menuOpen, setMenuOpen] = useState(false);

// //   const navLinks = [
// //     { to: "/events", label: "Events" },
// //     auth && { to: "/bookings", label: "My Bookings" },
// //     auth?.user?.role === "admin" && { to: "/admin", label: "Admin" },
// //   ].filter(Boolean);

// //   return (
// //     <>
// //       {/* Navbar */}
// //       <motion.nav
// //         initial={{ y: -80, opacity: 0 }}
// //         animate={{ y: 0, opacity: 1 }}
// //         transition={{ duration: 0.6, ease: "easeOut" }}
// //         className="fixed top-0 left-0 w-full z-50 
// //                    bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 
// //                    backdrop-blur-md shadow-xl"
// //       >
// //         <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
// //           {/* Logo */}
// //           <Link
// //             to="/"
// //             className="text-2xl font-bold bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent drop-shadow-lg hover:scale-110 transition-transform duration-300"
// //           >
// //             SmartEvent
// //           </Link>

// //           {/* Desktop Nav */}
// //           <div className="hidden md:flex items-center gap-6">
// //             {navLinks.map((link, i) => (
// //               <motion.div
// //                 key={i}
// //                 whileHover={{ scale: 1.1, y: -2 }}
// //                 transition={{ type: "spring", stiffness: 300 }}
// //               >
// //                 <Link
// //                   to={link.to}
// //                   className="text-white/90 hover:text-yellow-300 font-medium transition"
// //                 >
// //                   {link.label}
// //                 </Link>
// //               </motion.div>
// //             ))}

// //             {!auth ? (
// //               <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
// //                 <Link
// //                   to="/login"
// //                   className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl shadow-lg hover:shadow-pink-500/40 transition-all duration-300"
// //                 >
// //                   Login
// //                 </Link>
// //               </motion.div>
// //             ) : (
// //               <motion.button
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 onClick={() => {
// //                   logout();
// //                   nav("/");
// //                 }}
// //                 className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-xl shadow-lg hover:shadow-red-500/40 transition-all duration-300"
// //               >
// //                 Logout
// //               </motion.button>
// //             )}
// //           </div>

// //           {/* Mobile Menu Button */}
// //           <button
// //             className="md:hidden text-white"
// //             onClick={() => setMenuOpen(!menuOpen)}
// //           >
// //             {menuOpen ? <X size={28} /> : <Menu size={28} />}
// //           </button>
// //         </div>

// //         {/* Mobile Menu */}
// //         <AnimatePresence>
// //           {menuOpen && (
// //             <motion.div
// //               initial={{ opacity: 0, y: -20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               exit={{ opacity: 0, y: -20 }}
// //               transition={{ duration: 0.3 }}
// //               className="md:hidden bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 
// //                          backdrop-blur-md border-t border-white/20 p-6 space-y-4 shadow-lg"
// //             >
// //               {navLinks.map((link, i) => (
// //                 <Link
// //                   key={i}
// //                   to={link.to}
// //                   className="block text-white/90 hover:text-yellow-300 font-medium transition"
// //                   onClick={() => setMenuOpen(false)}
// //                 >
// //                   {link.label}
// //                 </Link>
// //               ))}
// //               {!auth ? (
// //                 <Link
// //                   to="/login"
// //                   onClick={() => setMenuOpen(false)}
// //                   className="block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-xl text-center shadow-lg hover:shadow-pink-500/40 transition-all duration-300"
// //                 >
// //                   Login
// //                 </Link>
// //               ) : (
// //                 <button
// //                   onClick={() => {
// //                     logout();
// //                     nav("/");
// //                     setMenuOpen(false);
// //                   }}
// //                   className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-xl shadow-lg hover:shadow-red-500/40 transition-all duration-300"
// //                 >
// //                   Logout
// //                 </button>
// //               )}
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </motion.nav>

// //       {/* Spacer so content doesn't hide behind navbar */}
// //       <div className="h-20"></div>
// //     </>
// //   );
// // }





// import { Link, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import useAuth from "../../hooks/useAuth";
// import { Menu, X } from "lucide-react";

// export default function Navbar() {
//   const { auth, logout } = useAuth();
//   const nav = useNavigate();
//   const [menuOpen, setMenuOpen] = useState(false);

//   const navLinks = [
//     { to: "/events", label: "Events" },
//     auth && { to: "/bookings", label: "My Bookings" },
//     auth?.user?.role === "admin" && { to: "/admin", label: "Admin" },
//   ].filter(Boolean);

//   return (
//     <>
//       {/* Navbar */}
//       <motion.nav
//         initial={{ y: -80, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//         className="fixed top-0 left-0 w-full z-50 
//                    bg-slate-900/90 border-b border-slate-800
//                    backdrop-blur-md shadow-lg shadow-slate-950/20"
//       >
//         <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
//           {/* Logo */}
//           <Link
//             to="/"
//             className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-200 bg-clip-text text-transparent drop-shadow-sm hover:scale-105 transition-transform duration-300"
//           >
//             SmartEvent
//           </Link>

//           {/* Desktop Nav */}
//           <div className="hidden md:flex items-center gap-6">
//             {navLinks.map((link, i) => (
//               <motion.div
//                 key={i}
//                 whileHover={{ scale: 1.05, y: -1 }}
//                 transition={{ type: "spring", stiffness: 400, damping: 25 }}
//               >
//                 <Link
//                   to={link.to}
//                   className="text-slate-300 hover:text-emerald-400 font-medium transition-colors"
//                 >
//                   {link.label}
//                 </Link>
//               </motion.div>
//             ))}

//             {!auth ? (
//               <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//                 <Link
//                   to="/login"
//                   className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-4 py-2 rounded-xl shadow-md shadow-emerald-500/10 transition-all duration-300"
//                 >
//                   Login
//                 </Link>
//               </motion.div>
//             ) : (
//               <motion.button
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 onClick={() => {
//                   logout();
//                   nav("/");
//                 }}
//                 className="bg-slate-800 hover:bg-rose-950/40 text-rose-400 hover:text-rose-300 border border-slate-700 hover:border-rose-900/50 px-4 py-2 rounded-xl transition-all duration-300"
//               >
//                 Logout
//               </motion.button>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden text-slate-300 hover:text-white transition-colors"
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             {menuOpen ? <X size={28} /> : <Menu size={28} />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <AnimatePresence>
//           {menuOpen && (
//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.2 }}
//               className="md:hidden bg-slate-900 border-t border-slate-800 p-6 space-y-4 shadow-xl"
//             >
//               {navLinks.map((link, i) => (
//                 <Link
//                   key={i}
//                   to={link.to}
//                   className="block text-slate-300 hover:text-emerald-400 font-medium transition"
//                   onClick={() => setMenuOpen(false)}
//                 >
//                   {link.label}
//                 </Link>
//               ))}
//               {!auth ? (
//                 <Link
//                   to="/login"
//                   onClick={() => setMenuOpen(false)}
//                   className="block bg-emerald-500 text-slate-950 font-semibold px-4 py-2 rounded-xl text-center shadow-md transition-all duration-300"
//                 >
//                   Login
//                 </Link>
//               ) : (
//                 <button
//                   onClick={() => {
//                     logout();
//                     nav("/");
//                     setMenuOpen(false);
//                   }}
//                   className="w-full bg-slate-800 text-rose-400 border border-slate-700 px-4 py-2 rounded-xl transition-all duration-300"
//                 >
//                   Logout
//                 </button>
//               )}
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.nav>

//       {/* Spacer so content doesn't hide behind navbar */}
//       <div className="h-20 bg-slate-950"></div>
//     </>
//   );
// }


import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useAuth from "../../hooks/useAuth";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { auth, logout } = useAuth();
  const nav = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: "/events", label: "Events" },
    auth && { to: "/bookings", label: "My Bookings" },
    auth?.user?.role === "admin" && { to: "/admin", label: "Admin" },
  ].filter(Boolean);

  // Button Color Theme (Matching the Footer)
  const btnStyle = "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-slate-950 shadow-cyan-500/10 hover:shadow-cyan-500/30";

  return (
    <>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 
                   bg-slate-950/95 border-b border-white/5
                   backdrop-blur-md shadow-lg shadow-slate-950/50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo (Indigo to Cyan to Emerald Gradient) */}
          <Link
            to="/"
            className="text-2xl font-bold bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm hover:scale-105 transition-transform duration-300"
          >
            SmartEvent
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, y: -1 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Link
                  to={link.to}
                  className="text-slate-300 hover:text-cyan-400 font-medium transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}

            {!auth ? (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-xl font-bold shadow-md transition-all duration-300 block ${btnStyle}`}
                >
                  Login
                </Link>
              </motion.div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  logout();
                  nav("/");
                }}
                className={`px-4 py-2 rounded-xl font-bold shadow-md transition-all duration-300 ${btnStyle}`}
              >
                Logout
              </motion.button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-300 hover:text-cyan-400 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-slate-950 border-t border-white/5 p-6 space-y-4 shadow-xl"
            >
              {navLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.to}
                  className="block text-slate-300 hover:text-cyan-400 font-medium transition"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {!auth ? (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-2 rounded-xl text-center font-bold shadow-md transition-all duration-300 ${btnStyle}`}
                >
                  Login
                </Link>
              ) : (
                <button
                  onClick={() => {
                    logout();
                    nav("/");
                    setMenuOpen(false);
                  }}
                  className={`w-full px-4 py-2 rounded-xl text-center font-bold shadow-md transition-all duration-300 ${btnStyle}`}
                >
                  Logout
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Spacer so content doesn't hide behind navbar */}
      <div className="h-20 bg-slate-950"></div>
    </>
  );
}