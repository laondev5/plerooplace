import { useState, FormEvent } from "react";
import { Landmark, CreditCard, CheckCircle2, Wallet, Share2, Copy, ShieldCheck, RefreshCw, Printer } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function GiveSection() {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [selectedAmount, setSelectedAmount] = useState<number>(10000);
  const [customAmount, setCustomAmount] = useState("");
  const [purpose, setPurpose] = useState("Offering");
  
  // simulated payment flow process
  const [paymentStep, setPaymentStep] = useState<"idle" | "processing" | "success">("idle");
  const [donorForm, setDonorForm] = useState({
    name: "",
    email: ""
  });
  const [copiedInfo, setCopiedInfo] = useState<string | null>(null);

  const presetAmounts = {
    NGN: [2500, 5000, 10000, 25000, 50000],
    USD: [10, 25, 50, 100, 250]
  };

  const currentAmount = customAmount ? parseFloat(customAmount) : selectedAmount;

  const handleBankDetailsCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedInfo(label);
    setTimeout(() => {
      setCopiedInfo(null);
    }, 3000);
  };

  const handleGivingSimulationSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!donorForm.name || !donorForm.email || currentAmount <= 0) return;
    
    setPaymentStep("processing");
    
    // Simulate payment loading steps
    setTimeout(() => {
      setPaymentStep("success");
    }, 2200);
  };

  return (
    <div className="pt-24 min-h-screen bg-[#0A0A0A] text-white">
      {/* Narrative header */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 text-center space-y-4 border-b border-gray-900 animate-fadeIn">
        <span className="text-[#FFC700] font-mono text-xs tracking-widest block font-bold uppercase">
          PARTNER & MULTIPLY · THE SPIRIT OF LIBERALITY
        </span>
        <h1 className="text-5xl md:text-7xl font-display tracking-wider uppercase">
          fuel the movement
        </h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed">
          At The Pleroo Place, we don't buy prayers; we build kingdoms! Our outreaches, media systems, and conference operations in Kaduna are fueled entirely by the aggressive, sacrificial generosity of partners like you.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side: Interactive Portal Gateway Form */}
        <div className="bg-[#0E0E0E] rounded-3xl border border-gray-800 p-8 shadow-2xl relative">
          <div className="absolute top-4 right-8 flex items-center gap-2">
            <span className="text-[10px] font-mono text-gray-500">PAYMENT SECURED BY</span>
            <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-widest">PAYSTACK</span>
          </div>

          <h2 className="text-2xl font-display tracking-wider text-white mb-6 uppercase">
            SECURE ONLINE CONTRIBUTION
          </h2>

          <AnimatePresence mode="wait">
            {paymentStep === "success" ? (
              /* Thank you Receipt Certificate */
              <motion.div 
                key="success-receipt"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 text-center py-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#FFC700]/10 border border-[#FFC700]/40 flex items-center justify-center mx-auto text-[#FFC700]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-2xl font-display uppercase tracking-widest text-[#FFC700]">CONTRIBUTION RECEIVED</h3>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto font-sans leading-relaxed">
                    A spiritual and financial token has been successfully recorded. Thank you {donorForm.name} for watering the Kaduna revival atmosphere.
                  </p>
                </div>

                {/* Dynamic Graphic receipt info */}
                <div className="bg-black/80 border border-gray-800 rounded-2xl p-6 text-left space-y-3 font-mono text-xs max-w-sm mx-auto">
                  <div className="flex justify-between">
                    <span className="text-gray-500">RECEIPT NO:</span>
                    <span className="text-white font-bold">TPI-{(Math.floor(Math.random() * 900000) + 100000).toString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">PATRON NAME:</span>
                    <span className="text-white font-bold">{donorForm.name.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">PURPOSE:</span>
                    <span className="text-[#FFC700] font-bold">{purpose.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-900 pt-3">
                    <span className="text-gray-400 font-semibold">TOTAL TRANSMITTED:</span>
                    <span className="text-[#FFC700] font-bold text-sm">
                      {currency === "NGN" ? "₦" : "$"}
                      {currentAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => {
                      setPaymentStep("idle");
                      setCustomAmount("");
                    }}
                    className="bg-transparent border border-[#FFC700] text-[#FFC700] font-mono text-xs font-bold py-2.5 px-6 rounded-lg hover:bg-[#FFC700] hover:text-[#0A0A0A] transition-all cursor-pointer"
                  >
                    GIVE AGAIN
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="bg-gray-800 text-white font-mono text-xs font-bold py-2.5 px-6 rounded-lg flex items-center gap-1.5 hover:bg-gray-700 transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    PRINT PROOF
                  </button>
                </div>
              </motion.div>
            ) : paymentStep === "processing" ? (
              /* Secure processing simulated loader */
              <motion.div 
                key="loading-spinner"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20 space-y-6"
              >
                <RefreshCw className="w-16 h-16 text-[#FFC700] animate-spin mx-auto" />
                <div>
                  <h3 className="text-lg font-mono font-semibold tracking-wider">VERIFYING WITH NIGERIAN INTER-SWITCH NETWORKS...</h3>
                  <p className="text-xs text-gray-500 mt-1 font-sans">Please do not refresh nor exit. Securing merchant nodes.</p>
                </div>
              </motion.div>
            ) : (
              /* Standard Giving selection Form */
              <motion.form 
                key="giving-inputs"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleGivingSimulationSubmit} 
                className="space-y-6 text-left font-sans"
              >
                
                {/* Currency Selector Slider toggle */}
                <div>
                  <label className="block text-gray-400 font-mono text-xs mb-2">SELECT CURRENCY</label>
                  <div className="flex bg-black p-1 rounded-xl border border-gray-800 max-w-[160px]">
                    <button
                      type="button"
                      onClick={() => {
                        setCurrency("NGN");
                        setSelectedAmount(10000);
                      }}
                      className={`flex-1 py-1 px-3 text-center rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                        currency === "NGN" ? "bg-[#FFC700] text-[#0A0A0A]" : "text-gray-400"
                      }`}
                    >
                      NGN ₦
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrency("USD");
                        setSelectedAmount(50);
                      }}
                      className={`flex-1 py-1 px-3 text-center rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                        currency === "USD" ? "bg-[#7B2FBE] text-white" : "text-gray-400"
                      }`}
                    >
                      USD $
                    </button>
                  </div>
                </div>

                {/* Donation Allocation Purpose select drop */}
                <div>
                  <label className="block text-gray-400 font-mono text-xs mb-2">GIVING PORTAL ALLOCATION</label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full bg-black border border-gray-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#FFC700]"
                  >
                    <option value="Offering">Sunday Covenant Offering</option>
                    <option value="Tithe">10% Prophetic Covenant Tithe</option>
                    <option value="Project Pleroo">Project Pleroo Center Restoration</option>
                    <option value="Kaduna Outreaches">Kaduna Northern Missionary Outreaches</option>
                  </select>
                </div>

                {/* Amount Chip options */}
                <div>
                  <label className="block text-gray-400 font-mono text-xs mb-2">SELECT AMOUNT</label>
                  <div className="grid grid-cols-5 gap-2">
                    {presetAmounts[currency].map((amount) => (
                      <button
                        type="button"
                        key={amount}
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount("");
                        }}
                        className={`py-2 px-1 text-center rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                          selectedAmount === amount && !customAmount
                            ? currency === "NGN"
                              ? "bg-[#FFC700] text-[#0A0A0A] border-[#FFC700]"
                              : "bg-[#7B2FBE] text-white border-[#7B2FBE]"
                            : "bg-black border-gray-800 text-gray-400 hover:text-white"
                        }`}
                      >
                        {currency === "NGN" ? "₦" : "$"}
                        {amount.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Amount Manual Entry */}
                <div>
                  <label className="block text-gray-400 font-mono text-xs mb-2">OR SPECIFY CUSTOM CONTRIBUTION</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-mono text-sm">
                      {currency === "NGN" ? "₦" : "$"}
                    </span>
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="Enter custom absolute value..."
                      className="w-full bg-black border border-gray-800 rounded-xl pl-10 pr-4 py-3.5 text-xs text-white focus:outline-none focus:border-[#FFC700]"
                    />
                  </div>
                </div>

                {/* Personal Information form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-400 font-mono mb-1 text-[11px]">Donor Name</label>
                    <input
                      type="text"
                      required
                      value={donorForm.name}
                      onChange={(e) => setDonorForm({ ...donorForm, name: e.target.value })}
                      placeholder="e.g. Kola Abraham"
                      className="w-full bg-black border border-gray-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-mono mb-1 text-[11px]">Email Address</label>
                    <input
                      type="email"
                      required
                      value={donorForm.email}
                      onChange={(e) => setDonorForm({ ...donorForm, email: e.target.value })}
                      placeholder="e.g. donor@gmail.com"
                      className="w-full bg-black border border-gray-800 rounded-xl p-3 text-white focus:outline-none focus:border-[#FFC700] text-xs"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-[#FFC700] text-[#0A0A0A] font-mono text-xs font-bold py-4 tracking-widest uppercase rounded-xl hover:bg-white transition-all duration-300 mt-2 cursor-pointer"
                >
                  PROCEED SECURELY NGN APPROVED
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Kaduna Manual Bank Transfers */}
        <div className="space-y-8">
          <div className="bg-[#0E0E0E] rounded-3xl border border-gray-800 p-8 space-y-6 relative">
            <div className="inline-flex p-3 rounded-full bg-[#7B2FBE]/10 border border-[#7B2FBE]/30 text-[#7B2FBE]">
              <Landmark className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-2xl font-display tracking-wider uppercase">MANUAL BANK TRANSFER DETAILS</h3>
              <p className="text-gray-400 text-xs mt-1">If you prefer manual wire transfers within Nigeria or foreign swift transfers, utilize our official covenant bank outposts listed below.</p>
            </div>

            {/* Account Info list with copy triggers! */}
            <div className="space-y-4 text-left">
              <div className="p-4 bg-black/60 rounded-2xl border border-gray-900 flex justify-between items-center group">
                <div>
                  <span className="text-gray-500 font-mono text-[9px] block">LOCAL NAIRA OFFERING ACCOUNT</span>
                  <span className="text-sm font-bold block text-white">ACCESS BANK PLC</span>
                  <span className="text-lg font-mono text-[#FFC700] font-bold block">1028374829</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBankDetailsCopy("1028374829", "Naira Offering Account")}
                  className="bg-gray-900 border border-gray-800 text-xs font-mono font-bold py-1.5 px-3 rounded hover:bg-white hover:text-black transition-all cursor-pointer flex items-center gap-1 text-white"
                >
                  <Copy className="w-3.5 h-3.5" />
                  COPY
                </button>
              </div>

              <div className="p-4 bg-black/60 rounded-2xl border border-gray-900 flex justify-between items-center group">
                <div>
                  <span className="text-gray-500 font-mono text-[9px] block">PROPHETIC TITHES ACCOUNT</span>
                  <span className="text-sm font-bold block text-white">GUARANTY TRUST BANK</span>
                  <span className="text-lg font-mono text-[#FFC700] font-bold block">0471827483</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBankDetailsCopy("0471827483", "GTB Tithe Account")}
                  className="bg-gray-900 border border-gray-800 text-xs font-mono font-bold py-1.5 px-3 rounded hover:bg-white hover:text-black transition-all cursor-pointer flex items-center gap-1 text-white"
                >
                  <Copy className="w-3.5 h-3.5" />
                  COPY
                </button>
              </div>

              <div className="p-4 bg-black/60 rounded-2xl border border-gray-900 flex justify-between items-center group">
                <div>
                  <span className="text-gray-500 font-mono text-[9px] block">GLOBAL SEED MISSIONARIES (USD ONLY)</span>
                  <span className="text-sm font-bold block text-white">UNITED BANK FOR AFRICA (DOMICILIARY)</span>
                  <span className="text-lg font-mono text-[#FFC700] font-bold block">5038194829</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBankDetailsCopy("5038194829", "UBA USD Account")}
                  className="bg-gray-900 border border-gray-800 text-xs font-mono font-bold py-1.5 px-3 rounded hover:bg-white hover:text-black transition-all cursor-pointer flex items-center gap-1 text-white"
                >
                  <Copy className="w-3.5 h-3.5" />
                  COPY
                </button>
              </div>
            </div>

            <AnimatePresence>
              {copiedInfo && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-3 bg-[#FFC700]/10 border border-[#FFC700]/30 rounded-xl text-xs text-white max-w-sm flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FFC700]" />
                  <span>Copied {copiedInfo} details to clipboard!</span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-4 border-t border-gray-900 p-2.5 bg-[#FFC700]/5 rounded-xl text-center text-xs text-gray-300 font-mono flex items-center gap-2 justify-center">
              <ShieldCheck className="w-4 h-4 text-[#FFC700] flex-shrink-0" />
              <span>Note: Once completed, please snap a screenshot and register transaction verification with Sister Naomi on our WhatsApp channels.</span>
            </div>
          </div>

          <div className="p-6 bg-black border border-gray-900 rounded-3xl space-y-3 text-left font-sans">
            <h4 className="text-xs font-mono text-gray-300 uppercase font-semibold">Our Accountability Lock</h4>
            <p className="text-gray-500 text-xs leading-relaxed">
              Every single naira or dollar contributed at The Pleroo Place undergoes rigorous auditing. Funds are directed immediately into venue rent at Omas Event Center, digital broadcast gear, high-impact Northern Nigeria missions, and community welfare aid. We are transparent because honor is our baseline.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
