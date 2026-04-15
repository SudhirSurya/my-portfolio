import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { Code2, Globe, Database, PenTool, Layout } from 'lucide-react';

const SkillCategory = ({ title, skills, icon: Icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="glass p-8 rounded-3xl"
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-2xl h-fit">
        <Icon className="text-primary-600 dark:text-primary-400" size={24} />
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <span 
          key={index}
          className="px-4 py-2 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl text-sm font-medium hover:bg-primary-500 hover:text-white transition-all cursor-default"
        >
          {skill}
        </span>
      ))}
    </div>
  </motion.div>
);

const Skills = () => {
  const { skills } = portfolioData;

  const categories = [
    { title: "Languages", skills: skills.languages, icon: Code2 },
    { title: "Web Technologies", skills: skills.web, icon: Globe },
    { title: "Databases", skills: skills.databases, icon: Database },
    { title: "Tools", skills: skills.tools, icon: PenTool },
    { title: "Core Concepts", skills: skills.concepts, icon: Layout },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold mb-4"
          >
            Technical Stack
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-20 h-1.5 bg-primary-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, index) => (
            <SkillCategory 
              key={cat.title} 
              title={cat.title} 
              skills={cat.skills} 
              icon={cat.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
