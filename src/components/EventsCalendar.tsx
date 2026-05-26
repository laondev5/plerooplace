import { useState, useMemo, FormEvent } from "react";
import { EVENTS } from "../data";
import { ChurchEvent } from "../types";
import { Calendar as CalendarIcon, List, MapPin, Clock, Users, CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function EventsCalendar() {
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [selectedEvent, setSelectedEvent] = useState<ChurchEvent | null>(null);
  
  // Track RSVP counts locally so they increment dynamically on register!
  const [rsvpDatabase, setRsvpDatabase] = useState<{ [id: string]: number }>(
    EVENTS.reduce((acc, ev) => ({ ...acc, [ev.id]: ev.rsvpCount }), {})
  );

  const [rsvpForms, setRsvpForms] = useState<{ [id: string]: { name: string; whatsapp: string } }>({});
  const [registeredEvents, setRegisteredEvents] = useState<{ [id: string]: boolean }>({});

  const handleRsvpSubmit = (eventId: string, e: FormEvent) => {
    e.preventDefault();
    const form = rsvpForms[eventId];
    if (!form?.name || !form?.whatsapp) return;

    // Increment count by 1
    setRsvpDatabase((prev) => ({
      ...prev,
      [eventId]: (prev[eventId] || 0) + 1
    }));

    setRegisteredEvents((prev) => ({
      ...prev,
      [eventId]: true
    }));
  };

  const handleInputChange = (eventId: string, field: "name" | "whatsapp", value: string) => {
    setRsvpForms((prev) => ({
      ...prev,
      [eventId]: {
        ...(prev[eventId] || { name: "", whatsapp: "" }),
        [field]: value
      }
    }));
  };

  // Pre-generate June 2026 Calendar grid mapping
  // June 2026 starts on a Monday. 30 Days.
  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = 1; i <= 30; i++) {
      const dateString = `2026-06-${i.toString().padStart(2, "0")}`;
      const dayEvents = EVENTS.filter((ev) => ev.dateRaw === dateString);
      days.push({
        num: i,
        dateString,
        events: dayEvents
      });
    }
    return days;
  }, []);

  return (
    <div className="pt-24 min-h-screen bg-[#0A0A0A] text-white">
      {/* Upper Title banner section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-gray-900 animate-fadeIn">
        <div>
          <span className="text-[#FFC700] font-mono text-xs font-bold tracking-widest block uppercase">
            CHRONICLES OF AWAKENING
          </span>
          <h1 className="text-4xl md:text-5xl font-display tracking-wider text-white mt-1">
            UPCOMING GATHERINGS
          </h1>
          <p className="text-gray-400 font-sans text-xs mt-1">
            Keep pace with conferences, outreaches, and dynamic night services across Kaduna.
          </p>
        </div>

        {/* List View vs Calendar View Toggles */}
        <div className="flex bg-[#0E0E0E] p-1.5 rounded-xl border border-gray-800">
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer focus:outline-none ${
              viewMode === "list"
                ? "bg-[#FFC700] text-[#0A0A0A]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <List className="w-4 h-4" />
            LIST CARD VIEW
          </button>
          <button
            onClick={() => setViewMode("calendar")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer focus:outline-none ${
              viewMode === "calendar"
                ? "bg-[#7B2FBE] text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            JUNE 2026 CALENDAR
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <AnimatePresence mode="wait">
          {viewMode === "list" ? (
            /* List View Card Grid */
            <motion.div 
              key="list-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {EVENTS.map((item) => {
                const currentRsvpCount = rsvpDatabase[item.id] || item.rsvpCount;
                const isRegistered = registeredEvents[item.id];

                return (
                  <motion.div
                    whileHover={{ y: -4 }}
                    key={item.id}
                    className="bg-[#0E0E0E] rounded-3xl border border-gray-800 hover:border-[#FFC700] transition-all duration-300 overflow-hidden group flex flex-col md:flex-row shadow-xl"
                  >
                    <div className="w-full md:w-2/5 h-48 md:h-auto relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md rounded-full px-3 py-1 text-[10px] font-mono text-[#FFC700] border border-gray-800 uppercase tracking-widest font-bold">
                        {item.category}
                      </div>
                    </div>

                    <div className="p-6 w-full md:w-3/5 flex flex-col justify-between">
                      <div className="space-y-3">
                        <span className="text-gray-400 font-mono text-xs flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#FFC700]" />
                          {item.dateTime}
                        </span>
                        <h3 className="text-xl font-display tracking-widest text-white leading-tight group-hover:text-[#FFC700] transition-colors uppercase">
                          {item.title}
                        </h3>
                        <p className="text-gray-400 text-xs font-sans line-clamp-2">{item.description}</p>
                      </div>

                      <div className="pt-4 border-t border-gray-900 flex justify-between items-center gap-4 mt-4">
                        <div className="flex items-center gap-1.5 text-xs text-[#B0B0B0] font-mono">
                          <Users className="w-4 h-4 text-[#7B2FBE]" />
                          <span>{currentRsvpCount} RSVP'D</span>
                        </div>

                        <button
                          onClick={() => setSelectedEvent(item)}
                          className="bg-transparent border border-[#FFC700] text-[#FFC700] hover:bg-[#FFC700] hover:text-[#0A0A0A] font-mono text-[10px] font-bold tracking-widest py-2 px-4 rounded-lg transition-all cursor-pointer"
                        >
                          {isRegistered ? "VIEW TICKET" : "RSVP NOW →"}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            /* Calendar Month View */
            <motion.div 
              key="calendar-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="bg-[#0E0E0E] border border-gray-800 p-4 rounded-2xl flex items-center justify-between text-xs font-mono">
                <span className="text-[#B085F5] font-bold flex items-center gap-1">
                  <CalendarIcon className="w-4 h-4" />
                  CURRENT MONTH: JUNE 2026
                </span>
                <span className="text-gray-500 font-sans hidden md:inline">Sunday morning services take place every weekend at 9:00 AM. Outreaches scheduled mid-week.</span>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {/* Day Headers */}
                {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d) => (
                  <div key={d} className="bg-black text-[10px] font-mono tracking-widest font-bold text-center py-3 border border-gray-950 text-gray-500">
                    {d}
                  </div>
                ))}

                {/* Day Cells grid with motion */}
                {calendarDays.map((day) => {
                  const hasEvents = day.events.length > 0;
                  return (
                    <motion.div
                      whileHover={hasEvents ? { scale: 1.02, borderColor: "#FFC700" } : {}}
                      key={day.num}
                      className={`min-h-[110px] bg-[#0E0E0E] p-2.5 rounded-xl border relative flex flex-col justify-between transition-all ${
                        hasEvents
                          ? "border-[#7B2FBE]/60 cursor-pointer shadow-md shadow-[#7B2FBE]/5"
                          : "border-gray-950 text-gray-800"
                      }`}
                      onClick={() => {
                        if (hasEvents) {
                          setSelectedEvent(day.events[0]);
                        }
                      }}
                    >
                      <span className={`font-mono text-xs self-start ${hasEvents ? "text-white font-bold" : "text-gray-600"}`}>
                        {day.num}
                      </span>

                      {hasEvents && (
                        <div className="space-y-1">
                          {day.events.map((ev) => (
                            <div
                              key={ev.id}
                              className="text-[9px] font-mono font-bold truncate rounded bg-[#FFC700]/10 text-[#FFC700] border-l-2 border-[#FFC700] px-1 py-0.5"
                            >
                              {ev.title}
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* RSVP / Event Detail Modal Popup */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.3 }}
              className="relative bg-[#0E0E0E] border border-gray-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 bg-black border border-gray-800 p-2.5 rounded-full hover:border-white transition-colors cursor-pointer text-white z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-video w-full h-[220px] relative">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover filter brightness-75"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] to-transparent" />
                <div className="absolute bottom-6 left-6 pr-6">
                  <span className="px-3 py-1 bg-[#FFC700] text-[#0A0A0A] font-mono text-[9px] uppercase tracking-widest font-bold rounded-full">
                    {selectedEvent.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display tracking-widest text-white mt-2 uppercase text-left leading-none">
                    {selectedEvent.title}
                  </h3>
                </div>
              </div>

              {/* Registration details & registration Form */}
              <div className="p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-gray-300">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#FFC700]" />
                    <span>{selectedEvent.dateTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#7B2FBE]" />
                    <span className="truncate">{selectedEvent.location}</span>
                  </div>
                </div>

                <div className="bg-black/40 border border-gray-900 rounded-2xl p-4 text-left">
                  <h4 className="text-[#FFC700] font-mono text-xs font-bold block mb-1">CONFERENCE SYNOPSIS</h4>
                  <p className="text-gray-400 text-xs leading-relaxed font-sans">
                    {selectedEvent.description}
                  </p>
                </div>

                {/* RSVP Form state or completion ticket receipt */}
                {registeredEvents[selectedEvent.id] ? (
                  <div className="p-6 bg-gradient-to-r from-purple-950/20 to-black rounded-2xl border border-[#FFC700]/30 text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#FFC700]/20 text-[#FFC700] flex items-center justify-center mx-auto border border-[#FFC700]/40">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-mono font-bold tracking-widest uppercase">CONGRATULATIONS, REGISTERED</h4>
                      <p className="text-xs text-gray-400 mt-1 max-w-md mx-auto font-sans">
                        An entry ticket and address coordinates map pin have been allocated to your name ({rsvpForms[selectedEvent.id]?.name}). We'll text your WhatsApp phone ({rsvpForms[selectedEvent.id]?.whatsapp}) with transport details if needed.
                      </p>
                    </div>
                    <div className="p-3 bg-black rounded-xl inline-block border border-gray-800 text-left font-mono text-[9px]">
                      <span className="text-gray-500">TANGIBLE TICKET ID:</span> <span className="text-[#FFC700] font-bold">TPI-JUNE-{(1000 + (rsvpDatabase[selectedEvent.id] || 0)).toString()}</span><br />
                      <span className="text-gray-500">HOLDER:</span> <span className="text-white font-bold">{rsvpForms[selectedEvent.id]?.name.toUpperCase()}</span>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={(e) => handleRsvpSubmit(selectedEvent.id, e)} className="space-y-4 text-xs font-sans text-left">
                    <div>
                      <span className="text-[#FFC700] font-mono text-xs font-bold tracking-wider uppercase block mb-3 text-left">
                        SECURE YOUR ATTENDANCE FREE (RSVP)
                      </span>
                      <p className="text-gray-400 text-xs mb-4 font-sans leading-relaxed">
                        Submit your details below to secure your seat. You will instantly receive a confirmation ticket. Currently <span className="text-[#FFC700] font-bold">{rsvpDatabase[selectedEvent.id] || selectedEvent.rsvpCount}</span> youth leaders have registered.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-400 font-mono mb-1 text-[11px]">Full Name</label>
                        <input
                          type="text"
                          required
                          value={rsvpForms[selectedEvent.id]?.name || ""}
                          onChange={(e) => handleInputChange(selectedEvent.id, "name", e.target.value)}
                          placeholder="e.g. Kola Abraham"
                          className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-400 font-mono mb-1 text-[11px]">WhatsApp Number</label>
                        <input
                          type="text"
                          required
                          value={rsvpForms[selectedEvent.id]?.whatsapp || ""}
                          onChange={(e) => handleInputChange(selectedEvent.id, "whatsapp", e.target.value)}
                          placeholder="e.g. +234 812 345 6789"
                          className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                        />
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-[#FFC700] text-[#0A0A0A] font-mono text-xs font-bold py-3.5 tracking-wider uppercase rounded-xl hover:bg-white transition-colors mt-2 cursor-pointer"
                    >
                      COMPLETE FREE REGISTRATION
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
