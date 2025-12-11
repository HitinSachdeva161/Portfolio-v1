import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award } from 'lucide-react';

export default function ExperienceSection() {
  const timeline = [
    {
      year: '2024 - Present',
      title: 'Student Mentor',
      subtitle: 'Langara College',
      description: 'Mentored new international students, facilitating cultural and academic onboarding. Led weekly peer support sessions, increasing engagement by over 30%.',
      icon: Briefcase,
      type: 'work'
    },
    {
      year: '2024 - Present',
      title: 'Customer Service',
      subtitle: 'Triple O\'s',
      description: 'Delivered timely, high-quality service in a fast-paced food service environment. Resolved customer concerns quickly, improving satisfaction scores by 15%.',
      icon: Briefcase,
      type: 'work'
    },
    {
      year: '2024 - 2025',
      title: 'P.D.D. Web & Mobile App Development',
      subtitle: 'Langara College - Dean\'s Honors List',
      description: 'Post-Degree Diploma specializing in full-stack web and mobile application development.',
      icon: GraduationCap,
      type: 'education'
    },
    {
      year: '2020 - 2023',
      title: 'Bachelor of Computer Applications',
      subtitle: 'Panjab University - 2nd Highest Rank',
      description: 'Completed undergraduate degree with strong foundation in computer science and software development.',
      icon: GraduationCap,
      type: 'education'
    }
  ];

  const typeColors = {
    education: 'bg-[#4C9FFF]',
    work: 'bg-[#3A2E5F]',
    achievement: 'bg-[#A18CFF]'
  };

  return (
    <section id="experience" className="py-32 bg-[#1C1C25] relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4C9FFF] font-medium tracking-wide uppercase text-sm">Journey</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4">
            Experience & Education
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-[#3A2E5F]/50 -translate-x-1/2" />

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex items-start gap-8 mb-12 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} pl-12 sm:pl-16 md:pl-0`}>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${typeColors[item.type]} text-white`}>
                  {item.year}
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-[#4C9FFF] font-medium mb-2">{item.subtitle}</p>
                <p className="text-[#B9B9C8]">{item.description}</p>
              </div>

              {/* Icon */}
              <div className="absolute left-8 md:relative md:left-auto flex-shrink-0 z-10">
                <div className={`w-12 h-12 rounded-full ${typeColors[item.type]} flex items-center justify-center shadow-lg -translate-x-1/2 md:translate-x-0`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}