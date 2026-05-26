import { useState, FormEvent } from "react";
import { MINISTRIES, SERVICE_HOURS } from "../data";
import { Phone, Users, PlusCircle, CheckCircle2, Navigation, MessageSquare, ArrowRight, Shield } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ConnectSection() {
  const [activeForm, setActiveForm] = useState<"visit" | "group">("visit");
  
  // Custom states for Plan Your Visit form
  const [visitForm, setVisitForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    date: "2026-06-07", // First Sunday of June
    kids: "0",
    outpost: "Barnawa"
  });
  const [isVisitSubmitted, setIsVisitSubmitted] = useState(false);

  // Custom states for Join Group form
  const [groupForm, setGroupForm] = useState({
    name: "",
    whatsapp: "",
    ministryId: "min-yth",
    reason: ""
  });
  const [isGroupSubmitted, setIsGroupSubmitted] = useState(false);

  const handleVisitSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!visitForm.name || !visitForm.whatsapp) return;
    setIsVisitSubmitted(true);
    setTimeout(() => {
      setIsVisitSubmitted(false);
      setVisitForm({ name: "", email: "", whatsapp: "", date: "2026-06-07", kids: "0", outpost: "Barnawa" });
    }, 6000);
  };

  const handleGroupSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!groupForm.name || !groupForm.whatsapp) return;
    setIsGroupSubmitted(true);
    setTimeout(() => {
      setIsGroupSubmitted(false);
      setGroupForm({ name: "", whatsapp: "", ministryId: "min-yth", reason: "" });
    }, 6000);
  };

  return (
    <div className="pt-24 min-h-screen bg-[#0A0A0A] text-white">
      {/* Intro upper header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 text-center space-y-4 border-b border-gray-900 animate-fadeIn">
        <span className="text-[#FFC700] font-mono text-xs tracking-widest block font-bold uppercase">
          FIND YOUR PEOPLE · DEFINE YOUR PURPOSE
        </span>
        <h1 className="text-5xl md:text-7xl font-display tracking-widest uppercase">
          get connected
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
          The church is not a stadium; it is a family. We don't want you to browse alone in Kaduna. Get plugged into a localized team, plan your first physical visit, and join the digital WhatsApp community.
        </p>
      </div>

      {/* Interactive Ministries Card Strip - Horizontal Drag/Scroll */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-[#7B2FBE] font-mono text-xs tracking-widest font-bold block uppercase">
              PLUG-IN AREAS
            </span>
            <h2 className="text-3xl font-display uppercase tracking-widest text-white mt-1">
              MINISTRIES & CREWS
            </h2>
          </div>
          <span className="text-[10px] text-gray-500 font-mono hidden md:flex items-center gap-1.5">
            SWIPE HORIZONTALLY FOR ALL CREWS
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Scrollable grid area for crews */}
        <div className="flex overflow-x-auto gap-6 pb-6 pt-2 horizontal-scroll-hide scroll-smooth snap-x snap-mandatory">
          {MINISTRIES.map((min, idx) => (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              key={min.id}
              className="flex-shrink-0 w-[290px] md:w-[320px] bg-[#0E0E0E] rounded-2xl border border-gray-800 hover:border-[#7B2FBE] duration-300 p-6 flex flex-col justify-between snap-start"
            >
              <div className="space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                  <img
                    src={min.image}
                    alt={min.name}
                    className="w-full h-full object-cover filter brightness-90 hover:scale-105 duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md rounded-md px-2.5 py-1 text-[10px] font-mono text-[#FFC700]">
                    {min.tagline}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-display uppercase tracking-widest text-[#FFC700]">
                    {min.name}
                  </h3>
                  <p className="text-gray-500 text-[11px] font-mono uppercase tracking-wider block">
                    MEETING: {min.frequency} · {min.cohort}
                  </p>
                  <p className="text-gray-400 text-xs font-sans leading-relaxed">
                    {min.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-900 mt-6 flex justify-between items-center bg-black/10 rounded-lg p-2">
                <span className="text-[10px] text-gray-500 italic max-w-[140px] truncate">{min.statement}</span>
                <button
                  onClick={() => {
                    setGroupForm({ ...groupForm, ministryId: min.id });
                    setActiveForm("group");
                    document.getElementById("forms-anchor")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#7B2FBE]/20 hover:bg-[#7B2FBE] text-white border border-[#7B2FBE]/30 font-mono text-[9px] font-bold tracking-widest py-1.5 px-3 rounded-md transition-all whitespace-nowrap cursor-pointer"
                >
                  JOIN TEAM
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating WhatsApp Action panel */}
      <div className="bg-[#0E0E0E] border-t border-b border-gray-900 py-12 px-4 md:px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left space-y-2">
            <span className="text-[#25D366] font-mono text-xs tracking-wider block font-bold uppercase">
              KADUNA DIGITAL OUTPOST
            </span>
            <h3 className="text-2xl md:text-3xl font-display tracking-widest text-white uppercase">
              JOIN OUR ACTIVE WHATSAPP COMMUNITY
            </h3>
            <p className="text-gray-400 text-xs max-w-lg font-sans">
              Receive the daily word, Sunday broadcast streams, notifications of localized group outings, and connect instantly with church coordinators online.
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={SERVICE_HOURS.whatsappGroup}
            target="_blank"
            className="flex items-center gap-2 bg-[#25D366] hover:bg-white hover:text-black text-white font-mono text-sm font-semibold py-3.5 px-8 rounded-full shadow-lg transition-all"
          >
            <MessageSquare className="w-5 h-5 fill-white" />
            ENTER COMMONS CHATROOM
          </motion.a>
        </div>
      </div>

      {/* Forms Toggle Section anchor point */}
      <div id="forms-anchor" className="max-w-4xl mx-auto px-4 py-20">
        <div className="flex bg-[#0E0E0E] p-1.5 rounded-2xl border border-gray-800 mb-8 max-w-md mx-auto">
          <button
            onClick={() => setActiveForm("visit")}
            className={`w-1/2 flex items-center justify-center gap-2 py-3 px-2 rounded-xl font-mono text-xs font-bold tracking-widest transition-all cursor-pointer focus:outline-none ${
              activeForm === "visit"
                ? "bg-[#FFC700] text-[#0A0A0A]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Navigation className="w-4 h-4" />
            PLAN A VISIT
          </button>
          
          <button
            onClick={() => setActiveForm("group")}
            className={`w-1/2 flex items-center justify-center gap-2 py-3 px-2 rounded-xl font-mono text-xs font-bold tracking-widest transition-all cursor-pointer focus:outline-none ${
              activeForm === "group"
                ? "bg-[#7B2FBE] text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Users className="w-4 h-4" />
            JOIN A GROUP
          </button>
        </div>

        {/* Dynamic Form Render space */}
        <AnimatePresence mode="wait">
          {activeForm === "visit" ? (
            /* "PLAN A VISIT" Onboarding Form */
            <motion.div 
              key="visit-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0E0E0E] rounded-3xl p-8 border border-gray-800 space-y-6"
            >
              <div className="text-center">
                <h3 className="text-2xl font-display tracking-widest uppercase">PLAN YOUR VISIT THIS SUNDAY</h3>
                <p className="text-gray-400 text-xs mt-1">First time visiting? Let us prepare a welcome present package and direct assistance maps for you!</p>
              </div>

              {isVisitSubmitted ? (
                <div className="p-6 bg-[#FFC700]/10 border border-[#FFC700]/40 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#FFC700] mx-auto" />
                  <h4 className="text-lg font-mono font-bold tracking-wide">WE ARE PREPARED FOR YOU</h4>
                  <p className="text-xs text-gray-300 leading-relaxed max-w-md mx-auto font-sans">
                    A welcome representative Naomi John has been notified. We have reserved a front-row seat for your name ({visitForm.name}) on Sunday. We will text you to assist with landmarks on Yakowa Rd. See you there!
                  </p>
                  <div className="p-2.5 border border-gray-850 bg-black/40 rounded-lg inline-block text-[10px] font-mono">
                    Sunday Celebration · 9:00 AM · Omas Event Center, Yakowa Rd, Kaduna
                  </div>
                </div>
              ) : (
                <form onSubmit={handleVisitSubmit} className="space-y-4 text-xs text-left font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 font-mono mb-1 text-[11px]">Your Name</label>
                      <input
                        type="text"
                        required
                        value={visitForm.name}
                        onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                        placeholder="e.g. Samuel Kola"
                        className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 font-mono mb-1 text-[11px]">WhatsApp Number</label>
                      <input
                        type="text"
                        required
                        value={visitForm.whatsapp}
                        onChange={(e) => setVisitForm({ ...visitForm, whatsapp: e.target.value })}
                        placeholder="e.g. +234 812..."
                        className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 font-mono mb-1 text-[11px]">Your Email</label>
                      <input
                        type="email"
                        value={visitForm.email}
                        onChange={(e) => setVisitForm({ ...visitForm, email: e.target.value })}
                        placeholder="e.g. sam@gmail.com"
                        className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 font-mono mb-1 text-[11px]">Select Kaduna outpost area</label>
                      <select
                        value={visitForm.outpost}
                        onChange={(e) => setVisitForm({ ...visitForm, outpost: e.target.value })}
                        className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                      >
                        <option value="Barnawa">Barnawa outpost</option>
                        <option value="Sabo">Sabo outpost</option>
                        <option value="Tudun Wada">Tudun Wada outpost</option>
                        <option value="Yakowa Rd Context">Omas Event Center / Yakowa Rd</option>
                      </select>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-500 font-mono mb-1 text-center">
                    *Your personal details are securely held to coordinate your arrival.
                  </p>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-[#FFC700] text-[#0A0A0A] font-mono text-xs font-bold py-3.5 tracking-wider uppercase rounded-xl hover:bg-white transition-colors mt-2 cursor-pointer"
                  >
                    TRANSMIT VISIT PLANS →
                  </motion.button>
                </form>
              )}
            </motion.div>
          ) : (
            /* "JOIN A GROUP / CREW" Fellowship registration Form */
            <motion.div 
              key="group-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0E0E0E] rounded-3xl p-8 border border-gray-800 space-y-6"
            >
              <div className="text-center">
                <h3 className="text-2xl font-display tracking-widest uppercase">JOIN A FELLOWSHIP CELL UNIT</h3>
                <p className="text-gray-400 text-xs mt-1">Get incorporated inside localized cells. Fill in the team entry proposal below.</p>
              </div>

              {isGroupSubmitted ? (
                <div className="p-6 bg-purple-950/30 border border-purple-500/40 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#FFC700] mx-auto" />
                  <h4 className="text-lg font-mono font-bold tracking-wide">REQUEST FILED ON RECORD</h4>
                  <p className="text-xs text-gray-300 leading-relaxed max-w-md mx-auto font-sans">
                    Your crew placement form has been submitted safely. The director of the selected outpost has been pinged. We will connect with you on WhatsApp ({groupForm.whatsapp}) within 24 hours to guide you in!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleGroupSubmit} className="space-y-4 text-xs text-left font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-400 font-mono mb-1 text-[11px]">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={groupForm.name}
                        onChange={(e) => setGroupForm({ ...groupForm, name: e.target.value })}
                        placeholder="e.g. Samuel Abraham"
                        className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#7B2FBE] text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 font-mono mb-1 text-[11px]">WhatsApp Phone number</label>
                      <input
                        type="text"
                        required
                        value={groupForm.whatsapp}
                        onChange={(e) => setGroupForm({ ...groupForm, whatsapp: e.target.value })}
                        placeholder="e.g. +234 812..."
                        className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#7B2FBE] text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-400 font-mono mb-1 text-[11px]">Select Ministry Crew or Cell Outpost</label>
                    <select
                      value={groupForm.ministryId}
                      onChange={(e) => setGroupForm({ ...groupForm, ministryId: e.target.value })}
                      className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#7B2FBE] text-xs"
                    >
                      {MINISTRIES.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name.toUpperCase()} ({m.tagline})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-400 font-mono mb-1 text-[11px]">Briefly describe what motivated you to join</label>
                    <textarea
                      rows={3}
                      value={groupForm.reason}
                      onChange={(e) => setGroupForm({ ...groupForm, reason: e.target.value })}
                      placeholder="We want to support your spiritual growth. Let us know what you seek."
                      className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#7B2FBE] resize-none text-xs"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-[#7B2FBE] hover:bg-[#8F3FD4] text-white font-mono text-xs font-bold py-3.5 tracking-wider uppercase rounded-xl transition-colors mt-2 cursor-pointer"
                  >
                    SUBMIT CREW PROPOSAL
                  </motion.button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
