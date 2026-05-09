import React from 'react';
import { motion } from 'framer-motion';

const profileImg = 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop';

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-[#111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 dark:text-white">About Me</h2>
          <div className="w-20 h-1.5 bg-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            className="w-full md:w-1/3 flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-purple-600 rounded-2xl transform rotate-6 opacity-20"></div>
              <div className="absolute inset-0 bg-blue-500 rounded-2xl transform -rotate-3 opacity-20"></div>
              <div className="w-full h-full rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 relative z-10 bg-white dark:bg-gray-900 flex items-center justify-center">
                <img 
                  src={profileImg} 
                  alt="Siri coding" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="w-full md:w-2/3 space-y-6 text-lg text-gray-600 dark:text-gray-300"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p>
              Hello! I'm Siri, a passionate Backend and Full Stack Developer. I enjoy designing and building complex distributed systems, whether it's establishing microservices, optimizing databases, or building event-driven architectures.
            </p>
            <p>
              My expertise lies in the Java ecosystem (Spring Boot, Spring Cloud) and modern web technologies. I have a strong background in implementing CQRS, Event Sourcing, Multi-Tenant SaaS systems, and working with distributed tracing using Zipkin.
            </p>
            <p>
              Recently, I've been expanding my technical horizons by working with Large Language Models (LLMs), building Offline Customer Support Chatbots with Ollama and Llama 3.2, and exploring fine-tuning strategies. I'm always eager to tackle challenging problems and build highly scalable software.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
