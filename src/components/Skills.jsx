import { motion } from 'framer-motion';

const skillsList = [
  "HTML5", "CSS3", "Bootstrap 5", "JavaScript", 
  "Responsive Design", "Media Queries", "Supabase", "Git & GitHub", 
  "UI/UX Fundamentals"
];

const Skills = () => {
  return (
    <motion.section 
      id="skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-24 px-4 w-full flex flex-col items-center overflow-hidden"
    >
      <motion.h2 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-3xl md:text-5xl font-bold mb-16 tracking-tight"
      >
        Core <span className="text-white/50">Skills</span>
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-6 max-w-5xl">
        {skillsList.map((skill, index) => {
          // Calculate random floating values to create a "cloud" feel
          const floatDelay = index * 0.2;
          const yOffset = (index % 2 === 0 ? 10 : -10);

          return (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                ease: "easeOut"
              }}
              className="relative group cursor-pointer"
            >
              {/* Floating Animation Wrapper */}
              <motion.div
                animate={{ y: [0, yOffset, 0] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4, 
                  delay: floatDelay,
                  ease: "easeInOut" 
                }}
              >
                {/* Hover Lift Card */}
                <motion.div
                  whileHover={{ y: -15, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-card px-8 py-5 flex items-center justify-center min-w-[160px] relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-300" />
                  <span className="font-semibold text-lg tracking-wide text-white/90 whitespace-nowrap">
                    {skill}
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Skills;
