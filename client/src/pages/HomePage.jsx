// // import React from "react";
// // import { Link } from "react-router-dom";

// // const HomePage = () => {
// //   return (
// //     <div className="relative flex flex-col items-center justify-center min-h-screen text-center overflow-hidden px-6">
// //       {/* Animated Gradient Background */}
// //       <div className="absolute inset-0 -z-10 bg-gradient-to-r from-gray-900 via-purple-900 to-black animate-gradient" />

// //       {/* Floating glowing circles */}
// //       <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
// //       <div className="absolute top-40 right-10 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
// //       <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

// //       {/* Page Content */}
// //       <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-lg mb-6">
// //         Smart Event Booking 🎉
// //       </h1>

// //       <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed">
// //         Browse events, book seats, and manage reservations with ease.
// //       </p>

// //       <Link
// //         to="/events"
// //         className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
// //       >
// //         🚀 Explore Events
// //       </Link>
// //     </div>
// //   );
// // };

// // export default HomePage;


// import React from "react";
// import { Link } from "react-router-dom";

// const HomePage = () => {
//   return (
//     <div className="relative flex flex-col items-center justify-center min-h-screen text-center overflow-hidden px-6">
//       {/* Animated Gradient Background */}
//       <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950 via-teal-950 to-black animate-gradient" />

//       {/* Floating glowing circles */}
//       <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
//       <div className="absolute top-40 right-10 w-72 h-72 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
//       <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-teal-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>

//       {/* Page Content */}
//       <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent drop-shadow-lg mb-6">
//         Smart Event Booking 🎉
//       </h1>

//       <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 leading-relaxed">
//         Browse events, book seats, and manage reservations with ease.
//       </p>

//       <Link
//         to="/events"
//         className="px-8 py-4 rounded-xl font-bold tracking-wide text-white bg-white/10 border border-white/20 shadow-lg hover:shadow-emerald-500/20 hover:bg-gradient-to-r hover:from-emerald-800/50 hover:to-teal-700/50 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300"
//       >
//         🚀 Explore Events
//       </Link>
//     </div>
//   );
// };

// export default HomePage;


import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  // Shared theme style for primary buttons (Matches landing & login pages)
  const btnStyle = "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-slate-950 shadow-cyan-500/10 hover:shadow-cyan-500/30";

  return (
    // Updated backdrop to match the solid slate-950 layout
    <div className="relative bg-slate-950 text-slate-100 flex flex-col items-center justify-center min-h-screen text-center overflow-hidden px-6 scroll-smooth">
      
      {/* Background Floating Ambient Orbs (Identical configuration to landing & login) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-10 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-emerald-500 rounded-full mix-blend-screen filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Page Heading with Updated Indigo-Cyan-Emerald Gradient */}
      <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-sm mb-6">
        Smart Event Booking 🎉
      </h1>

      {/* Description text optimized for deep dark mode readability */}
      <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
        Browse events, book seats, and manage reservations with ease.
      </p>

      {/* Main Call-to-Action Link with perfect theme alignment */}
      <Link
        to="/events"
        className={`px-8 py-4 rounded-xl font-bold tracking-wide transform hover:-translate-y-1 hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg ${btnStyle}`}
      >
        🚀 Explore Events
      </Link>
    </div>
  );
};

export default HomePage;