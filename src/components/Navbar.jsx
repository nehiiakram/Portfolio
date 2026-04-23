import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '#home' },
  { name: 'About', path: '#about' },
  { name: 'Skills', path: '#skills' },
  { name: 'Projects', path: '#projects' },
  { name: 'Experience', path: '#experience' },
  { name: 'Contact', path: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (e, path) => {
    e.preventDefault();
    setIsOpen(false);
    const id = path.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-0 left-0 right-0 z-[100] flex justify-center py-6 px-4 pointer-events-none"
      >
        {/* Desktop Navbar (Pill) */}
        <div className="hidden md:flex glass-card px-8 py-3 rounded-full gap-8 items-center bg-black/20 backdrop-blur-xl border border-white/10 shadow-[0_4px_30px_rgba(255,255,255,0.02)] pointer-events-auto">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              onClick={(e) => handleClick(e, link.path)}
              className="text-sm tracking-widest uppercase transition-all relative group text-white/60 hover:text-white px-2 py-1"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 h-[2px] bg-white/80 transition-all duration-300 blur-[1px] w-0 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden flex w-full justify-end pointer-events-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-4 rounded-full glass-card bg-white/5 border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-6 md:hidden"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={() => setIsOpen(false)} />
            <div className="glass-card w-full max-w-sm p-8 flex flex-col gap-6 items-center relative z-10 border-white/10 bg-white/5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleClick(e, link.path)}
                  className="text-xl tracking-[0.2em] uppercase text-white/70 hover:text-white transition-all py-4 w-full text-center border-b border-white/5 last:border-none"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
