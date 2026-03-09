import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, BookOpen } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">Education</h2>
        
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative glass p-8 border-l-4 border-l-primary"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-text-main mb-2 flex items-center gap-2">
                  <GraduationCap className="text-primary" /> VIGNAN'S INSTITUTE OF INFORMATION TECHNOLOGY
                </h3>
                <p className="text-lg font-medium text-primary flex items-center gap-2">
                  Bachelor of Technology in Information Technology
                </p>
              </div>
              <div className="flex flex-col gap-2 text-sm text-text-muted">
                <span className="flex items-center gap-2 px-3 py-1 glass rounded-full w-fit">
                  <Calendar size={14} className="text-primary" /> 2024 - 2028
                </span>
                <span className="flex items-center gap-2 px-3 py-1 glass rounded-full w-fit">
                  <MapPin size={14} className="text-primary" /> Visakhapatnam, AP
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-text-muted">
              <div>
                <h4 className="flex items-center gap-2 text-text-main font-semibold mb-4">
                  <BookOpen size={18} className="text-primary" /> Current Status
                </h4>
                <div className="glass p-6 border-primary/10">
                   <p className="text-3xl font-bold text-gradient mb-1">B.Tech</p>
                   <p className="text-sm font-medium tracking-wide text-text-muted uppercase">Information Technology</p>
                   <p className="mt-4 text-sm leading-relaxed">
                      Pursuing undergraduate studies with a focus on core computer science foundations, software engineering, and emerging technologies.
                   </p>
                </div>
              </div>
              <div className="flex flex-col justify-end">
                 <div className="space-y-4">
                    <p className="flex items-center gap-3">
                       <span className="w-2 h-2 rounded-full bg-primary" />
                       Actively learning Full-Stack technologies
                    </p>
                    <p className="flex items-center gap-3">
                       <span className="w-2 h-2 rounded-full bg-primary" />
                       Exploring Cyber Security & Ethical Hacking
                    </p>
                    <p className="flex items-center gap-3">
                       <span className="w-2 h-2 rounded-full bg-primary" />
                       Mastering Data Analysis techniques
                    </p>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <style>{`
        .mb-12 { margin-bottom: 3rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .max-w-4xl { max-width: 56rem; }
        .border-l-4 { border-left-width: 4px; }
        .border-l-primary { border-left-color: var(--primary); }
        .text-center { text-align: center; }
        .gap-2 { gap: 0.5rem; }
        .gap-3 { gap: 0.75rem; }
        .gap-4 { gap: 1rem; }
        .gap-6 { gap: 1.5rem; }
        .w-fit { width: fit-content; }
        .tracking-wide { letter-spacing: 0.025em; }
        .mt-4 { margin-top: 1rem; }
        .space-y-4 > * + * { margin-top: 1rem; }
        .w-2 { width: 0.5rem; }
        .h-2 { height: 0.5rem; }
      `}</style>
    </section>
  );
};

export default Education;
