import { useState, useEffect } from "react";
import { Sparkles, Radio, Menu, X, Landmark, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  isLive: boolean;
}

export default function Navbar({ currentTab, setTab, isLive }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "sermons", label: "SERMONS" },
    { id: "events", label: "EVENTS" },
    { id: "connect", label: "CONNECT" },
    { id: "give", label: "GIVE" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-gray-800 py-3 animate-fadeIn"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo Text / Identity */}
        <button
          onClick={() => {
            setTab("home");
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 cursor-pointer text-left focus:outline-none"
        >
          <div className="relative p-1">
            <span className="text-[#FFC700] font-display text-4xl tracking-wider select-none leading-none block">
              PLEROO
            </span>
            <span className="text-white text-[10px] font-mono block tracking-[0.25em] leading-none mt-1">
              INTERNATIONAL
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`font-mono text-sm tracking-widest relative py-1 cursor-pointer transition-colors duration-200 focus:outline-none ${
                currentTab === item.id
                  ? "text-[#FFC700]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
              {currentTab === item.id && (
                <motion.span
                  layoutId="activeNavUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FFC700]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Live CTA and Support Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => setTab("watch")}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs tracking-wider font-bold transition-all duration-300 cursor-pointer ${
              isLive
                ? "bg-red-600 text-white hover:bg-red-700 live-pulse"
                : "bg-[#7B2FBE]/20 text-purple-300 border border-[#7B2FBE]/40 hover:bg-[#7B2FBE] hover:text-white"
            }`}
          >
            <Radio className="w-4 h-4" />
            {isLive ? "WATCH LIVE NOW" : "WATCH STREAM"}
          </button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTab("give")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-xs font-semibold tracking-wider bg-[#FFC700] text-[#0A0A0A] hover:bg-white transition-all cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-[#0a0a0a]" />
            GIVE
          </motion.button>
        </div>

        {/* Mobile Toggle Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white hover:text-[#FFC700] transition-colors p-2"
        >
          {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-[72px] left-0 w-full h-screen bg-[#0A0A0A]/98 border-t border-gray-900 px-6 py-8 flex flex-col gap-6"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`font-display text-4xl text-left tracking-wider py-2 border-b border-gray-900 cursor-pointer ${
                  currentTab === item.id ? "text-[#FFC700]" : "text-white hover:text-[#FFC700]"
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Special Stream Callout */}
            <button
              onClick={() => {
                setTab("watch");
                setMobileMenuOpen(false);
              }}
              className={`flex items-center justify-between w-full p-4 mt-4 rounded-xl font-mono text-sm tracking-wider font-bold text-left ${
                isLive
                  ? "bg-red-600/20 text-red-500 border border-red-500/40"
                  : "bg-[#7B2FBE]/10 text-purple-300 border border-[#7B2FBE]/30"
              }`}
            >
              <span className="flex items-center gap-2">
                <Radio className="w-5 h-5 animate-pulse" />
                {isLive ? "WE'RE ONLINE NOW" : "WATCH SERMONS ARCHIVE"}
              </span>
              <span className="text-xs text-gray-400">TAP HERE →</span>
            </button>

            {/* Special Giving Callout */}
            <button
              onClick={() => {
                setTab("give");
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full p-4 rounded-xl font-mono text-sm font-bold bg-[#FFC700] text-[#0A0A0A]"
            >
              <Landmark className="w-5 h-5" />
              FUEL THE MOVEMENT (GIVE)
            </button>

            <div className="text-center text-xs font-mono text-gray-500 mt-auto pb-24">
              THE PLEROO PLACE INTERNATIONAL<br />
              KADUNA, NIGERIA
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
