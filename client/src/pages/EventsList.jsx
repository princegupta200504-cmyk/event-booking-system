


// // import { useEffect, useState } from "react";
// // import API from "../api/api";
// // import Loader from "../components/common/Loader";
// // import { motion } from "framer-motion";
// // import { Link, useNavigate } from "react-router-dom";

// // export default function EventsList() {
// //   const [events, setEvents] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [q, setQ] = useState("");
// //   const [loc, setLoc] = useState("");
// //   const [imageErrors, setImageErrors] = useState(new Set());
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     (async () => {
// //       try {
// //         const { data } = await API.get("/events");
// //         setEvents(data);
// //       } catch (e) {
// //         console.error(e);
// //       } finally {
// //         setLoading(false);
// //       }
// //     })();
// //   }, []);

// //   const handleImageError = (eventId) => {
// //     setImageErrors(prev => new Set([...prev, eventId]));
// //   };

// //   const filtered = events.filter(
// //     (e) =>
// //       (e.title?.toLowerCase().includes(q.toLowerCase()) ||
// //         e.description?.toLowerCase().includes(q.toLowerCase())) &&
// //       (loc ? e.location?.toLowerCase().includes(loc.toLowerCase()) : true)
// //   );

// //   if (loading) return <Loader />;

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-950 to-black max-w-7xl mx-auto p-6 text-white">
// //       {/* Back Arrow Button */}
// //       <motion.button
// //         initial={{ opacity: 0, x: -20 }}
// //         animate={{ opacity: 1, x: 0 }}
// //         whileHover={{ scale: 1.1, x: -5 }}
// //         whileTap={{ scale: 0.95 }}
// //         onClick={() => navigate('/')}
// //         className="mb-8 flex items-center gap-2 px-4 py-2 rounded-xl 
// //                    bg-gradient-to-r from-emerald-800/50 to-teal-700/50 
// //                    backdrop-blur-lg border border-emerald-500/20 
// //                    hover:from-emerald-700/70 hover:to-teal-600/70 
// //                    transition-all duration-300 shadow-lg text-emerald-300"
// //       >
// //         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
// //         </svg>
// //         Back to Home
// //       </motion.button>

// //       {/* Title */}
// //       <h1 className="text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 mb-10 drop-shadow-lg">
// //         Explore Events 🎉
// //       </h1>

// //       {/* Search Filters */}
// //       <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
// //         <input
// //           className="px-4 py-3 rounded-xl w-full sm:w-1/2 text-white bg-gradient-to-r from-emerald-900/40 to-teal-950/50 border border-emerald-500/30 placeholder-emerald-600/80 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition duration-300 shadow-md"
// //           placeholder="🔍 Search events..."
// //           value={q}
// //           onChange={(e) => setQ(e.target.value)}
// //         />
// //         <input
// //           className="px-4 py-3 rounded-xl w-full sm:w-1/3 text-white bg-gradient-to-r from-emerald-900/40 to-teal-950/50 border border-emerald-500/30 placeholder-emerald-600/80 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition duration-300 shadow-md"
// //           placeholder="📍 Location"
// //           value={loc}
// //           onChange={(e) => setLoc(e.target.value)}
// //         />
// //       </div>

// //       {/* Event Grid */}
// //       {filtered.length === 0 ? (
// //         <p className="text-emerald-500 text-center animate-pulse tracking-wide">
// //           No events found 😔
// //         </p>
// //       ) : (
// //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
// //           {filtered.map((ev, idx) => (
// //             <motion.div
// //               key={ev.id || idx}
// //               initial={{ opacity: 0, y: 40 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               transition={{ delay: idx * 0.1, duration: 0.6 }}
// //               whileHover={{
// //                 scale: 1.05,
// //                 rotateX: 6,
// //                 rotateY: -6,
// //                 boxShadow:
// //                   "0px 20px 40px rgba(16, 185, 129, 0.25), 0px 10px 20px rgba(0,0,0,0.5)",
// //               }}
// //               whileTap={{ scale: 0.97 }}
// //               className="rounded-2xl transform-gpu perspective-1000 transition-all duration-500 bg-gradient-to-br from-emerald-950/40 to-teal-950/40 border border-emerald-500/10 shadow-xl backdrop-blur-lg overflow-hidden"
// //             >
// //               {/* Event Image */}
// //               {ev.img_url && !imageErrors.has(ev.id) ? (
// //                 <img
// //                   src={ev.img_url}
// //                   alt={ev.title}
// //                   className="w-full h-48 object-cover border-b border-emerald-500/10"
// //                   onError={() => handleImageError(ev.id)}
// //                 />
// //               ) : (
// //                 <div className="w-full h-48 bg-gradient-to-br from-emerald-800/40 to-teal-900/40 flex items-center justify-center border-b border-emerald-500/10">
// //                   <div className="text-center text-white">
// //                     <svg className="w-12 h-12 mx-auto mb-2 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
// //                       <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
// //                     </svg>
// //                     <p className="text-xs opacity-80 text-emerald-300">Event Image</p>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Card Content */}
// //               <div className="p-5 text-white">
// //                 <h3 className="text-xl font-bold text-green-300">{ev.title}</h3>
// //                 <p className="text-emerald-400/80 text-xs font-mono mt-1">📅 {ev.date}</p>
// //                 <p className="mt-3 text-gray-300 text-sm line-clamp-2 leading-relaxed">
// //                   {ev.description}
// //                 </p>

// //                 <Link
// //                   to={`/events/${ev.id}`}
// //                   className="inline-block mt-4 text-emerald-400 font-semibold text-sm hover:text-green-300 transition-colors duration-200"
// //                 >
// //                   View Details →
// //                 </Link>
// //               </div>
// //             </motion.div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import { useEffect, useState } from "react";
// import API from "../api/api";
// import Loader from "../components/common/Loader";
// import { motion } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";

// export default function EventsList() {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [q, setQ] = useState("");
//   const [loc, setLoc] = useState("");
//   const [imageErrors, setImageErrors] = useState(new Set());
//   const navigate = useNavigate();

//   useEffect(() => {
//     (async () => {
//       try {
//         const { data } = await API.get("/events");
//         setEvents(data);
//       } catch (e) {
//         console.error(e);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, []);

//   const handleImageError = (eventId) => {
//     setImageErrors(prev => new Set([...prev, eventId]));
//   };

//   const filtered = events.filter(
//     (e) =>
//       (e.title?.toLowerCase().includes(q.toLowerCase()) ||
//         e.description?.toLowerCase().includes(q.toLowerCase())) &&
//       (loc ? e.location?.toLowerCase().includes(loc.toLowerCase()) : true)
//   );

//   if (loading) return <Loader />;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-950 to-black max-w-7xl mx-auto p-6 text-white">
//       {/* Back Arrow Button */}
//       <motion.button
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         whileHover={{ scale: 1.1, x: -5 }}
//         whileTap={{ scale: 0.95 }}
//         onClick={() => navigate('/')}
//         className="mb-8 flex items-center gap-2 px-4 py-2 rounded-xl 
//                    bg-gradient-to-r from-emerald-800/50 to-teal-700/50 
//                    backdrop-blur-lg border border-emerald-500/20 
//                    hover:from-emerald-700/70 hover:to-teal-600/70 
//                    transition-all duration-300 shadow-lg text-white"
//       >
//         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//         </svg>
//         Back to Home
//       </motion.button>

//       {/* Title */}
//       <h1 className="text-4xl font-extrabold text-center text-white mb-10 drop-shadow-lg">
//         Explore Events 🎉
//       </h1>

//       {/* Search Filters */}
//       <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
//         <input
//           className="px-4 py-3 rounded-xl w-full sm:w-1/2 text-white bg-gradient-to-r from-emerald-900/40 to-teal-950/50 border border-emerald-500/30 placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition duration-300 shadow-md"
//           placeholder="🔍 Search events..."
//           value={q}
//           onChange={(e) => setQ(e.target.value)}
//         />
//         <input
//           className="px-4 py-3 rounded-xl w-full sm:w-1/3 text-white bg-gradient-to-r from-emerald-900/40 to-teal-950/50 border border-emerald-500/30 placeholder-gray-400 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition duration-300 shadow-md"
//           placeholder="📍 Location"
//           value={loc}
//           onChange={(e) => setLoc(e.target.value)}
//         />
//       </div>

//       {/* Event Grid */}
//       {filtered.length === 0 ? (
//         <p className="text-white text-center animate-pulse tracking-wide">
//           No events found 😔
//         </p>
//       ) : (
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
//           {filtered.map((ev, idx) => (
//             <motion.div
//               key={ev.id || idx}
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: idx * 0.1, duration: 0.6 }}
//               whileHover={{
//                 scale: 1.05,
//                 rotateX: 6,
//                 rotateY: -6,
//                 boxShadow:
//                   "0px 20px 40px rgba(16, 185, 129, 0.25), 0px 10px 20px rgba(0,0,0,0.5)",
//               }}
//               whileTap={{ scale: 0.97 }}
//               className="rounded-2xl transform-gpu perspective-1000 transition-all duration-500 bg-gradient-to-br from-emerald-950/40 to-teal-950/40 border border-emerald-500/10 shadow-xl backdrop-blur-lg overflow-hidden"
//             >
//               {/* Event Image */}
//               {ev.img_url && !imageErrors.has(ev.id) ? (
//                 <img
//                   src={ev.img_url}
//                   alt={ev.title}
//                   className="w-full h-48 object-cover border-b border-emerald-500/10"
//                   onError={() => handleImageError(ev.id)}
//                 />
//               ) : (
//                 <div className="w-full h-48 bg-gradient-to-br from-emerald-800/40 to-teal-900/40 flex items-center justify-center border-b border-emerald-500/10">
//                   <div className="text-center text-white">
//                     <svg className="w-12 h-12 mx-auto mb-2 opacity-60" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
//                     </svg>
//                     <p className="text-xs text-white opacity-80">Event Image</p>
//                   </div>
//                 </div>
//               )}

//               {/* Card Content */}
//               <div className="p-5 text-white">
//                 <h3 className="text-xl font-bold text-white">{ev.title}</h3>
//                 <p className="text-gray-200 text-xs font-mono mt-1">📅 {ev.date}</p>
//                 <p className="mt-3 text-gray-200 text-sm line-clamp-2 leading-relaxed">
//                   {ev.description}
//                 </p>

//                 <Link
//                   to={`/events/${ev.id}`}
//                   className="inline-block mt-4 text-white font-semibold text-sm border-b border-white hover:text-gray-200 hover:border-gray-200 transition-colors duration-200"
//                 >
//                   View Details →
//                 </Link>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import API from "../api/api";
import Loader from "../components/common/Loader";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [loc, setLoc] = useState("");
  const [imageErrors, setImageErrors] = useState(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get("/events");
        setEvents(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleImageError = (eventId) => {
    setImageErrors(prev => new Set([...prev, eventId]));
  };

  const filtered = events.filter(
    (e) =>
      (e.title?.toLowerCase().includes(q.toLowerCase()) ||
        e.description?.toLowerCase().includes(q.toLowerCase())) &&
      (loc ? e.location?.toLowerCase().includes(loc.toLowerCase()) : true)
  );

  if (loading) return <Loader />;

  return (
    // EXACT BACKGROUND COLOR MATCH FROM YOUR LANDING PAGE
    <div className="relative bg-slate-950 bg-gradient-to-tr from-slate-950 via-indigo-950/30 to-slate-900 text-white scroll-smooth min-h-screen overflow-hidden p-6">
      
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
          onClick={() => navigate('/')}
          className="mb-8 flex items-center gap-2 px-5 py-2.5 rounded-xl 
                     bg-slate-900/40 backdrop-blur-md border border-white/5
                     hover:bg-slate-900/80 hover:border-cyan-500/30
                     transition-all duration-300 shadow-lg text-white font-medium"
        >
          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </motion.button>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center text-white mb-10 drop-shadow-lg">
          Explore Events 🎉
        </h1>

        {/* Search Filters */}
     <div className="flex flex-col sm:flex-row gap-4 mb-12 justify-center">
     <input
     className="px-4 py-3 rounded-xl w-full sm:w-1/2 text-white bg-slate-900/40 border-2 border-white/20 placeholder-gray-500 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-400 focus:outline-none transition duration-300 shadow-md backdrop-blur-sm"
     placeholder="🔍 Search events..."
     value={q}
     onChange={(e) => setQ(e.target.value)}
    />
    <input
      className="px-4 py-3 rounded-xl w-full sm:w-1/3 text-white bg-slate-900/40 border-2 border-white/20 placeholder-gray-500 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-400 focus:outline-none transition duration-300 shadow-md backdrop-blur-sm"
       placeholder="📍 Location"
       value={loc}
       onChange={(e) => setLoc(e.target.value)}
     />
    </div>

        {/* Event Grid */}
        {filtered.length === 0 ? (
          <p className="text-white text-center animate-pulse tracking-wide mt-12">
            No events found 😔
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filtered.map((ev, idx) => (
              <motion.div
                key={ev.id || idx}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                whileHover={{
                  scale: 1.03,
                  y: -5,
                  boxShadow: "0px 15px 30px rgba(6, 182, 212, 0.15)",
                }}
                whileTap={{ scale: 0.98 }}
                className="rounded-2xl transition-all duration-300 bg-slate-900/50 border border-white/5 hover:border-cyan-500/30 shadow-xl backdrop-blur-md overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Event Image */}
                  {ev.img_url && !imageErrors.has(ev.id) ? (
                    <img
                      src={ev.img_url}
                      alt={ev.title}
                      className="w-full h-48 object-cover border-b border-white/5"
                      onError={() => handleImageError(ev.id)}
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-indigo-950/40 to-slate-900/60 flex items-center justify-center border-b border-white/5">
                      <div className="text-center text-white">
                        <svg className="w-12 h-12 mx-auto mb-2 text-indigo-400/70" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                        <p className="text-xs text-white opacity-60">Event Image</p>
                      </div>
                    </div>
                  )}

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-white">{ev.title}</h3>
                    <p className="text-cyan-400 font-mono text-xs mt-1">📅 {ev.date}</p>
                    <p className="mt-3 text-white opacity-90 text-sm line-clamp-2 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    to={`/events/${ev.id}`}
                    className="inline-block text-cyan-400 font-semibold text-sm hover:text-cyan-300 transition-colors duration-200"
                  >
                    View Details →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}