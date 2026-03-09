import React from 'react';
import { motion } from 'framer-motion';
import { Code2, ShieldAlert, BarChart3, Database } from 'lucide-react';

const Skills: React.FC = () => {
  const skillsData = [
    {
      category: "Languages",
      icon: <Code2 className="text-primary" />,
      skills: ["Java", "C", "C++", "Python", "JavaScript", "SQL"]
    },
    {
      category: "Web Development",
      icon: <Database className="text-primary" />,
      skills: ["React.js", "Node.js", "Express", "HTML5", "CSS3"]
    },
    {
      category: "Cyber Security",
      icon: <ShieldAlert className="text-primary" />,
      skills: ["Ethical Hacking", "Network Security", "Security Audit"]
    },
    {
      category: "Data Science",
      icon: <BarChart3 className="text-primary" />,
      skills: ["Data Analysis", "AI/ML basics", "Tableau", "Excel"]
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="section bg-bg-dark/50">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gradient">Technical Skills</h2>
        
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillsData.map((category, idx) => (
            <motion.div key={idx} variants={item} className="glass p-6 hover:border-primary/50 transition-colors flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-text-main mb-6">{category.category}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {category.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="px-3 py-1 text-xs font-semibold rounded-full bg-bg-dark/80 text-text-muted border border-border">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      <style>{`
        .lg\\:grid-cols-4 {
          @media (min-width: 1024px) {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }
        .w-16 { width: 4rem; }
        .h-16 { height: 4rem; }
        .text-xs { font-size: 0.75rem; }
        .bg-bg-dark\\/80 { background-color: rgba(15, 23, 42, 0.8); }
      `}</style>
    </section>
  );
};

export default Skills;
