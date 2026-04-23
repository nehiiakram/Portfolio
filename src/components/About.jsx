import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="py-24 px-4 flex flex-col items-center w-full"
    >
      <div className="glass-card p-10 md:p-16 max-w-5xl w-full flex flex-col lg:flex-row gap-12 items-center relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none group-hover:bg-white/10 transition-all duration-700" />

        <div className="flex-1 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            About <span className="text-white/50">Me</span>
          </h2>
          <p className="text-lg md:text-xl text-white/80 font-light leading-relaxed mb-6">
            As a visionary developer bridging technical Engineering with high-performance Web Development, I specialize in crafting seamless digital experiences. After completing my Intermediate in Engineering, I am now honing my expertise in Full Stack Development at Saylani Mass IT Training. My passion lies in integrating sophisticated financial insights into technical solutions, driven by a mission to build the future of fintech. For me, coding is more than just logic—it’s the art of creating impactful, future-ready solutions.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-4 w-full md:w-auto relative z-10">
          <div className="glass-card bg-white/5 border-white/10 p-6 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
            <span className="text-4xl font-bold text-white mb-2">10+</span>
            <span className="text-white/50 text-xs uppercase tracking-widest text-center">Projects Built</span>
          </div>
          <div className="glass-card bg-white/5 border-white/10 p-6 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
            <span className="text-4xl font-bold text-white mb-2">∞</span>
            <span className="text-white/50 text-xs uppercase tracking-widest text-center">Lines of Code</span>
          </div>
          <div className="glass-card bg-white/5 border-white/10 p-6 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
            <span className="text-4xl font-bold text-white mb-2">24/7</span>
            <span className="text-white/50 text-xs uppercase tracking-widest text-center">Dedication</span>
          </div>
          <div className="glass-card bg-white/5 border-white/10 p-6 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
            <span className="text-4xl font-bold text-white mb-2">100%</span>
            <span className="text-white/50 text-xs uppercase tracking-widest text-center">Responsive</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
