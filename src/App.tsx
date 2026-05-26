import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import AboutSection from "./components/AboutSection";
import LiveStreamSection from "./components/LiveStreamSection";
import SermonsArchive from "./components/SermonsArchive";
import EventsCalendar from "./components/EventsCalendar";
import ConnectSection from "./components/ConnectSection";
import GiveSection from "./components/GiveSection";

import { SERMONS, EVENTS, MINISTRIES, SERVICE_HOURS, MOTTO } from "./data";
import { Sermon } from "./types";
import { 
  ArrowRight, Radio, MapPin, Calendar, Clock, 
  MessageSquare, Heart, Mic, Youtube, Instagram, Copyright, AlertCircle, ChevronUp, X, Phone
} from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("home");
  const [isLiveOnline, setIsLiveOnline] = useState<boolean>(true); // Simulated condition toggle
  
  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  // Auto scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentTab]);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterDone(true);
    setTimeout(() => {
      setNewsletterEmail("");
      setNewsletterDone(false);
    }, 4500);
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen font-sans selection:bg-[#FFC700] selection:text-[#0A0A0A] overflow-x-hidden relative">
      
      {/* 1. STICKY CONDITIONAL LIVE BANNER */}
      <AnimatePresence>
        {isLiveOnline && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-0 left-0 w-full z-100 bg-red-600 shadow-xl py-2.5 px-4 text-center text-xs font-mono font-bold tracking-widest flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2 mx-auto">
              <span className="relative flex h-2.5 w-2.5 mr-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
              </span>
              <span>WE ARE STREAMING LIVE NOW: "CONSTRUCTING THE INNER MAN" BY PASTOR JOSHUA CALEB</span>
              <button
                onClick={() => setCurrentTab("watch")}
                className="ml-4 bg-black text-white px-3.5 py-1 rounded-full text-[10px] uppercase font-bold tracking-widest hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                WATCH LIVE NOW →
              </button>
            </div>
            
            <button
              onClick={() => setIsLiveOnline(false)}
              className="text-white hover:text-gray-300 px-1 font-sans text-xs cursor-pointer focus:outline-none"
              title="Dismiss banner"
            >
              <X className="w-4 h-4 inline-block" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacing alignment helper depending on live banner height */}
      <div className={`${isLiveOnline ? "pt-10" : "pt-0"}`} />

      {/* 2. CORE COOPERATIVE NAVBAR */}
      <Navbar currentTab={currentTab} setTab={setCurrentTab} isLive={isLiveOnline} />

      {/* 3. DYNAMIC PAGES VIEW SWAP */}
      <main>
        <AnimatePresence mode="wait">
          {currentTab === "home" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              
              {/* HEROPAGE BANNER SLIDER */}
              <section className="relative h-screen w-full flex items-center justify-center p-4 overflow-hidden border-b border-gray-950">
                {/* Cinematic background overlay */}
                <div className="absolute inset-0 bg-black/65 z-1" />
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1920&auto=format&fit=crop"
                    alt="High energy worshippers in church"
                    className="w-full h-full object-cover filter brightness-75 scale-102 transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Glowing vector gradients for modern depth */}
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#7B2FBE]/10 rounded-full filter blur-[120px] pointer-events-none" />
                <div className="absolute -bottom-10 right-10 w-[400px] h-[400px] bg-[#FFC700]/5 rounded-full filter blur-[150px] pointer-events-none" />

                <div className="z-10 text-center space-y-8 max-w-5xl mx-auto px-4 pt-12">
                  
                  {/* Embedded dynamic service time chip floating */}
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center gap-2 bg-[#0E0E0E]/90 backdrop-blur-md px-5 py-2 rounded-full border border-gray-800 text-xs font-mono tracking-widest text-[#FFC700] font-bold"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFC700] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFC700]"></span>
                    </span>
                    SUNDAYS · 9:00 AM · GBAGYI VILLA, No 5, OMAS EVENT CENTER, YAKOWA RD, KADUNA
                  </motion.span>

                  {/* Heavy capital title headline */}
                  <div className="space-y-1">
                    <motion.h1 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="text-6xl md:text-9xl font-display font-black tracking-wider text-white leading-none"
                    >
                      REVEALING <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC700] to-white">JESUS.</span>
                    </motion.h1>
                    <motion.h2 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      className="text-4xl md:text-7xl font-display text-gray-400 tracking-widest leading-none mt-2"
                    >
                      EXPERIENCING HIS FULLNESS
                    </motion.h2>
                  </div>

                  {/* Slogan details and subtitle references */}
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="text-gray-300 font-sans text-sm md:text-lg max-w-2xl mx-auto leading-relaxed italic"
                  >
                    "{MOTTO}"
                  </motion.p>

                  {/* Core calls to action */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setCurrentTab("connect")}
                      className="w-full sm:w-auto bg-[#FFC700] text-[#0A0A0A] hover:bg-white font-mono text-sm tracking-widest font-extrabold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#FFC700]/10"
                    >
                      JOIN US SUNDAY <ArrowRight className="w-4 h-4" />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setCurrentTab("watch")}
                      className="w-full sm:w-auto bg-transparent border border-white hover:border-[#7B2FBE] hover:bg-[#7B2FBE]/10 text-white font-mono text-sm tracking-widest font-bold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      WATCH BROADCAST LIVE
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block" />
                    </motion.button>
                  </motion.div>
                </div>

                {/* Real-time server status simulator */}
                <div className="absolute bottom-6 left-6 z-10 hidden md:block bg-[#0e0e0e]/80 backdrop-blur-md border border-gray-800 rounded-xl p-3 text-[10px] font-mono">
                  <span className="text-gray-400 block mb-1">REAL-TIME ALTAR LINK</span>
                  <div className="flex items-center gap-4">
                    <span className="text-white flex items-center gap-1">
                      <Radio className="w-3.5 h-3.5 inline text-[#FFC700]" />
                      Status:
                    </span>
                    <button 
                      onClick={() => setIsLiveOnline(!isLiveOnline)}
                      className={`px-2 py-0.5 rounded font-bold cursor-pointer transition-colors ${isLiveOnline ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}
                    >
                      {isLiveOnline ? "ACTIVE BROADCAST NOW" : "OFFLINE"}
                    </button>
                  </div>
                </div>
              </section>

              {/* IDENTITY MOVEMENT SECTION with Viewport Scroll Animation */}
              <motion.section 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="py-24 max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
              >
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7B2FBE]">
                    <span>02</span>
                    <span className="w-8 h-[1px] bg-[#7B2FBE]" />
                    <span>THE MOVEMENT IDENTITY</span>
                  </div>
                  
                  <h2 className="text-5xl md:text-6xl font-display tracking-widest text-white uppercase leading-none">
                    WE ARE NOT YOUR GRANDMA'S CHURCH.
                  </h2>
                  
                  <p className="text-gray-300 font-sans text-base leading-relaxed">
                    We are a generation on fire — encountering the uncompromised presence of Jesus, formulating authentic northern discipleship, and driving permanent cultural reformation across Kaduna State.
                  </p>
                  <p className="text-gray-400 font-sans text-sm leading-relaxed">
                    The Pleroo Place International represents physical zeal, technical excellence, and deep supernatural roots. We don't play church programs. We exist to establish men in direct dominion of the Spirit.
                  </p>

                  <div className="pt-4">
                    <button
                      onClick={() => setCurrentTab("about")}
                      className="inline-flex items-center gap-2 group text-[#FFC700] hover:text-white font-mono text-xs font-bold tracking-widest transition-colors cursor-pointer"
                    >
                      READ OUR COVENANT MANIFESTO 
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                    </button>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#7B2FBE]/10 to-transparent rounded-2xl -z-1" />
                  <motion.img
                    whileHover={{ scale: 1.02, filter: "brightness(1.1) grayscale(0)" }}
                    transition={{ duration: 0.4 }}
                    src="https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=800&auto=format&fit=crop"
                    alt="TPI Kaduna Congregation praying"
                    className="rounded-3xl border border-gray-800 grayscale duration-500 w-full h-[400px] object-cover shadow-2xl cursor-pointer"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.section>

              {/* SERVICE INFO STRIP ROW */}
              <motion.section 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-[#0E0E0E] py-12 px-4 md:px-8 border-t border-b border-gray-950"
              >
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                  
                  <div className="flex gap-4 items-start p-4 bg-black/40 rounded-2xl border border-gray-900 duration-300 hover:border-[#FFC700]/30 hover:bg-black/80">
                    <MapPin className="w-8 h-8 text-[#FFC700]" />
                    <div>
                      <h4 className="font-mono text-xs text-gray-400 uppercase font-semibold">LOCATE MEETING HUB</h4>
                      <p className="text-sm font-bold text-white mt-1">Gbagyi Villa, No 5, Omas Event Center</p>
                      <span className="text-[11px] text-gray-500 block">Yakowa Rd, Kaduna 800104, Kaduna</span>
                    </div>
                  </div>

                  <div className="flex gap-4 items-start p-4 bg-black/40 rounded-2xl border border-gray-900 duration-300 hover:border-purple-600/35 hover:bg-black/80">
                    <Clock className="w-8 h-8 text-[#7B2FBE]" />
                    <div>
                      <h4 className="font-mono text-xs text-gray-400 uppercase font-semibold">SERVICE SCHEDULES</h4>
                      <p className="text-sm font-bold text-white mt-1">Sundays · 9:00 AM Experience</p>
                      <span className="text-[11px] text-gray-500 block">Midweek Altars: Tuesdays · 6:00 PM</span>
                    </div>
                  </div>

                  <div className="p-2 text-center md:text-right">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setCurrentTab("connect")}
                      className="w-full md:w-auto bg-[#FFC700] text-[#0A0A0A] font-mono text-xs font-black tracking-widest py-4 px-8 rounded-xl hover:bg-white transition-all uppercase cursor-pointer shadow-lg shadow-[#FFC700]/5"
                    >
                      I'm New – Plan My Visit →
                    </motion.button>
                  </div>

                </div>
              </motion.section>

              {/* MESSAGE ARCHIVE PREVIEW */}
              <section className="py-24 bg-gradient-to-b from-[#0A0A0A] to-[#0E0E0E] px-4 md:px-8">
                <div className="max-w-7xl mx-auto space-y-12">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                    <div>
                      <span className="text-[#FFC700] font-mono text-xs font-bold tracking-widest block uppercase">
                        THE KADUNA BROADCAST REGISTER
                      </span>
                      <h2 className="text-4xl md:text-5xl font-display uppercase tracking-widest text-white mt-1">
                        RECENT MESSAGE BROADCASTS
                      </h2>
                    </div>
                    
                    <button
                      onClick={() => setCurrentTab("sermons")}
                      className="text-xs font-mono font-bold hover:text-[#FFC700] transition-colors border-b border-[#FFC700] pb-1 cursor-pointer"
                    >
                      VIEW COMPLETE SERMON REGISTER →
                    </button>
                  </div>

                  {/* Top 3 sermon grid with subtle staggered slide animation */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {SERMONS.slice(0, 3).map((sermon, idx) => (
                      <motion.div
                        key={sermon.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: idx * 0.15 }}
                        whileHover={{ y: -6 }}
                        onClick={() => setCurrentTab("sermons")}
                        className="bg-black/60 rounded-2xl border border-gray-800 hover:border-[#7B2FBE] transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col justify-between"
                      >
                        <div className="relative aspect-video">
                          <img
                            src={sermon.thumbnail}
                            alt={sermon.title}
                            className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-3 left-3 bg-black/85 rounded-full px-2.5 py-0.5 text-[9px] font-mono text-[#FFC700] tracking-widest border border-gray-800 uppercase font-bold">
                            {sermon.category}
                          </div>
                        </div>

                        <div className="p-6 space-y-4">
                          <span className="text-xs font-mono text-gray-500 uppercase block">{sermon.series}</span>
                          <h3 className="text-lg font-bold text-white group-hover:text-[#FFC700] transition-all leading-snug">
                            {sermon.title}
                          </h3>
                          <p className="text-gray-400 text-xs line-clamp-2">{sermon.description}</p>
                        </div>

                        <div className="p-6 pt-0 border-t border-gray-900 text-[10px] font-mono text-gray-400 flex justify-between items-center">
                          <span className="flex items-center gap-1">
                            <Mic className="w-3.5 h-3.5 text-[#FFC700]" />
                            {sermon.speaker}
                          </span>
                          <span>{sermon.date}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* EXCELLENT REFORMATION COHORTS */}
              <section className="py-24 bg-[#0A0A0A] border-t border-gray-950 px-4 md:px-8 overflow-hidden">
                <div className="max-w-7xl mx-auto space-y-12">
                  <div className="text-center md:text-left">
                    <span className="text-[#7B2FBE] font-mono text-xs font-bold tracking-widest block uppercase">
                      THE WORKPLACES OF REFORMATION
                    </span>
                    <h2 className="text-4xl md:text-5xl font-display tracking-widest text-white uppercase">
                      OUR CORE COVENANT COHORTS
                    </h2>
                    <p className="text-gray-400 text-xs mt-1">
                      Horizontal structures designed to activate individual gifts while preserving localized campus community.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {MINISTRIES.map((min, index) => (
                      <motion.div
                        key={min.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        whileHover={{ y: -4, borderColor: "#FFC700" }}
                        className="bg-[#0E0E0E] border border-gray-800 duration-300 p-6 rounded-2xl flex flex-col justify-between"
                      >
                        <div className="space-y-4">
                          <span className="text-[#FFC700] font-mono text-xs block font-bold tracking-wider">{min.tagline}</span>
                          <h3 className="text-2xl font-display uppercase tracking-widest text-white">{min.name}</h3>
                          <p className="text-gray-400 text-xs leading-relaxed">{min.description}</p>
                        </div>

                        <div className="pt-4 border-t border-gray-900 mt-6 flex justify-between items-center">
                          <span className="text-[10px] font-mono text-gray-500">{min.frequency}</span>
                          <button
                            onClick={() => setCurrentTab("connect")}
                            className="text-[#FFC700] hover:text-white transition-colors font-mono text-[10px] uppercase font-bold cursor-pointer"
                          >
                            JOIN US →
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              {/* UPCOMING EVENTS PREVIEW STRIP */}
              <motion.section 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="py-24 bg-[#0E0E0E] px-4 md:px-8 border-t border-b border-gray-950"
              >
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                  
                  <div className="space-y-4">
                    <span className="text-[#FFC700] font-mono text-xs font-bold block uppercase tracking-widest">
                      THE HARVEST IS LARGE
                    </span>
                    <h3 className="text-4xl font-display tracking-widest leading-none">
                      UPCOMING <span className="text-[#FFC700]">REVELATION GATHERINGS</span>
                    </h3>
                    <p className="text-gray-400 text-sm max-w-sm">
                      Make room for holy interventions. Secure your placement RSVP so we can communicate transport hubs and location details.
                    </p>
                    <button
                      onClick={() => setCurrentTab("events")}
                      className="inline-flex items-center gap-1 bg-[#7B2FBE]/20 hover:bg-[#7B2FBE] text-purple-200 hover:text-white font-mono text-xs font-bold tracking-widest py-3.5 px-6 rounded-xl border border-[#7B2FBE]/30 transition-all cursor-pointer"
                    >
                      COORDINATE PLACEMENTS
                    </button>
                  </div>

                  <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {EVENTS.slice(0, 2).map((ev, i) => (
                      <motion.div
                        key={ev.id}
                        onClick={() => setCurrentTab("events")}
                        whileHover={{ scale: 1.02, borderColor: "#FFFFFF" }}
                        className="bg-black/40 rounded-3xl border border-gray-800 transition-all duration-300 p-6 space-y-4 flex flex-col justify-between cursor-pointer"
                      >
                        <div className="space-y-2">
                          <span className="inline-block px-2.5 py-0.5 bg-[#FFC700]/10 text-[#FFC700] border border-[#FFC700]/20 rounded-full font-mono text-[9px] uppercase font-bold">
                            {ev.category}
                          </span>
                          <h4 className="text-xl font-display tracking-widest font-bold uppercase truncate text-white">
                            {ev.title}
                          </h4>
                          <p className="text-gray-400 text-xs line-clamp-2">{ev.description}</p>
                        </div>

                        <div className="pt-4 border-t border-gray-900/60 flex justify-between items-center text-[10px] font-mono text-gray-500">
                          <span className="flex items-center gap-1 text-gray-300">
                            <Clock className="w-3.5 h-3.5 text-[#FFC700]" />
                            {ev.dateTime}
                          </span>
                          <span className="text-[#FFC700] font-bold">JOIN →</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                </div>
              </motion.section>

              {/* MOSAIC COMMUNITY GALLERY */}
              <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 space-y-12">
                <div className="text-center">
                  <span className="text-[#7B2FBE] font-mono text-xs font-bold block uppercase tracking-widest">
                    PORTRAIT ENCOUNTERS
                  </span>
                  <h3 className="text-4xl md:text-5xl font-display tracking-widest uppercase">
                    find your people. find your place.
                  </h3>
                  <p className="text-gray-400 text-xs max-w-md mx-auto mt-1">
                    Snapshots of localized student outposts, fire rehearsals, and Kaduna street missions.
                  </p>
                </div>

                {/* 4-column balanced gallery with stagger reveal and hover zooms */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="relative rounded-2xl overflow-hidden border border-gray-900 h-64 shadow-lg group"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop"
                      alt="Pleroo sound rehearsal"
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-[9px] font-mono text-white py-1 px-2 border border-gray-800 rounded-md">
                      #TPI-SOUND-REHEARSAL
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="relative rounded-2xl overflow-hidden border border-gray-900 h-64 shadow-lg group"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=600&auto=format&fit=crop"
                      alt="At prayer altar"
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-[9px] font-mono text-white py-1 px-2 border border-gray-800 rounded-md">
                      #ALTARS-KADUNA
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="relative rounded-2xl overflow-hidden border border-gray-900 h-64 shadow-lg group col-span-2 lg:col-span-1"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop"
                      alt="City outreach"
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-[9px] font-mono text-white py-1 px-2 border border-gray-800 rounded-md">
                      #CITY-INVASION
                    </span>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.03 }}
                    className="relative rounded-2xl overflow-hidden border border-gray-900 h-64 shadow-lg group"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=600&auto=format&fit=crop"
                      alt="Active conference youths"
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-sm text-[9px] font-mono text-white py-1 px-2 border border-gray-800 rounded-md">
                      #YTH-FIRE-GATHERING
                    </span>
                  </motion.div>

                </div>
              </section>

              {/* PARTNERSHIP LOWER CALL TO ACTION */}
              <motion.section 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-[#0E0E0E] py-24 px-4 md:px-8 border-t border-b border-gray-950"
              >
                <div className="max-w-4xl mx-auto text-center space-y-6">
                  <span className="text-[#FFC700] font-mono text-xs font-bold block uppercase tracking-widest">
                    SECURE THE FRONTIERS
                  </span>
                  
                  <h3 className="text-4xl md:text-6xl font-display tracking-widest text-white uppercase leading-none">
                    FUEL THE MISSIONARY ENGINE
                  </h3>
                  
                  <p className="text-gray-400 text-sm max-w-lg mx-auto leading-relaxed">
                    We are taking Kaduna for Christ! Partner to print tracts, rent sound monitors for outposts, and secure permanent fellowship locations. Give easily online NGN securely.
                  </p>

                  <div className="pt-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setCurrentTab("give")}
                      className="bg-[#FFC700] text-[#0A0A0A] inline-flex items-center gap-2 font-mono text-xs font-black tracking-widest uppercase py-4 px-8 rounded-xl hover:bg-white transition-all cursor-pointer shadow-lg shadow-[#FFC700]/10"
                    >
                      PARTNER SECURELY NGN <Heart className="w-4 h-4 fill-black" />
                    </motion.button>
                  </div>
                </div>
              </motion.section>

            </motion.div>
          )}

          {/* Other navigation pages dynamic injection with AnimatePresence ease */}
          {currentTab === "about" && (
            <motion.div key="about" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}><AboutSection /></motion.div>
          )}
          {currentTab === "watch" && (
            <motion.div key="watch" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}><LiveStreamSection /></motion.div>
          )}
          {currentTab === "sermons" && (
            <motion.div key="sermons" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}><SermonsArchive /></motion.div>
          )}
          {currentTab === "events" && (
            <motion.div key="events" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}><EventsCalendar /></motion.div>
          )}
          {currentTab === "connect" && (
            <motion.div key="connect" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}><ConnectSection /></motion.div>
          )}
          {currentTab === "give" && (
            <motion.div key="give" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}><GiveSection /></motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4. WHATSAPP CONCIERGE FLOATING ORB */}
      <motion.a
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        href={SERVICE_HOURS.whatsappGroup}
        target="_blank"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl transition-all flex items-center justify-center border border-emerald-400/20"
        title="Chat with TPI Welcomes"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
      </motion.a>

      {/* 5. BRAND FOOTER */}
      <footer className="bg-black/90 border-t border-gray-950 pt-20 pb-12 px-4 md:px-8 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          
          <div className="space-y-4">
            <span className="text-[#FFC700] font-display text-4xl tracking-wider block">PLEROO</span>
            <p className="text-xs text-gray-500 leading-relaxed max-w-[200px]">
              "Revealing Jesus, Experiencing His Fullness Until Christ is Formed in Men." A youth mission active in Kaduna, Nigeria.
            </p>
            <div className="flex gap-4">
              <a href="https://youtube.com" className="text-gray-500 hover:text-[#FFC700] transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="https://instagram.com" className="text-gray-500 hover:text-[#FFC700] transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="space-y-4 text-xs font-mono">
            <h4 className="text-[#FFC700] tracking-widest font-bold">FELLOWSHIP MAPS</h4>
            <div className="text-gray-400 space-y-3 leading-relaxed font-sans text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FFC700] shrink-0 mt-0.5" />
                <span>Gbagyi Villa, No 5, Omas Event Center, Yakowa Rd, Kaduna 800104, Kaduna</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Outposts: Barnawa · Sabo · T/Wada</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FFC700] shrink-0" />
                <span>Phone: +234 812 345 6789</span>
              </p>
            </div>
          </div>

          <div className="space-y-4 text-xs font-mono">
            <h4 className="text-[#FFC700] tracking-widest font-bold">RAPID LINKS</h4>
            <ul className="space-y-2.5 text-gray-400 font-sans text-xs">
              <li><button onClick={() => setCurrentTab("about")} className="hover:text-[#FFC700] transition-colors cursor-pointer text-left focus:outline-none">About story</button></li>
              <li><button onClick={() => setCurrentTab("watch")} className="hover:text-[#FFC700] transition-colors cursor-pointer text-left focus:outline-none">Watch sunday service</button></li>
              <li><button onClick={() => setCurrentTab("sermons")} className="hover:text-[#FFC700] transition-colors cursor-pointer text-left focus:outline-none">Sermon archives</button></li>
              <li><button onClick={() => setCurrentTab("give")} className="hover:text-[#FFC700] transition-colors cursor-pointer text-left focus:outline-none">Partnership portals</button></li>
            </ul>
          </div>

          {/* Active newsletter registration */}
          <div className="space-y-4 font-mono text-xs">
            <h4 className="text-purple-400 tracking-widest font-bold">KADUNA AWAKENING REPORTS</h4>
            <p className="text-xs text-gray-500 max-w-[240px] font-sans">Subscribe to receive notifications of upcoming conferences and prayer outlines direct on your email.</p>
            
            {newsletterDone ? (
              <span className="block text-xs text-[#FFC700] font-mono">Success: Added to report list!</span>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="your.email@gmail.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-[#0E0E0E] text-white border border-gray-800 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#FFC700] flex-grow"
                />
                <button type="submit" className="bg-[#FFC700] text-[#0A0A0A] font-mono text-xs font-bold px-3 py-2 rounded cursor-pointer duration-200 hover:bg-white">
                  JOIN
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Lower watermark lines */}
        <div className="max-w-7xl mx-auto border-t border-gray-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-gray-600">
          <div className="flex items-center gap-1">
            <Copyright className="w-3.5 h-3.5" />
            <span>2026 THE PLEROO PLACE INTERNATIONAL. KADUNA CIVIL FELLOWSHIP WITH EXCELLENCE.</span>
          </div>
          <div>
            <span>MADE SECURE & REVERENT FOR THE WORLD</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
