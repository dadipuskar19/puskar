import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Github, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">Get In Touch</h2>
            <p className="text-xl text-text-main font-medium mb-8">
              Let's discuss something extraordinary together.
            </p>
            <p className="text-text-muted mb-10 leading-relaxed max-w-lg">
              I am interested in internship opportunities and collaborations in Software Development or Cyber Security. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <a href="mailto:dadaipraveenvenkatpuskar@gmail.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-1">Email Me</p>
                  <p className="text-lg font-bold text-text-main">dadaipraveenvenkatpuskar@gmail.com</p>
                </div>
              </a>

              <a href="tel:+918639357822" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-1">Call Me</p>
                  <p className="text-lg font-bold text-text-main">+91 8639357822</p>
                </div>
              </a>
            </div>

            <div className="flex gap-4 mt-12">
               <a href="https://github.com/dadipuskar19" target="_blank" rel="noreferrer" className="w-12 h-12 glass flex items-center justify-center border-primary/10 text-text-muted hover:text-primary hover:border-primary/50 transition-all">
                  <Github size={20} />
               </a>
               <a href="https://www.linkedin.com/in/dadi-praveen-venkat-puskar-3229a3327/" target="_blank" rel="noreferrer" className="w-12 h-12 glass flex items-center justify-center border-primary/10 text-text-muted hover:text-primary hover:border-primary/50 transition-all">
                  <Linkedin size={20} />
               </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <form className="glass p-8 md:p-10 space-y-6 border-primary/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-text-muted mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Dadi Praveen"
                    className="w-full bg-bg-darker/50 border border-border px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors text-text-main"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-text-muted mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="praveen@example.com"
                    className="w-full bg-bg-darker/50 border border-border px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors text-text-main"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-text-muted mb-2">Your Message</label>
                <textarea 
                  rows={5}
                  placeholder="I'd like to talk about..."
                  className="w-full bg-bg-darker/50 border border-border px-4 py-3 rounded-lg focus:outline-none focus:border-primary transition-colors text-text-main resize-none"
                ></textarea>
              </div>

              <button type="button" className="btn-primary w-full justify-center py-4 text-base">
                Send Perspective <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
      
      <style>{`
        .resize-none { resize: none; }
        .text-base { font-size: 1rem; }
      `}</style>
    </section>
  );
};

export default Contact;
