

import { useEffect, useState } from "react";
import API from "../api/api";
import useAuth from "../hooks/useAuth";
import AdminSidebar from "../components/admin/AdminSidebar";
import Loader from "../components/common/Loader";

const empty = {
  title: "",
  description: "",
  location: "",
  date: "",
  total_seats: "",
  available_seats: "",
  price: "",
  img: "", // stored in form, but backend gets img_url
};

export default function AdminDashboard() {
  const { auth } = useAuth();
  const [events, setEvents] = useState(null);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("date");

  // ✅ Helper to fix relative image paths but allow blob/http
  const getImageUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http") || path.startsWith("blob:")) return path;
    return `${API.defaults.baseURL}${path}`;
  };

  // ---- Load events ----
  const load = async () => {
    try {
      const { data } = await API.get("/events");
      setEvents(data || []);
    } catch (err) {
      console.error("Error loading events:", err);
      alert("Failed to load events");
    }
  };

  useEffect(() => {
    load();
    return () => {
      if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);
    };
  }, []); // eslint-disable-line

  if (!auth || auth.user?.role !== "admin") {
    return <div className="p-6">Admin access only.</div>;
  }

  // ---- Save (create or update) ----
  const save = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      let payload = { ...form };

      // ✅ ensure numeric values
      payload.total_seats = Number(payload.total_seats);
      payload.available_seats = Number(payload.available_seats);
      payload.price = Number(payload.price);

      // ✅ handle image upload
      if (file) {
        const formDataImg = new FormData();
        formDataImg.append("image", file);

        const res = await API.post("/events/upload", formDataImg, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        console.log("✅ Upload response:", res.data);
        payload.img_url = res.data.url; // backend should return url/path
      } else if (payload.img) {
        // if user entered image URL manually
        payload.img_url = payload.img;
      }

      // ✅ cleanup: backend should only get img_url
      delete payload.img;

      console.log("📤 Sending payload:", payload);

      if (editId) {
        await API.put(`/events/${editId}`, payload);
        alert("Event updated successfully!");
      } else {
        await API.post("/events", payload);
        alert("Event added successfully!");
      }

      // ✅ reset form
      setFile(null);
      setForm(empty);
      setEditId(null);
      setPreview("");
      load();
    } catch (err) {
      console.error("❌ Error saving event:", err.response?.data || err.message);
      alert("Failed to save event: " + (err.response?.data?.message || err.message));
    } finally {
      setSaving(false);
    }
  };

  // ---- Delete ----
  const del = async (id) => {
    if (confirm("Delete event?")) {
      try {
        await API.delete(`/events/${id}`);
        setEvents((prev) => prev.filter((ev) => ev.id !== id));
      } catch (err) {
        console.error("Delete error:", err);
        alert("Failed to delete event");
      }
    }
  };

  // ---- Edit ----
  const startEdit = (ev) => {
    setEditId(ev.id);
    setForm({
      title: ev.title || "",
      description: ev.description || "",
      location: ev.location || "",
      date: ev.date ? new Date(ev.date).toISOString().slice(0, 16) : "",
      total_seats: Number(ev.total_seats) || "",
      available_seats: Number(ev.available_seats) || "",
      price: Number(ev.price) || "",
      img: ev.img || ev.img_url || "",
    });
    setFile(null);

    // ✅ always normalize preview through getImageUrl
    setPreview(getImageUrl(ev.img || ev.img_url || ""));
  };

  // ---- Filter + Sort ----
  const filteredEvents = events
    ? [...events]
        .filter(
          (ev) =>
            ev.title?.toLowerCase().includes(search.toLowerCase()) ||
            ev.location?.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {
          if (sortBy === "date") return new Date(a.date) - new Date(b.date);
          if (sortBy === "price") return a.price - b.price;
          if (sortBy === "seats") return b.available_seats - a.available_seats;
          return 0;
        })
    : [];

  // ---- File Change ----
  const handleFileChange = (e) => {
    const f = e.target.files?.[0] || null;

    if (preview?.startsWith("blob:")) URL.revokeObjectURL(preview);

    setFile(f);

    if (f) {
      const blobUrl = URL.createObjectURL(f);
      setPreview(blobUrl);
      setForm((prev) => ({ ...prev, img: "" }));
    } else {
      setPreview(form.img || "");
    }
  };

  return (
    // EXACT BACKGROUND COLOR MATCH FROM THE LANDING PAGE
    <div className="relative flex min-h-screen bg-slate-950 bg-gradient-to-tr from-slate-950 via-indigo-950/20 to-slate-900 text-white overflow-hidden">
      
      {/* BRANDING AMBIENT BACKGROUND ORBS */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full mix-blend-screen filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full mix-blend-screen filter blur-[140px]"></div>
      </div>

      <AdminSidebar />
      
      <div className="flex-1 p-8 relative z-10 max-w-7xl mx-auto w-full">
        <h1 className="text-4xl font-extrabold mb-10 text-white tracking-tight">
          🎤 Manage Events
        </h1>

        {/* Management Form Container */}
        <form
          onSubmit={save}
          className="grid md:grid-cols-2 gap-6 bg-slate-900/40 border border-white/5 rounded-2xl p-8 shadow-2xl backdrop-blur-md"
        >
          {[{ key: "title", label: "📌 Event Title" },
            { key: "description", label: "📝 Description" },
            { key: "location", label: "📍 Location" }].map(({ key, label }) => (
            <div key={key} className="flex flex-col">
              <label className="text-sm font-medium text-slate-300 mb-2">{label}</label>
              <input
                required
                className="border border-white/10 bg-slate-950/40 px-4 py-2.5 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition duration-300"
                placeholder={label}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            </div>
          ))}

          {/* Date & Time */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-slate-300 mb-2">📅 Date & Time</label>
            <input
              type="datetime-local"
              required
              className="border border-white/10 bg-slate-950/40 px-4 py-2.5 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition duration-300"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>

          {/* Numeric Inputs */}
          {[{ key: "total_seats", label: "💺 Total Seats" },
            { key: "available_seats", label: "🎟 Available Seats" },
            { key: "price", label: "💰 Ticket Price (₹)" }].map(({ key, label }) => (
            <div key={key} className="flex flex-col">
              <label className="text-sm font-medium text-slate-300 mb-2">{label}</label>
              <input
                type="number"
                min="0"
                required
                className="border border-white/10 bg-slate-950/40 px-4 py-2.5 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition duration-300"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={label}
              />
            </div>
          ))}

          {/* Image URL + File upload + Preview Layout */}
          <div className="col-span-full grid md:grid-cols-3 gap-6 items-start mt-2">
            <div className="md:col-span-2 flex flex-col space-y-4">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-slate-300 mb-2">🖼 Image URL</label>
                <input
                  type="text"
                  placeholder="Paste image URL (or upload below)"
                  className="border border-white/10 bg-slate-950/40 px-4 py-2.5 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition duration-300"
                  value={form.img}
                  onChange={(e) => {
                    setForm({ ...form, img: e.target.value });
                    setPreview(e.target.value);
                    setFile(null);
                  }}
                />
              </div>
              
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">
                  📁 Upload from device
                </label>
                <input
                  key={file ? file.name : "empty"} // ✅ force reset
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="text-sm w-full text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-slate-800 file:text-cyan-400 hover:file:bg-slate-700 transition duration-300 cursor-pointer"
                />
                <div className="text-xs text-slate-400 mt-2">
                  If you upload a file, it will be securely synchronized to our servers and applied as your image asset path.
                </div>
              </div>
            </div>

            {/* Micro Image Preview Card */}
            <div className="bg-slate-950/50 border border-white/5 rounded-xl p-3 flex items-center justify-center min-h-[160px] shadow-inner">
              {preview ? (
                <img
                  src={
                    preview.startsWith("blob:") || preview.startsWith("http")
                      ? preview
                      : getImageUrl(preview)
                  }
                  alt="preview"
                  className="w-full h-36 object-cover rounded-lg shadow-md border border-white/5"
                />
              ) : (
                <div className="text-xs text-slate-500 text-center tracking-wide leading-relaxed">
                  Image preview display<br />(URL linked or uploaded asset)
                </div>
              )}
            </div>
          </div>

          {/* Core Action CTA Button */}
          <button
            disabled={saving}
            className="col-span-full bg-gradient-to-r from-cyan-500 to-indigo-500 hover:opacity-90 active:scale-[0.99] transform transition text-white px-6 py-3.5 rounded-xl shadow-lg shadow-cyan-500/10 font-bold tracking-wide disabled:opacity-40 disabled:pointer-events-none"
          >
            {saving ? "⏳ Saving Changes..." : editId ? "✨ Update Live Event" : "🚀 Launch Event"}
          </button>
        </form>

        {/* Search Matrix Panel */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mt-12 gap-4">
          <input
            type="text"
            placeholder="🔍 Search live listings by title or location..."
            className="px-4 py-2.5 rounded-xl bg-slate-900/40 border border-white/10 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 w-full md:w-1/2 text-white placeholder-slate-500 transition duration-300"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="px-4 py-2.5 rounded-xl bg-slate-900/40 border border-white/10 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 text-slate-200 transition duration-300 cursor-pointer"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date" className="bg-slate-950">📅 Sort by Date</option>
            <option value="price" className="bg-slate-950">💰 Sort by Price</option>
            <option value="seats" className="bg-slate-950">💺 Sort by Available Capacity</option>
          </select>
        </div>

        {/* Event Matrix List */}
        {!events ? (
          <Loader />
        ) : (
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="border border-white/5 bg-slate-900/30 rounded-2xl p-6 shadow-xl backdrop-blur-md hover:border-cyan-500/20 hover:shadow-cyan-500/5 transition duration-300"
              >
                <div className="flex gap-5">
                  {ev.img || ev.img_url ? (
                    <img
                      src={getImageUrl(ev.img || ev.img_url)}
                      alt={ev.title}
                      className="w-32 h-24 object-cover rounded-xl shadow-md border border-white/5 flex-shrink-0"
                    />
                  ) : (
                    <div className="w-32 h-24 bg-slate-950/60 border border-white/5 rounded-xl flex items-center justify-center text-xs text-slate-500 font-medium flex-shrink-0">
                      No Media
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xl text-white truncate">
                      {ev.title}
                    </div>
                    <div className="text-sm text-slate-400 mt-1 truncate">
                      {ev.date
                        ? new Date(ev.date).toLocaleString()
                        : "No date Scheduled"}{" "}
                      • {ev.location}
                    </div>
                    <div className="text-sm mt-3 flex flex-wrap gap-x-2 text-slate-300">
                      <span>Seats:</span>
                      <span className="text-cyan-400 font-semibold">
                        {ev.available_seats}
                      </span>{" "}
                      <span className="text-slate-600">/</span> 
                      <span>{ev.total_seats}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-emerald-400 font-semibold">
                        ₹{ev.price}
                      </span>
                    </div>

                    <div className="mt-5 flex gap-5 border-t border-white/5 pt-3 text-sm font-semibold">
                      <button
                        onClick={() => startEdit(ev)}
                        className="text-cyan-400 hover:text-cyan-300 transition duration-200 flex items-center gap-1"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => del(ev.id)}
                        className="text-rose-400 hover:text-rose-300 transition duration-200 flex items-center gap-1"
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredEvents.length === 0 && (
              <div className="text-center text-slate-500 py-12 col-span-full font-medium tracking-wide border border-dashed border-white/5 rounded-2xl bg-slate-900/10">
                ❌ No matching event instances cataloged.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}



