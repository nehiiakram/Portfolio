import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Rocket } from 'lucide-react';

const ContactForm = () => {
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
    <div className="w-full max-w-4xl mx-auto mt-12 mb-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <h3 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight text-white uppercase">
          Quick Contact
        </h3>
        <p className="text-white/40 text-sm">Have a question or want to work together?</p>
      </motion.div>

      <div className="relative">
        <AnimatePresence mode="wait">
          {formState !== 'sent' ? (
            <motion.form
              key="contact-form-reusable"
              onSubmit={handleSubmit}
              exit={{ 
                y: -20, 
                opacity: 0,
                transition: { duration: 0.5, ease: "easeIn" } 
              }}
              className="flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                placeholder="Your email address"
              />

              <textarea 
                required
                rows="4"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-4 focus:outline-none focus:border-white/40 transition-all text-white backdrop-blur-sm resize-none"
                placeholder="How can I help you?"
              ></textarea>

              <div className="flex justify-center mt-2">
                <motion.button
                  type="submit"
                  disabled={formState === 'sending'}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold rounded-full overflow-hidden relative shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all flex items-center justify-center gap-3 w-full md:w-auto"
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
                      <span className="uppercase text-xs tracking-[0.2em]">Send Signal</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success-message-reusable"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl flex flex-col items-center justify-center text-center gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1 uppercase tracking-tighter">Sent</h3>
                <p className="text-white/60 text-sm">Your message is on its way!</p>
              </div>
              <button 
                onClick={() => setFormState('idle')}
                className="px-6 py-2 rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all text-[10px] uppercase tracking-widest"
              >
                Send Another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ContactForm;
