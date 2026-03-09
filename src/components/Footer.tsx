import React from 'react';
import { Github, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-border mt-20">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div>
            <a href="#" className="text-3xl font-bold text-gradient mb-4 block">DPVP</a>
            <p className="text-text-muted text-sm max-w-xs">
              Building secure, scalable, and data-driven digital experiences for the future.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-4">
             <div className="flex gap-6">
                <a href="#about" className="text-sm font-medium text-text-muted hover:text-primary">About</a>
                <a href="#skills" className="text-sm font-medium text-text-muted hover:text-primary">Skills</a>
                <a href="#certifications" className="text-sm font-medium text-text-muted hover:text-primary">Certificates</a>
                <a href="#leadership" className="text-sm font-medium text-text-muted hover:text-primary">Leadership</a>
                <a href="#contact" className="text-sm font-medium text-text-muted hover:text-primary">Contact</a>
             </div>
             <div className="flex gap-4">
                <a href="https://github.com/dadipuskar19" target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary font-medium text-sm flex items-center gap-1">
                   GitHub <Github size={14} />
                </a>
                <a href="https://www.linkedin.com/in/dadi-praveen-venkat-puskar-3229a3327/" target="_blank" rel="noreferrer" className="text-text-muted hover:text-primary font-medium text-sm flex items-center gap-1">
                   LinkedIn <Linkedin size={14} />
                </a>
             </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted font-medium uppercase tracking-widest text-center">
          <p>DESIGNED & BUILT BY DADI PRAVEEN VENKAT PUSKAR • © 2026</p>
          <div className="flex items-center gap-1">
             <span className="flex items-center gap-1">MADE WITH <Heart size={12} className="text-red-500" /> FOR THE FUTURE</span>
          </div>
        </div>
      </div>
      
      <style>{`
        .text-red-500 { color: #ef4444; }
      `}</style>
    </footer>
  );
};

export default Footer;
