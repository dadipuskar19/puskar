import React from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle2 } from 'lucide-react';

const Leadership: React.FC = () => {
  const points = [
    "Actively leading student initiatives and coordinating cross-departmental activities in college.",
    "Managing events, fostering student engagement.",
    "Serving as a bridge between the student body and administration.",
  ];

  const tags = ["Event Planning", "Coordination", "Advocacy", "Leadership"];

  return (
    <section id="leadership" className="section bg-bg-dark/50">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">Leadership & Activities</h2>
        
        <div className="max-w-5xl mx-auto glass overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 md:p-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/20">
                <Users size={14} /> SAC Core Member
              </div>
              <h3 className="text-2xl font-bold text-text-main mb-2">Joint Secretary</h3>
              <p className="text-primary font-bold text-lg mb-8">Student Activity Council (SAC)</p>
              
              <div className="space-y-4 mb-10">
                {points.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-primary mt-1 shrink-0" />
                    <p className="text-text-muted leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag, idx) => (
                  <span key={idx} className="px-3 py-1 text-xs font-semibold glass border-primary/20 text-text-main">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="bg-primary/5 border-l border-border relative flex items-center justify-center p-12 overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <Users size={300} className="text-primary" />
             </div>
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative z-10 glass p-8 text-center"
             >
                <div className="text-4xl font-bold text-primary mb-2">SAC</div>
                <div className="text-sm font-medium text-text-muted tracking-widest uppercase">Leadership Role</div>
                <div className="mt-8 pt-8 border-t border-border flex justify-between gap-8">
                   <div className="text-center">
                      <div className="text-2xl font-bold text-text-main">20+</div>
                      <div className="text-xs text-text-muted">Events</div>
                   </div>
                   <div className="text-center">
                      <div className="text-2xl font-bold text-text-main">500+</div>
                      <div className="text-xs text-text-muted">Students</div>
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>
      
      <style>{`
        .shrink-0 { flex-shrink: 0; }
        .border-l { border-left-width: 1px; }
      `}</style>
    </section>
  );
};

export default Leadership;
