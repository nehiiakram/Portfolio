import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, Rocket, Globe } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa6';

const Contact = () => {
  const [formState, setFormState] = useState('idle'); // idle, sending, sent

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('sending');
    
    // Simulate sending animation
    setTimeout(() => {
      setFormState('sent');
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 px-4 w-full max-w-6xl mx-auto flex flex-col items-center">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white uppercase">
          Have Some Questions?
        </h2>
        
        {/* Contact Info Row */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-white/50 text-xs md:text-sm tracking-wide">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>PAKISTAN</span>
          </div>
          <div className="hidden md:block w-[1px] h-4 bg-white/20"></div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>Email:</span>
            <span>Nehakhan29934@gmail.com</span>
          </div>
          <div className="hidden md:block w-[1px] h-4 bg-white/20"></div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Karachi, Pakistan</span>
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full items-center">
        
        {/* Left Side: Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center items-center"
        >
          <div className="relative w-full max-w-md aspect-square">
            {/* Minimalist Space-themed Email Illustration */}
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
              {/* Envelope Body */}
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                d="M20 60 H180 V160 H20 V60" 
                stroke="white" 
                strokeWidth="2" 
                strokeOpacity="0.3" 
              />
              <path d="M20 60 L100 110 L180 60" stroke="white" strokeWidth="2" strokeOpacity="0.5" />
              
              {/* "Floating" Letter Piece */}
              <motion.rect 
                x="40" y="30" width="120" height="80" 
                rx="4" stroke="white" strokeWidth="1.5" strokeOpacity="0.8"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path 
                d="M60 55 H140 M60 70 H140 M60 85 H100" 
                stroke="white" strokeWidth="1" strokeOpacity="0.4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Orbital Rings */}
              <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="0.5" strokeOpacity="0.1" />
              <motion.circle 
                cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="2" strokeOpacity="0.2" strokeDasharray="10 20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <AnimatePresence mode="wait">
            {formState !== 'sent' ? (
              <motion.form
                key="contact-form-redesign"
                onSubmit={handleSubmit}
                exit={{ 
                  y: -1000, 
                  opacity: 0,
                  transition: { duration: 1, ease: [0.45, 0, 0.55, 1] } 
                }}
                className="flex flex-col gap-5"
              >
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    required
                    className="bg-white/5 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-white/40 transition-all text-white backdrop-blur-sm"
                    placeholder="First Name"
                  />
                  <input 
                    type="text" 
                    required
                    className="bg-white/5 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-white/40 transition-all text-white backdrop-blur-sm"
                    placeholder="Last Name"
                  />
                </div>
                
                <input 
                  type="email" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-white/40 transition-all text-white backdrop-blur-sm"
                  placeholder="What's your email?"
                />

                <textarea 
                  required
                  rows="5"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-white/40 transition-all text-white backdrop-blur-sm resize-none"
                  placeholder="Your questions..."
                ></textarea>

                <div className="flex justify-start md:justify-end mt-2">
                  <motion.button
                    type="submit"
                    disabled={formState === 'sending'}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold rounded-full overflow-hidden relative shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all flex items-center justify-center gap-3"
                  >
                    {formState === 'sending' ? (
                      <motion.div
                        animate={{ y: [0, -40] }}
                        transition={{ duration: 0.5, repeat: Infinity }}
                      >
                        <Rocket className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <>
                        <span className="uppercase text-xs tracking-[0.2em]">Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-12 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center justify-center text-center gap-8"
              >
                <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                  <Rocket className="w-12 h-12 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-2 uppercase tracking-tighter">Transmission Successful</h3>
                  <p className="text-white/60">Your message is travelling through the orbital network. I will respond to your signal shortly.</p>
                </div>
                <button 
                  onClick={() => setFormState('idle')}
                  className="px-8 py-2 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all text-xs uppercase tracking-widest"
                >
                  Send New Signal
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="glass-card mt-16 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md flex justify-center">
        <a 
          href="https://www.linkedin.com/in/neha-akram-2b670735a" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center gap-4 group cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/20 transition-all duration-300">
            <FaLinkedin className="w-5 h-5 text-white/70" />
          </div>
          <div>
            <p className="text-xs text-white/40 uppercase tracking-widest">Connect on</p>
            <p className="text-lg group-hover:text-white transition-colors">LinkedIn Profile</p>
          </div>
        </a>
      </div>

      <footer className="mt-24 text-white/10 text-[8px] tracking-[0.8em] uppercase text-center w-full">
        Antigravity Interface • Neha Akram Khan • Orbital Segment 2026
      </footer>
    </section>
  );
};

export default Contact;

