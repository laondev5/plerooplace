import { useState, useEffect, useRef, FormEvent } from "react";
import { MessageSquare, Send, Users, Youtube, Calendar, ArrowRight, CheckCircle2, AlertCircle, Clock, Heart, Bell } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Comment {
  id: string;
  user: string;
  text: string;
  time: string;
  isModerator?: boolean;
}

const PRESET_COMMENTS: Comment[] = [
  { id: "1", user: "Sophia Bala", text: "The Holy Spirit is tangible in this place! Let us surrender all.", time: "10:02 AM", isModerator: true },
  { id: "2", user: "Emmanuel Ohaji", text: "Let us know where you are streaming from! Mention your Kaduna outposts.", time: "10:03 AM", isModerator: true },
  { id: "3", user: "Gideon Barnawa", text: "Streaming live from Barnawa, Kaduna! The sound quality is pristine today.", time: "10:04 AM" },
  { id: "4", user: "Daniel Sabo", text: "Pneumatikos is literal spiritual fire! Wow, Pastor Joshua on point.", time: "10:04 AM" },
  { id: "5", user: "Mercy John", text: "Christ is being formed in my spirit today! Powerful teaching.", time: "10:05 AM" },
  { id: "6", user: "Kolawole Sule", text: "I'm experiencing literal chills during this worship section. More grace to TPI SOUND!", time: "10:06 AM" },
  { id: "7", user: "Naomi K.", text: "First timer online here! Love the energy of this church.", time: "10:07 AM" },
];

const BOT_RESPONSES = [
  "Amen! We agree with you in prayer.",
  "Let Christ be formed in us all! Keep typing your testimonies.",
  "Kaduna is experiencing massive spiritual awakening right now!",
  "Pleroo Place represents dynamic force. Welcome to the family!",
  "Feel free to submit your prayer request below, our intercessors are active!",
  "God is definitely in Kaduna today! Power and fire."
];

export default function LiveStreamSection() {
  const [comments, setComments] = useState<Comment[]>(PRESET_COMMENTS);
  const [currentMessage, setCurrentMessage] = useState("");
  const [activeUsers, setActiveUsers] = useState(342);
  const [reminderSet, setReminderSet] = useState(false);
  const [emailForReminder, setEmailForReminder] = useState("");
  const [isPrayerSubmitting, setIsPrayerSubmitting] = useState(false);
  const [prayerResponse, setPrayerResponse] = useState<string | null>(null);

  const [prayerForm, setPrayerForm] = useState({
    name: "",
    whatsapp: "",
    request: "",
    isUrgent: false
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scrolling the chat panel to the bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [comments]);

  // Simulate active viewers dynamic oscillation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers((prev) => prev + Math.floor(Math.random() * 11) - 5);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Simulate periodic chat flow
  useEffect(() => {
    const interval = setInterval(() => {
      const names = [
        "Faith Kaduna", "Blessing Samuel", "Oche Joseph", "Halima Barnawa", 
        "Promise Isa", "Victor Abubakar", "Chinedu Barnawa", "Abiodun Kaduna"
      ];
      const texts = [
        "Revealing Jesus in all fullness!",
        "TPI Sound is exceptional indeed.",
        "Northern youth are on fire for the Gospel!",
        "My heart is wide open. Prepare my heart.",
        "Such a beautiful movement. Solid typography on the lyric screen too!",
        "Yes! Galatians 4:19 keys are matching my devotion this week."
      ];
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomText = texts[Math.floor(Math.random() * texts.length)];
      
      const newComment: Comment = {
        id: Date.now().toString(),
        user: randomName,
        text: randomText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setComments(prev => [...prev, newComment]);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  // Handling sending chat comment
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!currentMessage.trim()) return;

    const myComment: Comment = {
      id: "user-" + Date.now(),
      user: "You",
      text: currentMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setComments((prev) => [...prev, myComment]);
    const userMsg = currentMessage;
    setCurrentMessage("");

    // Simulate reactive response in 1.8 seconds
    setTimeout(() => {
      const randomTrigger = BOT_RESPONSES[Math.floor(Math.random() * BOT_RESPONSES.length)];
      const botComment: Comment = {
        id: "bot-" + Date.now(),
        user: "TPI Host",
        text: `@You, ${randomTrigger}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isModerator: true
      };
      setComments((prev) => [...prev, botComment]);
    }, 1800);
  };

  // Set event reminder
  const handleReminderSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!emailForReminder) return;
    setReminderSet(true);
    setTimeout(() => {
      setReminderSet(false);
      setEmailForReminder("");
    }, 6000);
  };

  // Handle Prayer request submission
  const handlePrayerSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!prayerForm.name || !prayerForm.request) return;
    setIsPrayerSubmitting(true);

    setTimeout(() => {
      setIsPrayerSubmitting(false);
      setPrayerResponse("Your physical & spiritual request has been received on the altar. Our pastoral care intercession network is already pleading your cause. Expect answers!");
      setPrayerForm({ name: "", whatsapp: "", request: "", isUrgent: false });
    }, 1200);
  };

  return (
    <div className="pt-24 min-h-screen bg-[#0A0A0A] text-white">
      {/* Upper header */}
      <div className="border-b border-gray-900 bg-[#0E0E0E] py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
              </span>
              <span className="text-[#FFC700] font-mono font-bold tracking-widest text-xs">
                LIVE BROADCAST CENTER
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display tracking-wider text-white mt-1">
              SUNDAY EXPERIENCE EXTRAORDINARY
            </h1>
            <p className="text-gray-400 font-sans text-sm mt-1 max-w-2xl">
              "Revealing Jesus, Experiencing His Fullness Until Christ is Formed in Men" · Kaduna, Nigeria
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#232323]/50 border border-gray-800 rounded-full px-4 py-1.5 self-start md:self-auto">
            <Users className="w-4 h-4 text-[#FFC700]" />
            <span className="text-xs font-mono tracking-widest text-[#B0B0B0]">
              <span className="text-white font-bold">{activeUsers}</span> FELLOW WORSHIPPERS ONLINE
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stream Video Panel */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="aspect-video w-full bg-[#111] rounded-2xl border border-gray-900 overflow-hidden relative shadow-2xl shadow-[#7B2FBE]/5">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/M7lc1UVf-VE?autoplay=1&mute=1&controls=1&showinfo=0&rel=0&loop=1"
              title="The Pleroo Place International Live Broadcast"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start gap-6 bg-[#0E0E0E] p-6 rounded-2xl border border-gray-900">
            <div className="flex-1">
              <span className="text-[#FFC700] text-xs font-mono font-bold">CURRENT SERMON OUTLINE</span>
              <h2 className="text-xl font-bold mt-1 text-white">CONSTRUCTING THE INNER MAN: The Law of Formation</h2>
              <p className="text-gray-400 text-xs mt-1">Presented by Lead Pastor Joshua Caleb</p>
              <div className="flex items-center gap-4 mt-4 font-mono text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#FFC700]" />
                  SCRIPTURE: Galatians 4:19, Ephesians 3:16
                </span>
              </div>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                Building an internal capacity for high dimension spiritual power. Learn the biological formation keys: quiet alignment, doctrinal integrity, and the northern Kaduna territorial calling.
              </p>
            </div>

            <div className="w-full md:w-auto self-stretch flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-800 pt-4 md:pt-0 md:pl-6">
              <div>
                <span className="text-[#7B2FBE] text-xs font-mono font-bold block mb-1">GIVING PORTAL</span>
                <p className="text-xs text-gray-400 mb-3 max-w-[200px]">Partner with Pleroo Place project to fuel missionary events around Kaduna.</p>
              </div>
              <button className="w-full bg-[#FFC700] text-[#0A0A0A] font-mono text-xs font-bold tracking-wider py-2.5 px-4 rounded-lg hover:bg-white transition-all cursor-pointer">
                GIVE OFFERING NGN
              </button>
            </div>
          </div>
        </div>

        {/* Live Chat Panel */}
        <div className="bg-[#0E0E0E] rounded-2xl border border-gray-900 overflow-hidden flex flex-col h-[520px] shadow-lg">
          <div className="bg-[#111] p-4 border-b border-gray-900 flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-xs tracking-wider text-gray-300">
              <MessageSquare className="w-4 h-4 text-[#FFC700]" />
              LIVE CONGREGATION CHAT
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse"></span>
          </div>

          {/* Active Logs scrolling content */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs font-sans">
            <AnimatePresence initial={false}>
              {comments.map((comment) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={comment.id} 
                  className="p-2.5 rounded-lg bg-black/40 border border-gray-900/40 relative"
                >
                  <div className="flex justify-between items-start">
                    <span className={`font-mono font-bold uppercase tracking-wider flex items-center gap-1 ${
                      comment.isModerator ? "text-[#FFC700]" : comment.user === "You" ? "text-cyan-400" : "text-white"
                    }`}>
                      {comment.isModerator && <span className="bg-[#FFC700] text-[#0A0A0A] text-[8px] font-black px-1.5 rounded gap-1 mr-1">HOST</span>}
                      {comment.user}
                    </span>
                    <span className="text-[10px] text-gray-600 font-mono">{comment.time}</span>
                  </div>
                  <p className="text-gray-300 mt-1 leading-relaxed">{comment.text}</p>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          {/* Chat Post entry */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-gray-900 bg-black/30 flex gap-2">
            <input
              type="text"
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              placeholder="Join Kaduna revival chat..."
              className="flex-grow bg-[#151515] text-white border border-gray-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#FFC700]"
            />
            <button
              type="submit"
              className="bg-[#FFC700] text-[#0A0A0A] p-2 rounded-lg hover:bg-white transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Set Reminder Section and Prayer Request Area */}
      <div className="bg-black py-16 px-4 md:px-8 border-t border-gray-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Calendar Set Reminder Block */}
          <div className="space-y-6">
            <div className="inline-flex p-3 rounded-full bg-[#7B2FBE]/10 border border-[#7B2FBE]/30 text-[#7B2FBE]">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-3xl font-display tracking-wider">NEVER MISS A PLEROO BROADCAST</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md font-sans">
              Sundays are massive! Let us send you a helpful direct reminder right before the live stream begins. Ensure your visual and spiritual preparedness. We'll send you the live outlines too!
            </p>

            <form onSubmit={handleReminderSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={emailForReminder}
                onChange={(e) => setEmailForReminder(e.target.value)}
                placeholder="your.email@gmail.com"
                className="bg-[#0E0E0E] text-white border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#7B2FBE] flex-grow"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-[#7B2FBE] hover:bg-[#8F3FD4] text-white font-mono text-xs font-semibold tracking-wider py-3 px-6 rounded-lg transition-all whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
              >
                <Bell className="w-4 h-4" />
                SET REMINDER
              </motion.button>
            </form>

            <AnimatePresence>
              {reminderSet && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-4 bg-[#FFC700]/10 border border-[#FFC700]/40 rounded-xl flex items-center gap-3 text-xs text-white max-w-md"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FFC700]" />
                  <span>Success: Calendar hook set! We'll push live notifications.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Prompt direct Prayer Requests */}
          <div className="bg-[#0E0E0E] p-8 rounded-2xl border border-gray-900 space-y-4">
            <div>
              <span className="text-[#FFC700] font-mono text-xs tracking-widest block font-bold">ALTAR SUPPORT</span>
              <h3 className="text-2xl font-display tracking-wider text-white mt-1">SEND AN ALTAR PRAYER REQUEST</h3>
              <p className="text-gray-400 text-xs mt-1 font-sans">Our localized, dedicated intercessors inspect and pray over every request immediately.</p>
            </div>

            {prayerResponse ? (
              <div className="p-4 bg-purple-950/40 border border-purple-500/40 rounded-xl flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#FFC700] font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>TRANSMITTED TO ALTAR</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">{prayerResponse}</p>
                <button 
                  onClick={() => setPrayerResponse(null)} 
                  className="text-white text-left underline font-mono text-[10px] mt-2 block cursor-pointer focus:outline-none"
                >
                  Send Another Prayer Request
                </button>
              </div>
            ) : (
              <form onSubmit={handlePrayerSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 font-mono mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={prayerForm.name}
                      onChange={(e) => setPrayerForm({ ...prayerForm, name: e.target.value })}
                      placeholder="e.g. Kola Abraham"
                      className="w-full bg-black/60 border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-mono mb-1">WhatsApp Phone Number</label>
                    <input
                      type="text"
                      required
                      value={prayerForm.whatsapp}
                      onChange={(e) => setPrayerForm({ ...prayerForm, whatsapp: e.target.value })}
                      placeholder="e.g. +234 812..."
                      className="w-full bg-black/60 border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 font-mono mb-1">Your Concrete Spiritual / Physical Challenge</label>
                  <textarea
                    rows={3}
                    required
                    value={prayerForm.request}
                    onChange={(e) => setPrayerForm({ ...prayerForm, request: e.target.value })}
                    placeholder="We believe in miracles. State your need clearly."
                    className="w-full bg-black/60 border border-gray-800 rounded-lg p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs resize-none"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <label className="flex items-center gap-2 text-gray-400 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={prayerForm.isUrgent}
                      onChange={(e) => setPrayerForm({ ...prayerForm, isUrgent: e.target.checked })}
                      className="accent-[#FFC700]"
                    />
                    <span>Urgent: Pray Over This on Live Sunday Altar</span>
                  </label>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={isPrayerSubmitting}
                    className="bg-white text-[#0A0A0A] hover:bg-[#FFC700] font-mono font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer text-xs"
                  >
                    {isPrayerSubmitting ? "SENDING PROPOSAL..." : "SUBMIT REQUEST"}
                  </motion.button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
