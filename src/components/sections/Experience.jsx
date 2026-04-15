import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { Briefcase, Award } from 'lucide-react';

const ExperienceCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="relative pl-8 pb-12 last:pb-0 border-l-2 border-slate-200 dark:border-slate-800 ml-4"
  >
    <div className="absolute -left-[11px] top-0 w-5 h-5 rounded-full bg-primary-600 border-4 border-slate-50 dark:border-slate-950 shadow-md" />
    
    <div className="glass p-6 rounded-3xl hover:border-primary-500/50 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-xl font-bold">{item.role || item.organization}</h3>
          <p className="text-primary-600 dark:text-primary-400 font-medium">{item.organization}</p>
        </div>
        <span className="px-4 py-1.5 bg-slate-200/50 dark:bg-slate-800/50 rounded-full text-sm font-semibold text-slate-600 dark:text-slate-400">
          {item.period}
        </span>
      </div>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        {item.description}
      </p>
    </div>
  </motion.div>
);

const Experience = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold mb-4"
          >
            Leadership & Achievements
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-20 h-1.5 bg-primary-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Experience/Leadership Side */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <Briefcase className="text-primary-600" />
              <h3 className="text-2xl font-bold">Experience</h3>
            </div>
            <div className="space-y-2">
              {portfolioData.experience.map((exp, index) => (
                <ExperienceCard key={index} item={exp} index={index} />
              ))}
            </div>
          </div>

          {/* Achievements Side */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <Award className="text-primary-600" />
              <h3 className="text-2xl font-bold">Achievements</h3>
            </div>
            <div className="space-y-6">
              {portfolioData.achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-4 p-6 glass rounded-2xl"
                >
                  <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 shrink-0" />
                  <p className="text-slate-700 dark:text-slate-300 font-medium">{achievement}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
