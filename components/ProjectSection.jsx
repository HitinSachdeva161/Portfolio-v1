import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard.jsx';
import { Loader2, FolderOpen } from 'lucide-react';

// Import project thumbnails
import pipThumbnail from '@/src/thumbnails/pip.png';
import fitfoundThumbnail from '@/src/thumbnails/fitfound.png';
import parksmartThumbnail from '@/src/thumbnails/Gemini_Generated_Image_gxcxw9gxcxw9gxcx.png';

const mockProjects = [
  {
    id: '1',
    title: 'PIP',
    description: 'Mobile app for building confidence with people experiencing social anxiety.',
    long_description: 'A mobile application designed to help individuals overcome social anxiety through interactive exercises, progress tracking, and personalized support features.',
    image_url: pipThumbnail,
    tech_stack: ['React Native', 'Firebase', 'Mobile', 'iOS', 'Android'],
    category: 'mobile',
    live_url: 'https://pip-wmdd.vercel.app/',
    github_url: 'https://github.com/vipuljuneja/Capstone',
    featured: true,
    created_date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString() // Most recent
  },
  {
    id: '2',
    title: 'FitFound',
    description: 'A full-stack application that matches job seekers with opportunities using AI.',
    long_description: 'Built with React, Node.js, and MongoDB. Features include user authentication, job matching algorithm, and real-time notifications.',
    image_url: fitfoundThumbnail,
    tech_stack: ['React', 'Node.js', 'MongoDB', 'Express', 'Firebase'],
    category: 'fullstack',
    live_url: 'https://fit-found.vercel.app',
    github_url: 'https://github.com/vipuljuneja/FitFound',
    featured: true,
    created_date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString() // Second most recent
  },
  {
    id: '3',
    title: 'Parksmart',
    description: 'Progressive Web App for smart parking solutions with real-time availability.',
    long_description: 'A mobile-first PWA built with React and Firebase. Features offline support, push notifications, and real-time parking availability updates.',
    image_url: parksmartThumbnail,
    tech_stack: ['React', 'Firebase', 'PWA', 'Service Workers'],
    category: 'mobile',
    live_url: 'https://example.com',
    github_url: 'https://github.com/HitinSachdeva161',
    featured: true,
    created_date: new Date().toISOString() // Oldest
  }
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API loading
    const loadProjects = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setProjects([...mockProjects].sort((a, b) => 
        new Date(b.created_date) - new Date(a.created_date)
      ));
      setIsLoading(false);
    };
    loadProjects();
  }, []);

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'Web', value: 'web' },
    { label: 'Mobile', value: 'mobile' },
    { label: 'Full Stack', value: 'fullstack' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 bg-[#0F0F14] relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-[#4C9FFF] font-medium tracking-wide uppercase text-sm">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Featured Projects
          </h2>
          <p className="text-[#B9B9C8] max-w-2xl mx-auto text-lg">
            A collection of projects I've worked on during my studies and personal time.
            Each one taught me something new.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center gap-2 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === f.value
                  ? 'bg-gradient-to-r from-[#3A2E5F] to-[#4C9FFF] text-white shadow-lg shadow-[#4C9FFF]/25'
                  : 'bg-[#1C1C25] text-[#B9B9C8] hover:bg-[#3A2E5F]/30 border border-[#3A2E5F]/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#4C9FFF]" />
          </div>
        ) : filteredProjects.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <FolderOpen className="w-16 h-16 text-[#3A2E5F] mx-auto mb-4" />
            <p className="text-[#B9B9C8] text-lg">No projects found in this category.</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}