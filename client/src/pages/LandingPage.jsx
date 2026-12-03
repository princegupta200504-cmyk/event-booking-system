import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, Ticket, Users } from "lucide-react";
import axios from "axios";

export default function LandingPage() {
  const [recentEvents, setRecentEvents] = useState([]);

  // Fetch events from API when component mounts
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get("https://event-booking-system-w1t4.onrender.com/api/events");
        setRecentEvents(res.data); // assuming backend returns an array
      } catch (err) {
        console.error("Failed to fetch events:", err);
      }
    };
    fetchEvents();
  }, []);

  // Shared theme style for primary buttons
  const btnStyle = "bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 text-slate-950 shadow-cyan-500/10 hover:shadow-cyan-500/30";

  return (
    // Updated Background Combo: Slate-950 into an organic Indigo/Slate mesh gradient
    <div className="relative bg-slate-950 bg-gradient-to-tr from-slate-950 via-indigo-950/30 to-slate-900 text-white scroll-smooth min-h-screen overflow-hidden">

      {/* Background Floating Ambient Orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full mix-blend-screen filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full mix-blend-screen filter blur-[140px] animation-delay-4000"></div>
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full mix-blend-screen filter blur-[100px] animation-delay-2000"></div>
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-28 px-6 relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-white drop-shadow-md">
          Smart Event Booking 🎉
        </h1>
        <p className="text-lg md:text-xl text-white opacity-95 mb-8 max-w-2xl">
          Discover events, book your seats instantly, and manage reservations — all in one place.
        </p>
        <Link
          to="/events"
          className={`px-8 py-3 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg ${btnStyle}`}
        >
          Explore Events
        </Link>
      </section>

      {/* Features Row */}
      <section className="bg-slate-900/40 backdrop-blur-md py-12 border-t border-b border-white/5">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-6">
          <div className="p-6 rounded-xl bg-slate-950/40 border border-white/5 hover:border-indigo-500/20 hover:bg-slate-900/60 transition duration-300 hover:scale-105 shadow-lg">
            <Calendar size={36} className="mx-auto mb-3 text-indigo-400" />
            <h3 className="text-xl font-semibold text-white">Easy Scheduling</h3>
            <p className="text-white opacity-85 text-sm mt-1">
              Browse and discover upcoming events effortlessly.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-slate-950/40 border border-white/5 hover:border-cyan-500/20 hover:bg-slate-900/60 transition duration-300 hover:scale-105 shadow-lg">
            <Ticket size={36} className="mx-auto mb-3 text-cyan-400" />
            <h3 className="text-xl font-semibold text-white">Quick Booking</h3>
            <p className="text-white opacity-85 text-sm mt-1">
              Reserve seats instantly with just a few clicks.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-slate-950/40 border border-white/5 hover:border-emerald-500/20 hover:bg-slate-900/60 transition duration-300 hover:scale-105 shadow-lg">
            <Users size={36} className="mx-auto mb-3 text-emerald-400" />
            <h3 className="text-xl font-semibold text-white">For Everyone</h3>
            <p className="text-white opacity-85 text-sm mt-1">
              Join thousands of people enjoying SmartEvent.
            </p>
          </div>
        </div>
      </section>

      {/* Recent Events */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-white mb-12">🎟️ Recent Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentEvents.length > 0 ? (
              recentEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-6 rounded-xl bg-slate-900/50 border border-white/5 hover:border-cyan-500/30 backdrop-blur-md
                             hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/5 transition duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{event.title}</h3>
                    <p className="text-sm text-white opacity-90 mb-1">{event.date}</p>
                    <p className="text-sm text-white opacity-80">{event.location}</p>
                  </div>
                  <Link
                    to={`/events/${event.id}`}
                    className="inline-block mt-4 text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
                  >
                    View Details →
                  </Link>
                </div>
              ))
            ) : (
              <p className="col-span-1 md:col-span-3 text-center text-white opacity-70">No events found.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}