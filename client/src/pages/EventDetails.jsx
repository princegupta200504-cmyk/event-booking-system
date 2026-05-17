


// import { useEffect, useState, useContext } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import API from "../api/api";
// import Loader from "../components/common/Loader";
// import useAuth from "../hooks/useAuth";
// import { BookingContext } from "../context/BookingContext";
// import { motion, AnimatePresence } from "framer-motion";
// import BookingForm from "../components/events/BookingForm";

// export default function EventDetails() {
//   const { id } = useParams();
//   const [event, setEvent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const { auth } = useAuth();
//   const { setLastBooking } = useContext(BookingContext);
//   const nav = useNavigate();
//   const [imageError, setImageError] = useState(false);

//   const [ticketPopup, setTicketPopup] = useState(null);

//   useEffect(() => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//     (async () => {
//       try {
//         const { data } = await API.get(`/events/${id}`);
//         setEvent(data);
//       } catch (e) {
//         console.error(e);
//       } finally {
//         setLoading(false);
//       }
//     })();
//   }, [id]);

//   const handleBook = async ({ quantity, event_id }) => {
//     if (!auth) return nav("/login");
//     try {
//       const { data } = await API.post("/bookings", { event_id, quantity });
//       setLastBooking({
//         event: event.title,
//         quantity,
//         total: data.total_amount,
//       });

//       setTicketPopup({
//         event: event.title,
//         qty: quantity,
//         total: data.total_amount,
//         date: event.date,
//         location: event.location,
//       });
//     } catch (e) {
//       alert(e?.response?.data?.message || "Booking failed");
//     }
//   };

//   const handleDownloadTicket = () => {
//     console.log("Downloading ticket...");
//     setTicketPopup(null);
//     nav("/bookings");
//   };

//   const handleImageError = () => {
//     setImageError(true);
//   };

//   if (loading) return <Loader />;
//   if (!event) return <div className="p-6 text-white">Event not found.</div>;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-950 to-black max-w-7xl mx-auto p-6">
//       {/* Back Arrow Button */}
//       <motion.button
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         whileHover={{ scale: 1.1, x: -5 }}
//         whileTap={{ scale: 0.95 }}
//         onClick={() => nav('/events')}
//         className="mb-8 flex items-center gap-2 px-4 py-2 rounded-xl 
//                    bg-white/5 backdrop-blur-lg border border-emerald-500/20 
//                    hover:bg-gradient-to-r hover:from-emerald-800/40 hover:to-teal-700/40
//                    transition-all duration-300 shadow-lg text-white"
//       >
//         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
//         </svg>
//         Back to Events
//       </motion.button>

//       {/* 🎟 Ticket Popup */}
//       <AnimatePresence>
//         {ticketPopup && (
//           <motion.div
//             className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//           >
//             <motion.div
//               initial={{ scale: 0.8 }}
//               animate={{ scale: 1 }}
//               exit={{ scale: 0.8 }}
//               transition={{ type: "spring", stiffness: 120 }}
//               className="bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-2xl w-[380px] p-6 relative overflow-hidden"
//             >
//               <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-4 bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"></div>

//               <h2 className="text-2xl font-bold text-purple-700 text-center mb-3">
//                 🎟 Your Ticket
//               </h2>

//               <div className="border-t border-b border-dashed border-gray-400 py-4 space-y-2">
//                 <p className="text-lg font-semibold text-gray-800">{ticketPopup.event}</p>
//                 <p className="text-sm text-gray-600">📍 {ticketPopup.location}</p>
//                 <p className="text-sm text-gray-600">
//                   📅 {new Date(ticketPopup.date).toLocaleString()}
//                 </p>
//                 <p className="text-sm text-gray-700">Seats: {ticketPopup.qty}</p>
//                 <p className="text-md font-bold text-purple-800">
//                   💰 Total: ₹{ticketPopup.total}
//                 </p>
//               </div>

//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleDownloadTicket}
//                 className="w-full mt-5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white py-3 rounded-xl font-semibold shadow-md"
//               >
//                 ⬇️ Download Ticket
//               </motion.button>

//               <button
//                 onClick={() => setTicketPopup(null)}
//                 className="absolute top-3 right-4 text-gray-500 hover:text-red-500 text-lg"
//               >
//                 ✕
//               </button>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Event + Booking Form */}
//       <div className="grid md:grid-cols-2 gap-10 mt-10">
//         {/* 🎤 Event Details WITH image */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           whileHover={{ 
//             scale: 1.04,
//             rotateX: 4,
//             rotateY: -4,
//             boxShadow: "0px 20px 40px rgba(16, 185, 129, 0.15), 0px 10px 20px rgba(0,0,0,0.4)"
//           }}
//           transition={{ type: "spring", stiffness: 180, damping: 15 }}
//           className="rounded-2xl transform-gpu perspective-1000 transition-all duration-500 bg-white/5 border border-emerald-500/10 shadow-xl backdrop-blur-lg overflow-hidden"
//         >
//           {/* 🖼 Event Image */}
//           {event.img_url && !imageError ? (
//             <img
//               src={event.img_url}
//               alt={event.title}
//               className="w-full h-60 object-cover"
//               onError={handleImageError}
//             />
//           ) : (
//             <div className="w-full h-60 bg-gradient-to-br from-emerald-800/50 to-teal-900/50 flex items-center justify-center">
//               <div className="text-center text-white">
//                 <svg className="w-16 h-16 mx-auto mb-2 opacity-60" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
//                 </svg>
//                 <p className="text-sm opacity-80">Event Image</p>
//               </div>
//             </div>
//           )}

//           {/* Card Content */}
//           <div className="p-8 text-white">
//             <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-3">{event.title}</h2>
//             <p className="text-gray-300 mb-4">{event.description}</p>
//             <div className="space-y-2 text-gray-200">
//               <div><b>Date:</b> {new Date(event.date).toLocaleString()}</div>
//               <div><b>Location:</b> {event.location}</div>
//               <div><b>Price:</b> ₹{event.price}</div>
//               <div><b>Available Seats:</b> {event.available_seats}</div>
//             </div>
//           </div>
//         </motion.div>

//         {/* 🎟 Booking Form */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           whileHover={{ 
//             scale: 1.04,
//             rotateX: 4,
//             rotateY: 4,
//             boxShadow: "0px 20px 40px rgba(16, 185, 129, 0.15), 0px 10px 20px rgba(0,0,0,0.4)"
//           }}
//           transition={{ type: "spring", stiffness: 180, damping: 15 }}
//           className="rounded-2xl transform-gpu perspective-1000 transition-all duration-500 bg-white/5 border border-emerald-500/10 shadow-xl backdrop-blur-lg overflow-hidden"
//         >
//           <div className="p-8">
//             <h3 className="text-xl font-semibold text-white mb-4">🎟 Book Your Tickets</h3>
//             <BookingForm eventId={event.id} price={event.price} onSubmit={handleBook} />
//           </div>
//         </motion.div>
//       </div>

//       {/* 🎉 Event Highlights Section */}
//       <div className="mt-20">
//         <h2 className="text-3xl md:text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 mb-12 drop-shadow-lg">
//           ✨ Event Highlights
//         </h2>

//         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
//           {[
//             { title: "🎶 Live Performances", desc: "Experience electrifying shows with immersive lights & sound from top artists." },
//             { title: "🤝 Networking Lounge", desc: "Meet, connect, and collaborate with like-minded people in a premium lounge setup." },
//             { title: "🛍️ Exclusive Merch", desc: "Get your hands on limited edition event merchandise & collectibles." },
//           ].map((item, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 40 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: i * 0.1, duration: 0.6 }}
//               whileHover={{
//                 scale: 1.05,
//                 rotateX: 4,
//                 rotateY: -4,
//                 boxShadow: "0px 20px 40px rgba(16, 185, 129, 0.15), 0px 10px 20px rgba(0,0,0,0.4)"
//               }}
//               className="rounded-2xl transform-gpu perspective-1000 transition-all duration-500 bg-white/5 border border-emerald-500/10 shadow-xl backdrop-blur-lg overflow-hidden cursor-pointer"
//             >
//               <div className="p-6 sm:p-8">
//                 <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{item.title}</h3>
//                 <p className="text-sm sm:text-base text-gray-200 leading-relaxed">{item.desc}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/api";
import Loader from "../components/common/Loader";
import useAuth from "../hooks/useAuth";
import { BookingContext } from "../context/BookingContext";
import { motion, AnimatePresence } from "framer-motion";
import BookingForm from "../components/events/BookingForm";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const { auth } = useAuth();
  const { setLastBooking } = useContext(BookingContext);
  const nav = useNavigate();
  const [imageError, setImageError] = useState(false);

  const [ticketPopup, setTicketPopup] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    (async () => {
      try {
        const { data } = await API.get(`/events/${id}`);
        setEvent(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleBook = async ({ quantity, event_id }) => {
    if (!auth) return nav("/login");
    try {
      const { data } = await API.post("/bookings", { event_id, quantity });
      setLastBooking({
        event: event.title,
        quantity,
        total: data.total_amount,
      });

      setTicketPopup({
        event: event.title,
        qty: quantity,
        total: data.total_amount,
        date: event.date,
        location: event.location,
      });
    } catch (e) {
      alert(e?.response?.data?.message || "Booking failed");
    }
  };

  const handleDownloadTicket = () => {
    console.log("Downloading ticket...");
    setTicketPopup(null);
    nav("/bookings");
  };

  const handleImageError = () => {
    setImageError(true);
  };

  if (loading) return <Loader />;
  if (!event) return <div className="p-6 text-white">Event not found.</div>;

  return (
    <div className="relative bg-slate-950 bg-gradient-to-tr from-slate-950 via-indigo-950/30 to-slate-900 text-white scroll-smooth min-h-screen overflow-hidden p-6">
      
      {/* Floating Background Ambient Orbs */}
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
          onClick={() => nav('/events')}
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

        {/* Ticket Popup Modal */}
        <AnimatePresence>
          {ticketPopup && (
            <motion.div
              className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ type: "spring", stiffness: 120 }}
                className="bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-2xl shadow-2xl w-[380px] p-6 relative overflow-hidden"
              >
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-4 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>

                <h2 className="text-2xl font-bold text-purple-700 text-center mb-3">
                  🎟 Your Ticket
                </h2>

                <div className="border-t border-b border-dashed border-gray-400 py-4 space-y-2">
                  <p className="text-lg font-semibold text-gray-800">{ticketPopup.event}</p>
                  <p className="text-sm text-gray-600">📍 {ticketPopup.location}</p>
                  <p className="text-sm text-gray-600">
                    📅 {new Date(ticketPopup.date).toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-700">Seats: {ticketPopup.qty}</p>
                  <p className="text-md font-bold text-purple-800">
                    💰 Total: ₹{ticketPopup.total}
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownloadTicket}
                  className="w-full mt-5 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-md"
                >
                  ⬇️ Download Ticket
                </motion.button>

                <button
                  onClick={() => setTicketPopup(null)}
                  className="absolute top-3 right-4 text-gray-500 hover:text-red-500 text-lg"
                >
                  ✕
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Interface Layout Panel Split */}
        <div className="grid md:grid-cols-2 gap-10 mt-10">
          
          {/* Event Content Presentation Block */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ 
              scale: 1.02,
              y: -4,
              boxShadow: "0px 15px 30px rgba(6, 182, 212, 0.15)"
            }}
            transition={{ type: "spring", stiffness: 180, damping: 15 }}
            className="rounded-2xl transition-all duration-300 bg-slate-900/50 border border-white/5 hover:border-cyan-500/20 shadow-xl backdrop-blur-md overflow-hidden"
          >
            {event.img_url && !imageError ? (
              <img
                src={event.img_url}
                alt={event.title}
                className="w-full h-60 object-cover"
                onError={handleImageError}
              />
            ) : (
              <div className="w-full h-60 bg-gradient-to-br from-indigo-950/40 to-slate-900/60 flex items-center justify-center">
                <div className="text-center text-white">
                  <svg className="w-16 h-16 mx-auto mb-2 text-indigo-400/70" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm opacity-80">Event Image</p>
                </div>
              </div>
            )}

            <div className="p-8 text-white">
              <h2 className="text-3xl font-bold text-white drop-shadow-lg mb-3">{event.title}</h2>
              <p className="text-gray-300 mb-4">{event.description}</p>
              <div className="space-y-2 text-gray-200">
                <div><b>Date:</b> {new Date(event.date).toLocaleString()}</div>
                <div><b>Location:</b> {event.location}</div>
                <div><b>Price:</b> ₹{event.price}</div>
                <div><b>Available Seats:</b> {event.available_seats}</div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Booking Module Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ 
              scale: 1.02,
              y: -4,
              boxShadow: "0px 15px 30px rgba(6, 182, 212, 0.15)"
            }}
            transition={{ type: "spring", stiffness: 180, damping: 15 }}
            className="rounded-2xl transition-all duration-300 bg-slate-900/50 border border-white/5 hover:border-cyan-500/20 shadow-xl backdrop-blur-md overflow-hidden"
          >
            <div className="p-8">
              <h3 className="text-xl font-semibold text-white mb-4">🎟 Book Your Tickets</h3>
              <BookingForm eventId={event.id} price={event.price} onSubmit={handleBook} />
            </div>
          </motion.div>
        </div>

        {/* Feature Highlights Grid Section */}
        <div className="mt-20">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center text-white mb-12 drop-shadow-lg">
            ✨ Event Highlights
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "🎶 Live Performances", desc: "Experience electrifying shows with immersive lights & sound from top artists." },
              { title: "🤝 Networking Lounge", desc: "Meet, connect, and collaborate with like-minded people in a premium lounge setup." },
              { title: "🛍️ Exclusive Merch", desc: "Get your hands on limited edition event merchandise & collectibles." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{
                  scale: 1.03,
                  y: -4,
                  boxShadow: "0px 15px 30px rgba(6, 182, 212, 0.15)"
                }}
                className="rounded-2xl transition-all duration-300 bg-slate-900/50 border border-white/5 hover:border-cyan-500/20 shadow-xl backdrop-blur-md overflow-hidden cursor-pointer"
              >
                <div className="p-6 sm:p-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-gray-200 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}