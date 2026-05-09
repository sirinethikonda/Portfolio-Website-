import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'JavaScript (ES6+)', level: 90 },
  { name: 'React & Redux', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Java & Spring Boot', level: 95 },
  { name: 'Node.js', level: 75 },
  { name: 'Docker & Kubernetes', level: 80 },
  { name: 'Microservices & Zipkin', level: 85 },
  { name: 'Tailwind CSS', level: 90 },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white dark:bg-[#0a0a0a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 dark:text-white">My Skills</h2>
          <div className="w-20 h-1.5 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="space-y-3"
            >
              <div className="flex justify-between items-center text-sm font-medium dark:text-gray-200">
                <span>{skill.name}</span>
                <span className="text-gray-500 dark:text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2.5 overflow-hidden">
                <motion.div 
                  className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 + (index * 0.1), ease: "easeOut" }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-20 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {['Git', 'GitHub Actions', 'Jenkins', 'MongoDB', 'PostgreSQL', 'Redis', 'AWS', 'Figma', 'GraphQL'].map((tech) => (
            <span key={tech} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium border border-gray-200 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-600 transition-colors cursor-default">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
