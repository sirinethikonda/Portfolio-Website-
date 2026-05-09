import React from 'react';
import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-[#0a0a0a] pt-20">
      {/* Decorative background elements with Parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Parallax speed={-10} className="absolute top-[20%] left-[10%] w-64 h-64 bg-purple-300 dark:bg-purple-900 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-30 dark:opacity-20 animate-blob" />
        <Parallax speed={-5} className="absolute top-[30%] right-[10%] w-72 h-72 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-30 dark:opacity-20 animate-blob animation-delay-2000" />
        <Parallax speed={-15} className="absolute -bottom-8 left-[40%] w-80 h-80 bg-pink-300 dark:bg-pink-900 rounded-full mix-blend-multiply dark:mix-blend-lighten filter blur-3xl opacity-30 dark:opacity-20 animate-blob animation-delay-4000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
          
          <motion.div 
            className="flex-1 space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="inline-block px-4 py-1.5 rounded-full border border-purple-200 dark:border-purple-900 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 font-medium text-sm tracking-wide"
              >
                Available for new opportunities
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight text-gray-900 dark:text-white leading-[1.1]">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">Siri</span>
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-400">
                Backend & Full Stack Developer
              </h2>
              
              <p className="max-w-2xl text-lg text-gray-600 dark:text-gray-400 leading-relaxed text-balance mx-auto md:mx-0">
                I build scalable distributed systems, microservices, and AI-driven applications. 
                Passionate about event-driven architectures, Spring Boot, and creating robust digital experiences.
              </p>
            </div>

            <motion.div 
              className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <Link 
                to="projects" 
                smooth={true} 
                duration={500} 
                offset={-70}
                className="group cursor-pointer flex items-center gap-2 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-all hover:scale-105 active:scale-95"
              >
                View My Work
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <a 
                href="#contact"
                className="flex items-center gap-2 px-8 py-4 bg-white dark:bg-[#111] text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-gray-900 transition-all hover:scale-105 active:scale-95 shadow-sm"
              >
                <Download size={18} />
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex-1 flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-72 h-72 md:w-[400px] md:h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500 to-blue-500 rounded-full blur-3xl opacity-20"></div>
              <div className="w-full h-full rounded-[2rem] overflow-hidden border border-gray-200 dark:border-gray-800 shadow-2xl relative z-10 bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=800&auto=format&fit=crop" 
                  alt="Developer setup" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-white dark:bg-gray-800 p-3 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-20 flex items-center gap-2"
              >
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium dark:text-white">Available</span>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -right-8 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 z-20"
              >
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-500">5+</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">Years Exp.</div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
