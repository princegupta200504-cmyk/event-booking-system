

// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// export default function EventCard({ ev }) {
//   const backendUrl = "https://event-booking-system-w1t4.onrender.com"; // ✅ backend URL
//   let imageUrl = null;

//   // ✅ Check if `ev.img` is a full URL or just a filename
//   if (ev.img) {
//     if (ev.img.startsWith("http://") || ev.img.startsWith("https://")) {
//       imageUrl = ev.img; // direct external URL
//     } else {
//       imageUrl = `${backendUrl}/uploads/${ev.img}`; // file stored in backend uploads folder
//     }
//   }

//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       whileTap={{ scale: 0.98 }}
//       className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden 
//                  hover:shadow-2xl transition-all duration-300 flex flex-col"
//     >
//       {/* Event Image */}
//       {imageUrl && (
//         <motion.img
//           src={imageUrl}
//           alt={ev.title}
//           className="h-48 w-full object-cover"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.5 }}
//         />
//       )}

//       {/* Card Content */}
//       <div className="p-4 flex flex-col flex-grow">
//         <h3 className="text-xl font-bold text-gray-800 mb-1">{ev.title}</h3>
//         <p className="text-sm text-gray-600 flex items-center">
//           📅 {new Date(ev.date).toLocaleString()}
//         </p>
//         <p className="text-sm text-gray-600">📍 {ev.location}</p>

//         <div className="flex justify-between items-center mt-3">
//           <span className="text-lg font-semibold text-indigo-600">
//             ₹{ev.price}
//           </span>
//           <span
//             className={`text-xs px-3 py-1 rounded-full font-medium 
//               ${
//                 ev.available_seats > 0
//                   ? "bg-green-100 text-green-700"
//                   : "bg-red-100 text-red-700"
//               }`}
//           >
//             {ev.available_seats} seats
//           </span>
//         </div>

//         {/* Button */}
//         <Link
//           to={`/events/${ev.id}`}
//           className="mt-4 w-full inline-block text-center py-2 
//                      bg-gradient-to-r from-indigo-500 to-purple-600 text-white 
//                      rounded-lg font-medium shadow hover:from-indigo-600 
//                      hover:to-purple-700 transition-all duration-300"
//         >
//           View Details →
//         </Link>
//       </div>
//     </motion.div>
//   );
// }



import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function EventCard({ ev }) {
  const backendUrl = "https://event-booking-system-w1t4.onrender.com"; // ✅ backend URL
  let imageUrl = null;

  // ✅ Check if `ev.img` is a full URL or just a filename
  if (ev.img) {
    if (ev.img.startsWith("http://") || ev.img.startsWith("https://")) {
      imageUrl = ev.img; // direct external URL
    } else {
      imageUrl = `${backendUrl}/uploads/${ev.img}`; // file stored in backend uploads folder
    }
  }

  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -4,
        boxShadow: "0px 10px 30px rgba(16, 185, 129, 0.15)"
      }}
      whileTap={{ scale: 0.98 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl shadow-slate-950/50 flex flex-col transition-all duration-300"
    >
      {/* Event Image */}
      {imageUrl && (
        <div className="relative overflow-hidden h-48 w-full">
          <motion.img
            src={imageUrl}
            alt={ev.title}
            className="h-full w-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        </div>
      )}

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-100 mb-2 tracking-tight">
          {ev.title}
        </h3>

        <div className="space-y-1 mb-4">
          <p className="text-sm text-slate-400 flex items-center gap-2">
            <span>📅</span> {new Date(ev.date).toLocaleString()}
          </p>
          <p className="text-sm text-slate-400 flex items-center gap-2">
            <span>📍</span> {ev.location}
          </p>
        </div>

        <div className="flex justify-between items-center mt-auto pt-3 border-t border-slate-800">
          <span className="text-xl font-bold text-emerald-500">
            ₹{ev.price}
          </span>
          <span
            className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${ev.available_seats > 0
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                : "bg-rose-400/10 text-rose-400 border-rose-400/20"
              }`}
          >
            {ev.available_seats > 0 ? `${ev.available_seats} seats` : "Sold Out"}
          </span>
        </div>

        {/* Button */}
        <Link
          to={`/events/${ev.id}`}
          className="mt-5 w-full inline-block text-center py-2.5 
                     bg-slate-800 hover:bg-emerald-500 
                     text-slate-100 hover:text-slate-950 
                     border border-slate-800 hover:border-emerald-500
                     rounded-xl font-semibold shadow-md transition-all duration-300"
        >
          View Details →
        </Link>
      </div>
    </motion.div>
  );
}