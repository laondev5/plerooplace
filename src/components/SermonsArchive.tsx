import { useState, useMemo } from "react";
import { SERMONS } from "../data";
import { Sermon } from "../types";
import { Play, Search, Clock, BookOpen, Share2, X, AlertCircle, Mic, Copy, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SermonsArchive() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeSermon, setActiveSermon] = useState<Sermon | null>(null);
  const [copiedScripture, setCopiedScripture] = useState(false);

  const categories = ["All", "Worship", "Teaching", "Youth", "Special Services"];

  // Filter and search live compute
  const filteredSermons = useMemo(() => {
    return SERMONS.filter((sermon) => {
      const matchesSearch =
        sermon.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sermon.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sermon.scripture.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sermon.series.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || sermon.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const featuredSermon = SERMONS[0]; // First item as featured hero

  const triggerCopyScripture = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedScripture(true);
    setTimeout(() => setCopiedScripture(false), 3000);
  };

  return (
    <div className="pt-24 min-h-screen bg-[#0A0A0A] text-white">
      {/* Featured Sermon Hero Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-gray-900 bg-[#0E0E0E] p-8 md:p-12 overflow-hidden flex flex-col lg:flex-row gap-12 items-center shadow-2xl shadow-[#7B2FBE]/5"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFC700]/10 rounded-full filter blur-[100px] pointer-events-none" />
          
          <div className="relative w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden border border-gray-800 shadow-xl">
            <img
              src={featuredSermon.thumbnail}
              alt={featuredSermon.title}
              className="w-full h-full object-cover filter brightness-90 hover:scale-105 duration-500"
              referrerPolicy="no-referrer"
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveSermon(featuredSermon)}
              className="absolute inset-0 m-auto w-16 h-16 bg-[#FFC700] text-[#0A0A0A] rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-[#0A0A0A] ml-1" />
            </motion.button>
          </div>

          <div className="w-full lg:w-1/2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-[#7B2FBE]/20 text-[#B085F5] border border-[#7B2FBE]/30 rounded-full font-mono text-xs font-bold uppercase">
                FEATURED BROADCAST
              </span>
              <span className="text-gray-500 font-mono text-xs">{featuredSermon.date}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display uppercase tracking-widest text-white leading-tight">
              {featuredSermon.title}
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
              {featuredSermon.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 font-mono text-xs text-gray-400">
              <span className="flex items-center gap-1.5 font-bold text-white">
                <Mic className="w-3.5 h-3.5 text-[#FFC700]" />
                {featuredSermon.speaker}
              </span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featuredSermon.duration}</span>
              <span className="flex items-center gap-1 text-[#FFC700]"><BookOpen className="w-3.5 h-3.5" /> {featuredSermon.scripture}</span>
            </div>

            <div className="pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveSermon(featuredSermon)}
                className="bg-[#FFC700] text-[#0A0A0A] font-mono font-bold text-xs tracking-wider py-3 px-6 rounded-lg hover:bg-white transition-all cursor-pointer"
              >
                LISTEN & INSPECT
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sermons Archive Interactive Dashboard */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-gray-900 pb-8">
          <div>
            <h2 className="text-3xl font-display tracking-widest text-[#FFC700]">THE KADUNA REVELATION LOGS</h2>
            <p className="text-gray-400 text-xs mt-1">Search or filter through recent live broadcasts, prophetic warnings, and deep teachings.</p>
          </div>

          {/* Search bar inside sermons */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by series, scripture, speaker..."
              className="w-full bg-[#0E0E0E] text-white border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-[#FFC700]"
            />
          </div>
        </div>

        {/* Category filtering tags row */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`font-mono text-xs tracking-widest px-4 py-2 rounded-full border cursor-pointer transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-[#FFC700] text-[#0A0A0A] border-[#FFC700]"
                  : "bg-[#0E0E0E] text-gray-400 border-gray-800 hover:text-white"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Dynamic Cards Grid */}
        <AnimatePresence mode="popLayout">
          {filteredSermons.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredSermons.map((sermon) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={sermon.id}
                  onClick={() => setActiveSermon(sermon)}
                  className="bg-[#0E0E0E] rounded-2xl border border-gray-800 hover:border-[#7B2FBE] transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col justify-between h-full shadow-lg"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={sermon.thumbnail}
                        alt={sermon.title}
                        className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 group-hover:scale-102 transition-all duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-black/85 backdrop-blur-md rounded-full px-2.5 py-1 text-[10px] font-mono font-bold text-[#FFC700] uppercase tracking-wider border border-gray-800">
                        {sermon.category}
                      </div>
                      <div className="absolute bottom-3 right-3 bg-black/85 backdrop-blur-md rounded-lg px-2 py-1 text-[10px] font-mono text-white">
                        {sermon.duration}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <span className="text-[#7B2FBE] font-mono text-xs font-bold tracking-widest block uppercase">
                        {sermon.series}
                      </span>
                      <h3 className="text-xl font-bold font-sans text-white group-hover:text-[#FFC700] transition-colors leading-snug">
                        {sermon.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 pt-0 mt-auto border-t border-gray-900/40 space-y-3">
                    <div className="flex justify-between items-center text-[11px] font-mono text-gray-500 mt-3 h-4">
                      <span className="flex items-center gap-1">
                        <Mic className="w-3.5 h-3.5 text-[#FFC700]" />
                        {sermon.speaker}
                      </span>
                      <span>{sermon.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-[#FFC700] bg-[#FFC700]/5 border border-[#FFC700]/10 rounded-md py-1.5 px-2.5 font-mono">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span className="truncate">{sermon.scripture}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 bg-[#0E0E0E] rounded-2xl border border-dashed border-gray-800 max-w-2xl mx-auto"
            >
              <AlertCircle className="w-12 h-12 text-[#7B2FBE] mx-auto mb-4" />
              <p className="text-lg font-mono">No sermons found matching "{searchTerm}"</p>
              <p className="text-gray-400 text-xs mt-1">Try resetting category tags or search with broader words like "Caleb" or "Worship".</p>
              <button
                onClick={() => { setSearchTerm(""); setSelectedCategory("All"); }}
                className="mt-6 bg-[#FFC700] text-[#0A0A0A] font-mono text-xs font-bold py-2.5 px-5 rounded-lg hover:bg-white cursor-pointer transition-colors"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sermon Player Modal */}
      <AnimatePresence>
        {activeSermon && (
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
              className="relative bg-[#0E0E0E] border border-gray-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl shadow-[#7B2FBE]/10"
            >
              {/* Close trigger button */}
              <button
                onClick={() => setActiveSermon(null)}
                className="absolute top-4 right-4 z-10 bg-black border border-gray-800 hover:border-white p-2.5 rounded-full text-white cursor-pointer transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Simulated Live Player component */}
              <div className="aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${activeSermon.videoUrl}?autoplay=1&controls=1&rel=0`}
                  title={activeSermon.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div className="flex flex-wrap items-center gap-3 justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#FFC700]/10 text-[#FFC700] border border-[#FFC700]/20 rounded-full font-mono text-[10px] font-bold">
                      {activeSermon.category.toUpperCase()}
                    </span>
                    <span className="font-mono text-xs text-gray-400">{activeSermon.date}</span>
                  </div>
                  
                  <span className="font-mono text-xs text-purple-400 font-bold">
                    SERIES: {activeSermon.series.toUpperCase()}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl md:text-3xl font-display tracking-widest text-white leading-tight">
                    {activeSermon.title}
                  </h3>
                  <p className="text-gray-400 text-xs mt-1 font-sans">Delivered with raw apostolic authority in Kaduna.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4 border-t border-b border-gray-900 text-xs text-gray-300">
                  <div className="p-3 bg-black/40 rounded-xl border border-gray-900">
                    <span className="text-gray-400 block font-mono">SPEAKING DIRECT</span>
                    <span className="font-bold text-sm text-white flex items-center gap-1 mt-1">
                      <Mic className="w-3.5 h-3.5 text-[#FFC700]" />
                      {activeSermon.speaker}
                    </span>
                  </div>
                  <div 
                    className="p-3 bg-black/40 rounded-xl border border-gray-900 cursor-pointer hover:border-[#FFC700]/50 group transition-colors" 
                    onClick={() => triggerCopyScripture(activeSermon.scripture)}
                  >
                    <div className="flex justify-between items-center text-gray-400">
                      <span className="font-mono">CORE SCRIPTURE (TAP)</span>
                      <span className="text-[9px] text-gray-500 group-hover:text-[#FFC700] flex items-center gap-1">
                        <Copy className="w-3 h-3" />
                        COPY
                      </span>
                    </div>
                    <span className="font-bold text-sm text-[#FFC700] block truncate mt-1">{activeSermon.scripture}</span>
                  </div>
                  <div className="p-3 bg-black/40 rounded-xl border border-gray-900">
                    <span className="text-gray-400 block font-mono">SERMON LENGTH</span>
                    <span className="font-bold text-sm text-white flex items-center gap-1 mt-1">
                      <Clock className="w-3.5 h-3.5 text-[#FFC700]" />
                      {activeSermon.duration}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono text-gray-400 font-semibold uppercase">Sermon Summary & Insights</h4>
                  <p className="text-gray-300 text-sm leading-relaxed font-sans">
                    {activeSermon.description}
                  </p>
                </div>

                <AnimatePresence>
                  {copiedScripture && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-3 bg-[#FFC700]/10 border border-[#FFC700]/30 rounded-xl text-xs text-white max-w-sm"
                    >
                      Copied scriptural reference to clipboard!
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-4 flex flex-wrap gap-4">
                  <a
                    href="https://chat.whatsapp.com/G5g2oPlerooGroupFake"
                    target="_blank"
                    className="bg-[#25D366] hover:bg-[#20ba59] text-white font-mono text-xs font-bold py-3 px-6 rounded-lg transition-all flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    DISCUSS IN WHATSAPP
                  </a>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert("Link copied! Share this sermon with a friend in Kaduna.");
                    }}
                    className="bg-gray-800 hover:bg-gray-700 text-white font-mono text-xs font-bold py-3 px-6 rounded-lg transition-all cursor-pointer"
                  >
                    SHARE LINK
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
