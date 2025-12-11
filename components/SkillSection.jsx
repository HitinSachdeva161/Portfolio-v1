import React from 'react';
import { motion } from 'framer-motion';

export default function SkillsSection() {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'JavaScript', level: 90 },
        { name: 'HTML & CSS', level: 95 },
        { name: 'Python', level: 80 },
        { name: 'SQL', level: 85 },
        { name: 'Java', level: 75 }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 85 },
        { name: 'jQuery', level: 75 },
        { name: 'Chart.js', level: 80 }
      ]
    },
    {
      title: 'Databases & Backend',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'Firebase', level: 90 },
        { name: 'REST APIs', level: 90 },
        { name: 'GraphQL', level: 70 },
        { name: 'NoSQL', level: 85 }
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'Postman', level: 85 },
        { name: 'Trello', level: 80 },
        { name: 'OCR APIs', level: 75 },
        { name: 'Data Structures', level: 85 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-32 bg-[#1C1C25] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3A2E5F]/30 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4C9FFF] font-medium tracking-wide uppercase text-sm">Skills</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4">
            My Technical Arsenal
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="p-6 rounded-2xl bg-[#0F0F14] backdrop-blur-sm border border-[#3A2E5F]/30"
            >
              <h3 className="text-xl font-semibold text-white mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                  >
                    <div className="flex justify-between mb-2">
                      <span className="text-[#B9B9C8] font-medium">{skill.name}</span>
                      <span className="text-[#B9B9C8]/60 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-[#3A2E5F]/30 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#3A2E5F] to-[#4C9FFF] rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}