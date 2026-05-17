
// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function BookingForm({ eventId, price, onSubmit }) {
//   const [quantity, setQuantity] = useState(1);
//   const total = (Number(price) || 0) * quantity;

//   return (
//     <motion.form
//       onSubmit={(e) => {
//         e.preventDefault();
//         onSubmit({ quantity, event_id: eventId });
//       }}
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//       className="space-y-4 w-full max-w-sm mx-auto p-6 
//                  rounded-2xl shadow-xl backdrop-blur-md 
//                  bg-gradient-to-br from-purple-800/80 via-pink-700/80 to-purple-900/80 
//                  border border-white/20"
//     >
//       {/* Quantity Label */}
//       <label className="block text-lg font-semibold text-white/90">
//         🎟️ Select Tickets
//       </label>

//       {/* Quantity Input */}
//       <motion.input
//         type="number"
//         min="1"
//         value={quantity}
//         onChange={(e) => setQuantity(Number(e.target.value))}
//         required
//         whileFocus={{ scale: 1.05, boxShadow: "0px 0px 15px rgba(255,0,150,0.6)" }}
//         className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-900 
//                    font-medium border-2 border-pink-400/50 focus:outline-none
//                    shadow-md"
//       />

//       {/* Total Amount */}
//       <div className="text-lg font-bold text-pink-200">
//         💰 Total: <span className="text-white">₹{total.toFixed(2)}</span>
//       </div>

//       {/* Book Now Button */}
//       <motion.button
//         type="submit"
//         whileHover={{
//           scale: 1.1,
//           boxShadow: "0px 8px 25px rgba(255, 0, 150, 0.6)",
//         }}
//         whileTap={{ scale: 0.95 }}
//         className="w-full bg-gradient-to-r from-pink-500 via-purple-600 to-pink-700 
//                    text-white font-bold py-3 rounded-xl shadow-lg text-lg
//                    transition-all duration-300"
//       >
//         🚀 Book Now
//       </motion.button>
//     </motion.form>
//   );
// }



import { useState } from "react";
import { motion } from "framer-motion";

export default function BookingForm({ eventId, price, onSubmit }) {
  const [quantity, setQuantity] = useState(1);
  const total = (Number(price) || 0) * quantity;

  return (
    <motion.form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ quantity, event_id: eventId });
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-5 w-full max-w-sm mx-auto p-6 
                 rounded-2xl backdrop-blur-md 
                 bg-slate-900/80 border border-slate-800
                 shadow-2xl shadow-slate-950/50"
    >
      {/* Quantity Label */}
      <label className="block text-lg font-semibold text-slate-200">
        🎟️ Select Tickets
      </label>

      {/* Quantity Input */}
      <motion.input
        type="number"
        min="1"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        required
        whileFocus={{ 
          scale: 1.02, 
          boxShadow: "0px 0px 15px rgba(16, 185, 129, 0.2)" 
        }}
        className="w-full px-4 py-3 rounded-xl bg-slate-800 text-slate-100 
                   font-medium border border-slate-700 focus:border-emerald-500
                   focus:outline-none transition-colors shadow-inner"
      />

      {/* Total Amount */}
      <div className="text-md font-medium text-slate-400 flex justify-between items-center px-1">
        <span>Total Amount:</span>
        <span className="text-xl font-bold text-emerald-400">₹{total.toFixed(2)}</span>
      </div>

      {/* Book Now Button */}
      <motion.button
        type="submit"
        whileHover={{
          scale: 1.02,
          boxShadow: "0px 4px 20px rgba(16, 185, 129, 0.25)",
        }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-emerald-500 hover:bg-emerald-600 
                   text-slate-950 font-bold py-3 rounded-xl shadow-lg text-lg
                   transition-all duration-300"
      >
        🚀 Book Now
      </motion.button>
    </motion.form>
  );
}
