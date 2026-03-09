import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, BarChart3, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="section relative min-h-screen flex items-center pt-20">
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-primary opacity-10 blur-[100px] rounded-full" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-blue-600 opacity-10 blur-[120px] rounded-full" />
      </div>

      <div className="container">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
              Available for New Projects
            </span>
            <h2 className="text-xl md:text-2xl font-medium text-text-muted mb-4">
              Hi, I'm
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient">Dadi Praveen</span><br />
              <span className="text-text-main">Venkat Puskar</span>
            </h1>
            <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed">
              A passionate <span className="text-text-main font-medium">Full-Stack Developer & Ethical Hacker</span> dedicated to building secure, scalable, and data-driven digital experiences.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <span className="flex items-center gap-2 px-4 py-2 glass text-sm font-medium">
                <Terminal size={18} className="text-primary" /> Web Dev
              </span>
              <span className="flex items-center gap-2 px-4 py-2 glass text-sm font-medium">
                <Shield size={18} className="text-primary" /> Cyber Security
              </span>
              <span className="flex items-center gap-2 px-4 py-2 glass text-sm font-medium">
                <BarChart3 size={18} className="text-primary" /> Data Analyst
              </span>
            </div>

            <div className="flex flex-wrap gap-6">
              <a href="#contact" className="btn-primary">
                Get in Touch <ChevronRight size={20} />
              </a>
              <a href="#about" className="flex items-center gap-2 text-text-main font-semibold hover:text-primary transition-colors">
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      <style>{`
        .min-h-screen { min-height: 100vh; }
        .pt-20 { padding-top: 5rem; }
        .relative { position: relative; }
        .absolute { position: absolute; }
        .top-0 { top: 0; }
        .left-0 { left: 0; }
        .text-xl { font-size: 1.25rem; }
        .text-5xl { font-size: 3rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-10 { margin-bottom: 2.5rem; }
        .max-w-3xl { max-width: 48rem; }
        .leading-relaxed { line-height: 1.625; }
        .font-semibold { font-weight: 600; }
        .bg-primary\\/10 { background-color: rgba(14, 165, 233, 0.1); }
        .border-primary\\/20 { border-color: rgba(14, 165, 233, 0.2); }
        .text-primary { color: var(--primary); }
        .text-text-muted { color: var(--text-muted); }
        .bg-blue-600 { background-color: #2563eb; }
        .opacity-10 { opacity: 0.1; }
        .blur-\\[100px\\] { filter: blur(100px); }
        .blur-\\[120px\\] { filter: blur(120px); }
        .-z-10 { z-index: -10; }
        .rounded-full { border-radius: 9999px; }
        .w-72 { width: 18rem; }
        .h-72 { height: 18rem; }
        .w-96 { width: 24rem; }
        .h-96 { height: 24rem; }
        .top-\\[20\\%\\] { top: 20%; }
        .left-\\[10\\%\\] { left: 10%; }
        .bottom-\\[20\\%\\] { bottom: 20%; }
        .right-\\[10\\%\\] { right: 10%; }
        
        @media (min-width: 768px) {
          .md\\:text-2xl { font-size: 1.5rem; }
          .md\\:text-7xl { font-size: 4.5rem; }
          .md\\:text-xl { font-size: 1.25rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
