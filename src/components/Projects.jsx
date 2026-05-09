import React from 'react';
import { motion } from 'framer-motion';
import { Code, ExternalLink } from 'lucide-react';

// Using high-quality placeholder images so the site looks beautiful immediately.
// If you want your exact images, save them in the 'public' folder and change these links to '/ecommerce.jpg', etc.
const ecommerceImg = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop';
const bankImg = 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop';
const chatbotImg = 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop';

const projects = [
  {
    title: 'Event-Driven CQRS E-Commerce',
    description: 'A scalable e-commerce backend built with Event-Driven Architecture and CQRS pattern. Ensures high availability and fault tolerance while decoupling read and write operations.',
    tech: ['Java', 'Spring Boot', 'Kafka', 'CQRS', 'PostgreSQL'],
    github: 'https://github.com/sirinethikonda/Event-Driven-CQRS-E-commerce-',
    live: '#',
    color: 'from-purple-500 to-pink-500',
    image: ecommerceImg
  },
  {
    title: 'Bank Account Management System',
    description: 'A comprehensive banking system leveraging Event Sourcing and CQRS. Designed for high transaction throughput and strict data consistency.',
    tech: ['Java', 'Spring Boot', 'Event Sourcing', 'CQRS', 'Microservices'],
    github: 'https://github.com/sirinethikonda/Bank-Account-Management-System-with-Event-Sourcing-and-CQRS',
    live: '#',
    color: 'from-blue-500 to-cyan-400',
    image: bankImg
  },
  {
    title: 'Offline AI Customer Support Chatbot',
    description: 'An intelligent, offline-capable customer support chatbot powered by Ollama and Llama 3.2. Ensures data privacy while providing context-aware responses.',
    tech: ['Python', 'Ollama', 'Llama 3.2', 'LLMs', 'LangChain'],
    github: 'https://github.com/sirinethikonda/Offline-Customer-Support-Chatbotwith-Ollama-and-Llama-3.2',
    live: '#',
    color: 'from-emerald-500 to-teal-400',
    image: chatbotImg
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-[#111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 dark:text-white">Featured Projects</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <motion.div 
              key={project.title}
              className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 items-center`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
            >
              <div className="w-full lg:w-3/5 group">
                <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-video bg-gray-200 dark:bg-gray-800 border border-gray-200 dark:border-gray-800">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500 z-10`}></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 relative z-0"
                  />
                </div>
              </div>
              
              <div className="w-full lg:w-2/5 space-y-6">
                <h3 className="text-2xl md:text-3xl font-bold dark:text-white font-heading">{project.title}</h3>
                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 relative z-10 lg:-ml-12 lg:mr-0 group-odd:lg:-mr-12 group-odd:lg:ml-0">
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <ul className="flex flex-wrap gap-3 mt-6">
                  {project.tech.map((tech) => (
                    <li key={tech} className="text-sm font-mono text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-3 py-1 rounded-md">
                      {tech}
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center gap-6 pt-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors flex items-center gap-2 font-medium">
                    <Code size={20} />
                    <span>Code</span>
                  </a>
                  {project.live !== '#' && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors flex items-center gap-2 font-medium">
                      <ExternalLink size={20} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
