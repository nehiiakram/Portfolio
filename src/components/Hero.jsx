import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  const profileImage = "/src/assets/profile.jpg.jpeg";
  const fallbackImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&h=400&q=80";

  return (
    <motion.section 
      id="home"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20"
    >
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="glass-card p-10 md:p-16 relative overflow-hidden group max-w-4xl w-full flex flex-col items-center"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        {/* Avatar Profile Picture */}
        <div className="relative mb-8 group/avatar cursor-pointer">
          <motion.div 
            animate={{ 
              boxShadow: ["0 0 20px rgba(255,255,255,0.1)", "0 0 40px rgba(255,255,255,0.2)", "0 0 20px rgba(255,255,255,0.1)"] 
            }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="absolute inset-0 bg-white/5 rounded-full blur-2xl scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent rounded-full opacity-50 group-hover/avatar:opacity-100 transition-opacity duration-500 z-10" />
          <img 
            src={profileImage} 
            onError={(e) => { e.target.src = fallbackImage; }}
            alt="Neha Akram Khan Profile" 
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-white/20 relative z-20 transition-all duration-700 mx-auto group-hover/avatar:scale-105"
          />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 relative z-10">
          Neha Akram Khan
        </h1>
        <p className="text-lg md:text-xl text-white/70 font-light tracking-wide mb-8 relative z-10">
          Future Full Stack Developer <span className="mx-2 opacity-50">|</span> Tech Visionary
        </p>

        {/* Social Links */}
        <div className="flex gap-6 relative z-10">
          <a href="https://github.com/nehiiakram" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors group/icon">
            <FaGithub className="w-6 h-6 text-white/70 group-hover/icon:text-white" />
          </a>
          <a href="https://www.linkedin.com/in/neha-akram-2b670735a" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors group/icon">
            <FaLinkedin className="w-6 h-6 text-white/70 group-hover/icon:text-white" />
          </a>
          <a href="mailto:Nehakhan29934@gmail.com" title="Nehakhan29934@gmail.com" className="p-3 rounded-full glass-card hover:bg-white/10 transition-colors group/icon">
            <FaEnvelope className="w-6 h-6 text-white/70 group-hover/icon:text-white" />
          </a>
        </div>
        
        {/* Download Resume Button
        <motion.a 
          href="#"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-8 py-3 rounded-full bg-white text-black font-semibold tracking-wide hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all z-10"
        >
          Download Resume
        </motion.a> */}
      </motion.div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        {/*  */}
      </motion.div>
    </motion.section>
  );
};

export default Hero;
