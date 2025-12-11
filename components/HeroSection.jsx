import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { Button } from '@/src/components/ui/button';

export default function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[#0F0F14]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#3A2E5F]/40 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#4C9FFF]/20 via-transparent to-transparent" />
      </div>
      
      {/* Floating orbs */}
      <motion.div
        className="absolute top-10 right-4 md:top-20 md:right-20 w-48 h-48 md:w-72 md:h-72 bg-[#A18CFF]/30 rounded-full blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 left-4 md:bottom-20 md:left-20 w-64 h-64 md:w-96 md:h-96 bg-[#4C9FFF]/20 rounded-full blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1C25] backdrop-blur-sm border border-[#A18CFF]/20 mb-8"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4 text-[#4C9FFF]" />
            <span className="text-sm text-[#B9B9C8]">Available for opportunities</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight px-2">
            <span className="block">Hi, I'm</span>
            <span className="block bg-gradient-to-r from-[#A18CFF] via-[#4C9FFF] to-[#4C9FFF] bg-clip-text text-transparent">
              Hitin Sachdeva
            </span>
          </h1>

          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-[#B9B9C8] max-w-2xl mx-auto mb-10 leading-relaxed px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Detail-oriented <span className="text-white">Software Engineer</span> building responsive, 
            full-stack web applications with React, Node.js, MongoDB, and Firebase.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button 
              onClick={scrollToProjects}
              className="px-8 py-6 text-lg bg-gradient-to-r from-[#3A2E5F] to-[#4C9FFF] hover:from-[#4C9FFF] hover:to-[#A18CFF] text-white rounded-full shadow-lg shadow-[#4C9FFF]/25 transition-all duration-300 hover:shadow-[#4C9FFF]/40 hover:scale-105"
            >
              View My Work
            </Button>
            <Button 
              onClick={scrollToContact}
              className="px-8 py-6 text-lg bg-[#1C1C25] border border-[#4C9FFF]/50 text-white hover:bg-[#3A2E5F] hover:border-[#4C9FFF] rounded-full backdrop-blur-sm transition-all duration-300"
            >
              Get In Touch
            </Button>
          </motion.div>

          <motion.div 
            className="flex items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            {[
              { icon: Github, href: 'https://github.com/HitinSachdeva161', label: 'GitHub' },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/hitinsachdeva/', label: 'LinkedIn' },
              { icon: Mail, href: '#contact', label: 'Email' }
            ].map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="p-3 rounded-full bg-[#1C1C25] border border-[#A18CFF]/20 text-[#B9B9C8] hover:text-white hover:bg-[#3A2E5F] hover:border-[#4C9FFF]/50 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6 text-[#B9B9C8]" />
        </motion.div>
      </div>
    </section>
  );
}