

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import API from "../api/api";
// import Loader from "../components/common/Loader";
// import { Link, useNavigate } from "react-router-dom";

// export default function BookingPage() {
//   const [rows, setRows] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [imageErrors, setImageErrors] = useState(new Set());
//   const navigate = useNavigate();

//   const load = async () => {
//     try {
//       const { data } = await API.get("/bookings/my");
//       setRows(data);
//     } catch (e) {
//       console.error(e);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     load();
//   }, []);

//   const cancel = async (id) => {
//     if (!confirm("Cancel this booking?")) return;
//     try {
//       await API.put(`/bookings/${id}/cancel`);
//       load();
//     } catch (e) {
//       console.error(e);
//       alert("Failed to cancel booking");
//     }
//   };

//   const handleImageError = (bookingId) => {
//     setImageErrors(prev => new Set([...prev, bookingId]));
//   };

//   if (loading) return <Loader />;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-950 to-black px-6 py-20 text-white">
//       {/* Back Arrow Button */}
//       <motion.button
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         whileHover={{ scale: 1.1, x: -5 }}
//         whileTap={{ scale: 0.95 }}
//         onClick={() => navigate('/events')}
//         className="mb-8 flex items-center gap-2 px-4 py-2 rounded-xl 
//                    bg-gradient-to-r from-emerald-800/50 to-teal-700/50 
//                    backdrop-blur-lg border border-emerald-500/20 
//                    hover:from-emerald-700/70 hover:to-teal-600/70 
//                    transition-all duration-300 shadow-lg text-white"
//       >
//         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//         </svg>
//         Back to Events
//       </motion.button>

//       <motion.h2
//         initial={{ y: -20, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         className="text-4xl font-extrabold mb-12 text-center text-white"
//       >
//         🎟 My Bookings
//       </motion.h2>

//       {(!rows || rows.length === 0) ? (
//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="text-center text-lg text-white"
//         >
//           No bookings yet. Start exploring events!
//         </motion.p>
//       ) : (
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
//           {rows.map((b, i) => (
//             <motion.div
//               key={b.id}
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.1 }}
//               whileHover={{
//                 scale: 1.05,
//                 rotateY: 8,
//                 rotateX: -4,
//                 boxShadow: "0px 15px 40px rgba(16,185,129,0.35)", // Emerald shadow glow
//               }}
//               className="relative bg-gradient-to-br from-emerald-900/30 to-teal-950/40 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-emerald-500/10"
//             >
//               {/* Event Image */}
//               {b.event_image && !imageErrors.has(b.id) ? (
//                 <img
//                   src={b.event_image.startsWith('http') 
//                     ? b.event_image 
//                     : `https://event-booking-system-w1t4.onrender.com${b.event_image.startsWith("/uploads/") ? b.event_image : "/uploads/" + b.event_image}`
//                   }
//                   alt={b.event_title}
//                   className="w-full h-40 object-cover rounded-xl mb-4 shadow-md border border-emerald-500/10"
//                   onError={() => handleImageError(b.id)}
//                 />
//               ) : (
//                 <div className="w-full h-40 bg-gradient-to-br from-emerald-800/40 to-teal-900/40 rounded-xl mb-4 shadow-md flex items-center justify-center">
//                   <div className="text-center text-white">
//                     <svg className="w-12 h-12 mx-auto mb-2 opacity-60" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
//                     </svg>
//                     <p className="text-xs text-white opacity-80">Event Image</p>
//                   </div>
//                 </div>
//               )}

//               {/* Event Title */}
//               <div className="mb-4">
//                 <h3 className="text-xl font-bold text-white">
//                   {b.event_title}
//                 </h3>
//                 <p className="text-sm text-slate-300 mt-1 font-mono">
//                   Booking #{b.id}
//                 </p>
//               </div>

//               {/* Details */}
//               <div className="space-y-2 text-slate-200 text-sm">
//                 <p>🎫 <b>Quantity:</b> {b.quantity}</p>
//                 <p>💰 <b>Total:</b> ₹{b.total_amount}</p>
//                 <p>
//                   📌 <b>Status:</b>{" "}
//                   <span
//                     className={`px-2 py-1 rounded-lg text-xs font-semibold ${
//                       b.status === "cancelled"
//                         ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
//                         : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
//                     }`}
//                   >
//                     {b.status}
//                   </span>
//                 </p>
//               </div>

//               {/* Event Date & Time */}
//               <div className="mt-4 pt-2 border-t border-emerald-500/10 text-slate-300 text-sm">
//                 📅 {b.event_date} | ⏰ {b.event_time}
//               </div>

//               {/* Cancel Button */}
//               {b.status !== "cancelled" && (
//                 <motion.button
//                   whileHover={{
//                     scale: 1.05,
//                     boxShadow: "0px 10px 25px rgba(225,29,72,0.5)",
//                   }}
//                   whileTap={{ scale: 0.95 }}
//                   onClick={() => cancel(b.id)}
//                   className="mt-6 w-full bg-gradient-to-r from-rose-600 to-red-700 
//                              text-white font-semibold py-2 rounded-xl 
//                              shadow-md transition-all text-sm tracking-wide"
//                 >
//                   ❌ Cancel Booking
//                 </motion.button>
//               )}
//             </motion.div>
//           ))}
//         </div>
//       )}

//       {/* CTA Footer */}
//       <div className="mt-20 text-center">
//         <h3 className="text-2xl font-bold text-white mb-4">
//           🎉 Discover More Events
//         </h3>
//         <p className="text-slate-200 mb-6">
//           Find your next experience and keep your tickets safe here.
//         </p>

//         <Link to="/events">
//           <motion.button
//             whileHover={{ scale: 1.08 }}
//             whileTap={{ scale: 0.95 }}
//             className="px-6 py-3 rounded-xl font-semibold 
//                        bg-gradient-to-r from-green-400 to-emerald-500 
//                        shadow-lg text-slate-950 font-bold"
//           >
//             🔍 Explore Events
//           </motion.button>
//         </Link>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/api";
import Loader from "../components/common/Loader";
import { Link, useNavigate } from "react-router-dom";

export default function BookingPage() {
  const [rows, setRows] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState(new Set());
  const navigate = useNavigate();

  const load = async () => {
    try {
      const { data } = await API.get("/bookings/my");
      setRows(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const cancel = async (id) => {
    if (!confirm("Cancel this booking?")) return;
    try {
      await API.put(`/bookings/${id}/cancel`);
      load();
    } catch (e) {
      console.error(e);
      alert("Failed to cancel booking");
    }
  };

  const handleImageError = (bookingId) => {
    setImageErrors(prev => new Set([...prev, bookingId]));
  };

  if (loading) return <Loader />;

  return (
    // EXACT BACKGROUND COLOR MATCH FROM YOUR LANDING PAGE
    <div className="relative bg-slate-950 bg-gradient-to-tr from-slate-950 via-indigo-950/30 to-slate-900 text-white scroll-smooth min-h-screen overflow-hidden px-6 py-20">

      {/* EXACT FLOATING BACKGROUND ORBS MATCH FROM YOUR LANDING PAGE */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full mix-blend-screen filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full mix-blend-screen filter blur-[140px] animation-delay-4000"></div>
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full mix-blend-screen filter blur-[100px] animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Back Arrow Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05, x: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/events')}
          className="mb-8 flex items-center gap-2 px-5 py-2.5 rounded-xl 
                     bg-slate-900/40 backdrop-blur-md border border-white/5
                     hover:bg-slate-900/80 hover:border-cyan-500/30
                     transition-all duration-300 shadow-lg text-white font-medium"
        >
          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Events
        </motion.button>

        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl font-extrabold mb-12 text-center text-white"
        >
          🎟 My Bookings
        </motion.h2>

        {(!rows || rows.length === 0) ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-lg text-white"
          >
            No bookings yet. Start exploring events!
          </motion.p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {rows.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                  boxShadow: "0px 15px 30px rgba(6, 182, 212, 0.15)", // Cyan branding shadow glow
                }}
                className="relative bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/5 hover:border-cyan-500/20 transition-colors duration-300"
              >
                {/* Event Image */}
                {b.event_image && !imageErrors.has(b.id) ? (
                  <img
                    src={b.event_image.startsWith('http')
                      ? b.event_image
                      : `https://event-booking-system-w1t4.onrender.com${b.event_image.startsWith("/uploads/") ? b.event_image : "/uploads/" + b.event_image}`
                    }
                    alt={b.event_title}
                    className="w-full h-40 object-cover rounded-xl mb-4 shadow-md border border-white/5"
                    onError={() => handleImageError(b.id)}
                  />
                ) : (
                  <div className="w-full h-40 bg-gradient-to-br from-indigo-950/40 to-slate-900/60 rounded-xl mb-4 shadow-md flex items-center justify-center border border-white/5">
                    <div className="text-center text-white">
                      <svg className="w-12 h-12 mx-auto mb-2 text-indigo-400/70" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                      <p className="text-xs text-white opacity-80">Event Image</p>
                    </div>
                  </div>
                )}

                {/* Event Title */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white">
                    {b.event_title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1 font-mono">
                    Booking #{b.id}
                  </p>
                </div>

                {/* Details */}
                <div className="space-y-2 text-slate-200 text-sm">
                  <p>🎫 <b>Quantity:</b> {b.quantity}</p>
                  <p>💰 <b>Total:</b> ₹{b.total_amount}</p>
                  <p>
                    📌 <b>Status:</b>{" "}
                    <span
                      className={`px-2 py-1 rounded-lg text-xs font-semibold ${b.status === "cancelled"
                          ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                          : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                        }`}
                    >
                      {b.status}
                    </span>
                  </p>
                </div>

                {/* Event Date & Time */}
                <div className="mt-4 pt-2 border-t border-white/5 text-slate-300 text-sm">
                  📅 {b.event_date} | ⏰ {b.event_time}
                </div>

                {/* Cancel Button */}
                {b.status !== "cancelled" && (
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0px 10px 25px rgba(225,29,72,0.4)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => cancel(b.id)}
                    className="mt-6 w-full bg-gradient-to-r from-rose-600 to-red-700 
                               text-white font-semibold py-2 rounded-xl 
                               shadow-md transition-all text-sm tracking-wide"
                  >
                    ❌ Cancel Booking
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* CTA Footer */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            🎉 Discover More Events
          </h3>
          <p className="text-slate-200 mb-6">
            Find your next experience and keep your tickets safe here.
          </p>

          <Link to="/events">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-xl font-semibold 
                         bg-gradient-to-r from-cyan-500 to-indigo-500 
                         shadow-lg text-white font-bold"
            >
              🔍 Explore Events
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
}