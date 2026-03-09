import React from 'react';
import { motion } from 'framer-motion';
import { User, Target, Zap, Globe, Shield } from 'lucide-react';

const About: React.FC = () => {
  const interests = [
    { icon: <Globe size={20} />, title: "Web Development (Full-Stack)" },
    { icon: <Zap size={20} />, title: "Cyber Security (Ethical Hacking)" },
    { icon: <Target size={20} />, title: "Data Analysis" },
    { icon: <User size={20} />, title: "AI/ML Technologies" },
  ];

  return (
    <section id="about" className="section bg-bg-dark/50">
      <div className="container">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
              <span className="text-gradient">About Me</span>
            </h2>
            <p className="text-xl font-semibold mb-6 text-text-main italic">
              "Building the future with code and securing the digital landscape."
            </p>
            <p className="text-text-muted mb-4 leading-relaxed">
              I am a dedicated student at <span className="text-text-main font-medium">VIGNAN'S INSTITUTE OF INFORMATION TECHNOLOGY</span>, majoring in Information Technology.
            </p>
            <p className="text-text-muted mb-8 leading-relaxed">
              I have a deep passion for Data Analysis, Web Development, and Cyber Security. I am constantly exploring new technologies to build efficient and secure applications.
            </p>
            
            <h3 className="text-xl font-bold mb-6 text-text-main">Core Interests</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interests.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 glass hover:border-primary/50 transition-colors">
                  <div className="text-primary">{item.icon}</div>
                  <span className="text-sm font-medium">{item.title}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
              <div className="relative w-full h-full glass rounded-2xl flex items-center justify-center p-8 border-primary/20 bg-primary/5 overflow-hidden">
                 <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-2">B.Tech</div>
                    <div className="text-sm font-semibold tracking-widest text-text-muted uppercase">IT Student</div>
                 </div>
                 {/* Decorative elements */}
                 <div className="absolute -top-4 -right-4 w-12 h-12 glass rounded-lg border-primary/30 flex items-center justify-center text-primary">
                    <Globe size={20} />
                 </div>
                 <div className="absolute -bottom-4 -left-4 w-12 h-12 glass rounded-lg border-primary/30 flex items-center justify-center text-primary">
                    <Shield size={20} />
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <style>{`
        .bg-bg-dark\\/50 { background-color: rgba(15, 23, 42, 0.5); }
        .flex-row { flex-direction: row; }
        .gap-12 { gap: 3rem; }
        .flex-1 { flex: 1; }
        .text-3xl { font-size: 1.875rem; }
        .text-4xl { font-size: 2.25rem; }
        .italic { font-style: italic; }
        .grid { display: grid; }
        .grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
        .sm\\:grid-cols-2 { 
          @media (min-width: 640px) {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        .gap-4 { gap: 1rem; }
        .tracking-widest { letter-spacing: 0.1em; }
        .uppercase { text-transform: uppercase; }
        .text-6xl { font-size: 3.75rem; }
        .p-8 { padding: 2rem; }
        .rounded-2xl { border-radius: 1rem; }
        .relative { position: relative; }
        .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
        .blur-3xl { filter: blur(64px); }
        .overflow-hidden { overflow: hidden; }
        .-top-4 { top: -1rem; }
        .-right-4 { right: -1rem; }
        .-bottom-4 { bottom: -1rem; }
        .-left-4 { left: -1rem; }
        .border-primary\\/30 { border-color: rgba(14, 165, 233, 0.3); }
        .bg-primary\\/5 { background-color: rgba(14, 165, 233, 0.05); }
      `}</style>
    </section>
  );
};

export default About;
