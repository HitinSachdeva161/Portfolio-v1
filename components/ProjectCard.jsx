import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Globe, Layers } from 'lucide-react';
import { Badge } from '@/src/components/ui/badge';

const categoryIcons = {
  web: Globe,
  mobile: Smartphone,
  fullstack: Layers,
  other: Layers
};

export default function ProjectCard({ project, index }) {
  const CategoryIcon = categoryIcons[project.category] || Layers;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-[#1C1C25] rounded-3xl overflow-hidden shadow-sm border border-[#3A2E5F]/30 hover:shadow-xl hover:shadow-[#4C9FFF]/10 transition-all duration-500"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={project.image_url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80'}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F14]/90 via-[#0F0F14]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Overlay buttons */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
          {project.live_url && (
            <motion.a
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#1C1C25] rounded-full text-white hover:bg-[#4C9FFF] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          )}
          {project.github_url && (
            <motion.a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#1C1C25] rounded-full text-white hover:bg-[#4C9FFF] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5" />
            </motion.a>
          )}
        </div>

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <Badge className="bg-[#1C1C25]/90 backdrop-blur-sm text-[#B9B9C8] border border-[#3A2E5F]/30 gap-1.5">
            <CategoryIcon className="w-3.5 h-3.5" />
            {project.category}
          </Badge>
        </div>

        {project.featured && (
          <div className="absolute top-4 right-4">
            <Badge className="bg-gradient-to-r from-[#3A2E5F] to-[#4C9FFF] text-white border-0">Featured</Badge>
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#4C9FFF] transition-colors">
          {project.title}
        </h3>
        <p className="text-[#B9B9C8] mb-4 line-clamp-2">{project.description}</p>
        
        {project.tech_stack && project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tech_stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-medium bg-[#3A2E5F]/30 text-[#A18CFF] rounded-full"
              >
                {tech}
              </span>
            ))}
            {project.tech_stack.length > 4 && (
              <span className="px-3 py-1 text-xs font-medium bg-[#3A2E5F]/30 text-[#A18CFF] rounded-full">
                +{project.tech_stack.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}