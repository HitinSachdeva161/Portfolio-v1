import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/src/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Layout({ children, currentPageName }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  if (currentPageName !== 'Home') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0F0F14]/90 backdrop-blur-lg border-b border-[#3A2E5F]/30 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-2xl font-bold bg-gradient-to-r from-[#A18CFF] to-[#4C9FFF] bg-clip-text text-transparent"
            >
              HS
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-[#B9B9C8] hover:text-white transition-colors text-sm font-medium"
                >
                  {link.label}
                </button>
              ))}
              <a
                href="https://drive.google.com/file/d/1ZRj4Ojx_8gGFZF-Ccx8ABzWWGSW5XKvK/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#3A2E5F] to-[#4C9FFF] hover:from-[#4C9FFF] hover:to-[#A18CFF] text-white text-sm font-medium transition-colors"
              >
                Resume
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0F0F14]/95 backdrop-blur-lg border-t border-[#3A2E5F]/30"
            >
              <div className="max-w-6xl mx-auto px-6 py-4 space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => scrollToSection(link.href)}
                    className="block w-full text-left py-3 text-[#B9B9C8] hover:text-white transition-colors font-medium"
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href="https://drive.google.com/file/d/1ZRj4Ojx_8gGFZF-Ccx8ABzWWGSW5XKvK/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-3 mt-4 rounded-full bg-gradient-to-r from-[#3A2E5F] to-[#4C9FFF] hover:from-[#4C9FFF] hover:to-[#A18CFF] text-white font-medium transition-colors"
                >
                  Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {children}
    </div>
  );
}