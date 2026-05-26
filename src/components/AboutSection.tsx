import { LEADERSHIP, CORE_VALUES } from "../data";
import { ShieldCheck, Heart, User, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <div className="pt-24 min-h-screen bg-[#0A0A0A] text-white">
      {/* Magazine Core Hero banner */}
      <div className="relative py-20 px-4 md:px-8 border-b border-gray-900 bg-gradient-to-b from-[#111111] via-[#0A0A0A] to-[#0A0A0A] overflow-hidden">
        {/* Abstract background blobs for premium vibe */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#7B2FBE]/10 filter blur-[80px] -z-10 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#FFC700]/5 filter blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-[#FFC700] font-mono tracking-widest text-xs font-bold uppercase block">
            WHO WE ARE · THE MANIFEST REBEL
          </span>
          <h1 className="text-6xl md:text-9xl font-display tracking-wide text-white leading-none">
            A MOVEMENT, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC700] to-[#7B2FBE]">
              NOT AN INSTITUTION
            </span>
          </h1>
          <p className="text-gray-400 font-sans text-lg max-w-2xl mx-auto leading-relaxed pt-2">
            The Pleroo Place International is Kaduna's premier youth-driven Christian assembly. We are not interested in traditional religious checklists. We exist to experience the raw dimensional fullness of God until Christ is formulated inside men.
          </p>
        </div>
      </div>

      {/* Magazine Layout: Our Genesis Story */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left column text */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#7B2FBE]">
            <span>01</span>
            <span className="w-8 h-[1px] bg-[#7B2FBE]" />
            <span>OUR GENESIS STORY</span>
          </div>
          <h2 className="text-4xl font-display tracking-widest text-white leading-tight">
            BORN OUT OF HUNGER IN KADUNA, NIGERIA
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed">
            The Pleroo Place began not with finance or layout blueprints, but with raw spiritual desperation. A small group of university students and young creatives gathering in a dark room in Kaduna, tired of formal religious routine, cried out for real power, real presence, and a real standard of Christ.
          </p>
          <p className="text-gray-400 text-sm leading-relaxed">
            What started as a localized home prayer altar erupted. Hundreds, then thousands, of hungry Gen Z and Millennial youths started packing spaces, seeking a faith that didn't demand them to dial down their intelligence, culture, or artistic zeal. TPI became an oasis of the absolute supernatural.
          </p>
          
          <div className="border-l-4 border-[#FFC700] pl-4 italic text-gray-300 text-sm font-sans my-6 bg-[#111111]/40 py-3 pr-2 rounded-r-lg">
            "We are not here to build comfortable Sunday observers. We are raising an army of cultural pioneers and spiritual watchmen who can establish Jesus in offices, campuses, and global networks."
            <span className="block text-xs font-mono font-bold text-[#FFC700] mt-1 not-italic">— PASTOR JOSHUA CALEB</span>
          </div>
        </div>

        {/* Right column imagery block */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#7B2FBE]/20 to-transparent rounded-2xl -z-10" />
          <motion.img
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            src="https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=800&auto=format&fit=crop"
            alt="Pleroo Place youth worship moments"
            className="rounded-2xl border border-gray-800 grayscale hover:grayscale-0 transition-all duration-500 w-full object-cover h-[450px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-6 -right-6 bg-[#FFC700] text-[#0a0a0a] p-6 rounded-xl hidden md:block max-w-[220px]">
            <p className="font-display text-4xl leading-tight font-bold">100% YOUTH</p>
            <p className="font-mono text-xs text-[#0a0a0a] font-semibold mt-1">Driving spiritual and cultural reformation.</p>
          </div>
        </div>
      </div>

      {/* Core Values Section */}
      <div className="bg-[#070707] py-20 px-4 md:px-8 border-t border-b border-gray-900">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center md:text-left">
            <span className="text-[#FFC700] font-mono tracking-widest text-xs font-bold uppercase block">
              THE BLUEPRINTS
            </span>
            <h2 className="text-4xl md:text-5xl font-display tracking-widest text-white mt-1">
              OUR CORE ANCHORS
            </h2>
            <p className="text-gray-400 text-sm max-w-md mt-1">
              These are the foundational codes that regulate the atmosphere of our gathering and daily life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={val.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-[#0E0E0E] p-8 rounded-2xl border border-gray-800 transition-all duration-300 gold-border-hover group"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[#FFC700] font-mono text-3xl font-bold leading-none">
                    {val.number}
                  </span>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Sparkles className="w-5 h-5 text-[#FFC700]" />
                  </div>
                </div>
                <h3 className="text-xl font-bold font-sans text-white mb-3 group-hover:text-[#FFC700] transition-colors">
                  {val.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-sans">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Leadership Team Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 space-y-12">
        <div className="text-center">
          <span className="text-[#7B2FBE] font-mono tracking-widest text-xs font-bold uppercase block">
            THE CARRIERS OF THE VOICE
          </span>
          <h2 className="text-4xl md:text-5xl font-display tracking-wider text-white mt-1">
            LEADERSHIP TEAM
          </h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto mt-1">
            Men and women who have yielded their talents to maintain the purity of the Kaduna sound.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {LEADERSHIP.map((lead, idx) => (
            <motion.div
              key={lead.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-[#0E0E0E] rounded-2xl border border-gray-800 overflow-hidden shadow-lg hover:border-[#7B2FBE] transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={lead.image}
                  alt={lead.name}
                  className="w-full h-full object-cover filter grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm border border-gray-800 rounded-full py-1 px-3 text-xs font-mono text-[#FFC700]">
                  {lead.role}
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-display tracking-wider text-white group-hover:text-[#FFC700] transition-colors">
                    {lead.name}
                  </h3>
                  <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                    {lead.bio}
                  </p>
                </div>

                {lead.quote && (
                  <div className="mt-4 pt-4 border-t border-gray-900 italic text-[11px] text-gray-500 font-sans">
                    "{lead.quote}"
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
