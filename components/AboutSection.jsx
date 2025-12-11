import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Globe, Rocket } from 'lucide-react';

export default function AboutSection() {
  const highlights = [
    { icon: Globe, label: 'Full-Stack Web', desc: 'React, Node.js, Express' },
    { icon: Smartphone, label: 'Mobile & PWAs', desc: 'Firebase, Responsive Design' },
    { icon: Code2, label: 'Databases', desc: 'MongoDB, SQL, Firebase' },
    { icon: Rocket, label: 'AI/ML Integration', desc: 'OCR, Gemini API' }
  ];

  return (
    <section id="about" className="py-32 bg-[#0F0F14] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#3A2E5F] to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#4C9FFF] font-medium tracking-wide uppercase text-sm">About Me</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 mb-6 leading-tight">
              Turning ideas into
              <span className="text-[#4C9FFF]"> digital reality</span>
            </h2>
            <div className="space-y-4 text-[#B9B9C8] text-lg leading-relaxed">
              <p>
                I'm a detail-oriented and creative Software Engineer currently pursuing my Post-Degree 
                Diploma in Web & Mobile App Development at Langara College (Dean's Honors List). With 
                hands-on experience building full-stack applications, I specialize in creating 
                user-centered solutions that solve real-world problems.
              </p>
              <p>
                My expertise spans React, Node.js, MongoDB, and Firebase, with a strong foundation 
                in applying AI/ML concepts to practical applications. I've built projects ranging from 
                AI-powered job matching platforms to progressive web apps for smart parking solutions.
              </p>
              <p>
                Beyond coding, I'm passionate about mentoring international students, collaborating in 
                agile teams, and continuously learning new technologies. I bring strong problem-solving 
                skills, adaptability, and excellent communication to every project I work on.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-[#1C1C25] border border-[#3A2E5F]/30 hover:bg-gradient-to-br hover:from-[#3A2E5F]/30 hover:to-[#1C1C25] hover:border-[#4C9FFF]/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#3A2E5F]/50 flex items-center justify-center mb-4 group-hover:bg-[#4C9FFF]/20 transition-colors">
                  <item.icon className="w-6 h-6 text-[#4C9FFF]" />
                </div>
                <h3 className="font-semibold text-white mb-1">{item.label}</h3>
                <p className="text-sm text-[#B9B9C8]">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}