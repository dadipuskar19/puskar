import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const Certifications: React.FC = () => {
  const certifications = [
    {
      title: "AWS EduSkills",
      issuer: "Amazon Web Services",
      date: "2024",
      icon: <Award className="text-primary" />
    },
    {
      title: "AI-ML EduSkills",
      issuer: "EduSkills Foundations",
      date: "2024",
      icon: <Award className="text-primary" />
    },
    {
      title: "Cisco C Essential",
      issuer: "Cisco Networking Academy",
      date: "2024",
      icon: <Award className="text-primary" />
    },
    {
      title: "Cisco Python Essential",
      issuer: "Cisco Networking Academy",
      date: "2024",
      icon: <Award className="text-primary" />
    }
  ];

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">Certifications</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-6 group hover:border-primary/50 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20 group-hover:scale-110 transition-transform">
                {cert.icon}
              </div>
              <h3 className="text-lg font-bold text-text-main mb-2">{cert.title}</h3>
              <p className="text-sm text-primary font-medium mb-4">{cert.issuer}</p>
              <div className="flex justify-between items-center text-xs text-text-muted">
                <span>{cert.date}</span>
                <span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Verify <ExternalLink size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
