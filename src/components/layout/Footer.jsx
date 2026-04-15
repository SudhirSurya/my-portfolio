import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-gradient mb-2">{portfolioData.name}</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-sm">
              Computer Science Engineering student & Full Stack Developer.
            </p>
          </div>

          <div className="flex gap-6">
            <a href={portfolioData.github} className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl hover:bg-primary-500 hover:text-white transition-all shadow-sm">
              <Github size={20} />
            </a>
            <a href={portfolioData.linkedin} className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl hover:bg-primary-500 hover:text-white transition-all shadow-sm">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${portfolioData.email}`} className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl hover:bg-primary-500 hover:text-white transition-all shadow-sm">
              <Mail size={20} />
            </a>
          </div>

          <button 
            onClick={scrollToTop}
            className="p-4 bg-primary-600 text-white rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-500/20"
          >
            <ArrowUp size={20} />
          </button>
        </div>

        <div className="pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
