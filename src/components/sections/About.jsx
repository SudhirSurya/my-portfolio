import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-slate-100/50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold mb-4"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-20 h-1.5 bg-primary-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative group">
              <div className="w-full aspect-square rounded-3xl bg-primary-600/10 border-2 border-primary-500/20 flex items-center justify-center overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img 
                  src={portfolioData.profileImage} 
                  alt="Sudhir Kumar" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Decorative Card */}
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                    4
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Years of</p>
                    <p className="font-bold">Learning journey</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6">Full Stack Developer & CS Engineer</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              {portfolioData.summary}
            </p>

            <div className="space-y-6">
              {portfolioData.education.map((edu, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-colors">
                  <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-xl h-fit">
                    <GraduationCap className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{edu.degree}</h4>
                    <p className="text-slate-600 dark:text-slate-400 mb-1">{edu.institution}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><MapPin size={14} /> {edu.location}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {edu.period}</span>
                    </div>
                    {edu.details && (
                      <p className="mt-2 text-primary-600 dark:text-primary-400 font-medium">{edu.details}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
