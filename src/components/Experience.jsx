import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <motion.section 
      id="experience"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 px-4 w-full flex justify-center"
    >
      <div className="glass-card relative overflow-hidden group p-10 md:p-16 max-w-4xl w-full text-center">
        {/* Glow Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-white/10 transition-all duration-700" />
        
        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight relative z-10">
          Career <span className="text-white/50">Goal</span>
        </h2>
        
        <p className="text-lg md:text-2xl text-white/80 font-light leading-relaxed mb-10 relative z-10 max-w-2xl mx-auto">
          As a highly motivated fresher, I am actively seeking <span className="text-white font-semibold">Paid or Unpaid Internship</span> opportunities to leverage my frontend skills, gain industry experience, and contribute to innovative projects.
        </p>

        <motion.div
          animate={{ y: [-3, 3, -3] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="inline-block relative z-10"
        >
          <div className="px-8 py-4 glass-card border-white/20 bg-white/5 hover:bg-white/10 transition-colors shadow-lg shadow-white/5 pointer-events-auto">
            <span className="font-semibold text-lg tracking-widest uppercase">Open to Work</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Experience;
