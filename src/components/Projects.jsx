import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const projects = [
  {
    id: 1,
    title: "SMIT Campus Portal",
    description: "A unified campus management platform to handle reports, complaints, and volunteer events in one seamless place.",
    longDescription: "The SMIT Campus Portal is a professional-grade web application designed for the Saylani Mass IT Training (SMIT) community. It streamlines campus communication by allowing students and staff to report lost and found items, submit and track formal complaints, and organize or participate in campus volunteer events. The system features a secure authentication flow and a clean, user-friendly interface tailored to academic management.",
    tags: ["React", "Firebase", "CSS", "Vite", "Netlify"],
    image: "/smit_logo.jpg", // Official SMIT logo provided by the user
    liveUrl: "https://smitcampusportal.netlify.app/",
    githubUrl: "https://github.com/nehiiakram"
  },
  {
    id: 2,
    title: "Retro Snake Game",
    description: "A classic arcade-style Snake game built with JavaScript and HTML5 Canvas.",
    longDescription: "Relive the nostalgia with this retro-style Snake game. This project focuses on core game logic, canvas rendering, and collision detection. It features smooth movement, score tracking, and increasing difficulty as you play. Optimized for both desktop and touch devices.",
    tags: ["JavaScript", "HTML5 Canvas", "Game Dev", "CSS3"],
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=1200&auto=format&fit=crop",
    liveUrl: "https://simple-snake-game1.netlify.app",
    githubUrl: "https://github.com/nehiiakram"
  },
  {
    id: 3,
    title: "CV Builder Web App",
    description: "An interactive digital Resume Maker with local storage and live preview templates.",
    longDescription: "A robust CV Builder that allows users to create, edit, and export professional resumes in real-time. It features a dual-pane interface with form input on the left and a live-updating preview on the right. User data is persisted using Local Storage, ensuring that progress is never lost. The design is inspired by modern typography and minimalist aesthetics.",
    tags: ["HTML", "Bootstrap 5", "JavaScript", "Local Storage"],
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=1200&auto=format&fit=crop",
    liveUrl: "https://cv-builder-dashboard.netlify.app",
    githubUrl: "https://github.com/nehiiakram"
  },
  {
    id: 4,
    title: "Pakistan Studies Quiz App",
    description: "A comprehensive quiz application focused on Pakistan Studies, featuring dynamic questions and real-time score tracking.",
    longDescription: "This Pakistan Studies Quiz App is designed to help students and enthusiasts test their knowledge of Pakistan's history, geography, and culture. Built with a focus on speed and user experience, it features a dynamic question engine, real-time score feedback, and a sleek, responsive interface. The application logic manages state efficiently to provide a seamless learning journey.",
    tags: ["HTML", "CSS", "JavaScript", "Quiz Logic", "Netlify"],
    image: "/quiz-app.png",
    liveUrl: "https://pakistanstudiesquizapp.netlify.app",
    githubUrl: "https://github.com/nehiiakram"
  },
  {
    id: 5,
    title: "Mini Post App",
    description: "A social interaction platform that allows users to create and share thoughts through mini-posts.",
    longDescription: "The Mini Post App is a sleek social networking application designed for rapid thought sharing. It features a modern, glassmorphic UI that prioritizes user content and community interaction. The app includes real-time post creation, a curated feed, and is fully optimized for a smooth experience across all screen sizes.",
    tags: ["HTML", "CSS", "JavaScript", "Social UI", "Netlify"],
    image: "/post-app.png",
    liveUrl: "https://myminipostapp.netlify.app",
    githubUrl: "https://github.com/nehiiakram"
  },
  {
    id: 6,
    title: "Global Spice - Food Website",
    description: "A premium restaurant platform offering a curated menu of global cuisines with an elegant user interface.",
    longDescription: "Global Spice is a high-end food and restaurant web application designed to provide a mouth-watering digital experience. It features high-resolution food galleries, an interactive digital menu, and a seamless reservation flow. The design uses a sophisticated color palette and smooth animations to reflect the premium quality of the global spices it represents.",
    tags: ["HTML", "CSS", "JavaScript", "UI/UX", "Netlify"],
    image: "/food-app.png",
    liveUrl: "https://globalspice.netlify.app",
    githubUrl: "https://github.com/nehiiakram"
  }
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.section 
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-24 px-4 w-full flex flex-col items-center bg-black/20"
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-16 tracking-tight text-center">
        Featured <span className="text-white/50">Projects</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl w-full">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="group relative flex flex-col"
          >
            {/* Card Main Container */}
            <div 
              className="glass-card flex flex-col h-full relative overflow-hidden transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Image Container with Overlay */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 z-10 backdrop-blur-sm">
                  <a 
                    href={project.githubUrl} 
                    onClick={(e) => e.stopPropagation()}
                    className="p-3 bg-white/10 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all"
                  >
                    <FaGithub size={22} />
                  </a>
                  <a 
                    href={project.liveUrl} 
                    onClick={(e) => e.stopPropagation()}
                    className="p-3 bg-white/10 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all"
                  >
                    <ExternalLink size={22} />
                  </a>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-white/80 transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 font-light mb-6 line-clamp-2 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase px-2 py-1 bg-white/5 border border-white/10 text-white/50 tracking-widest rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modern Detailed Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 backdrop-blur-2xl bg-black/60"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto relative border-white/10 bg-black/40"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-full glass-card hover:bg-white/10 transition-colors z-[60]"
              >
                <X size={24} className="text-white/60" />
              </button>

              <div className="flex flex-col md:flex-row h-full">
                {/* Modal Image */}
                <div className="md:w-1/2 h-64 md:h-auto sticky top-0 md:relative">
                  <img src={selectedProject.image} className="w-full h-full object-cover" alt={selectedProject.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent md:hidden" />
                </div>

                {/* Modal Details */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col">
                  <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter">
                    {selectedProject.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {selectedProject.tags.map(tag => (
                      <span key={tag} className="text-xs px-3 py-1 glass-card bg-white/5 text-white/70">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-white/80 font-light leading-relaxed mb-8 text-lg">
                    {selectedProject.longDescription}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                    <a 
                      href={selectedProject.liveUrl} 
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-bold hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all active:scale-95"
                    >
                      <ExternalLink size={18} /> Live Preview
                    </a>
                    <a 
                      href={selectedProject.githubUrl} 
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl glass-card bg-white/5 border-white/10 font-bold hover:bg-white/10 transition-all active:scale-95"
                    >
                      <FaGithub size={18} /> Source Code
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default Projects;
