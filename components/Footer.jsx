import React from 'react';
import { Github, Linkedin, Heart, FileText } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/HitinSachdeva161', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/hitinsachdeva/', label: 'LinkedIn' }
  ];

  const resumeUrl = 'https://drive.google.com/file/d/1ZRj4Ojx_8gGFZF-Ccx8ABzWWGSW5XKvK/view?usp=sharing';

  return (
    <footer className="py-8 bg-[#0F0F14] border-t border-[#3A2E5F]/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#B9B9C8]/60 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Hitin Sachdeva © {new Date().getFullYear()}
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#3A2E5F] to-[#4C9FFF] hover:from-[#4C9FFF] hover:to-[#A18CFF] text-white text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              Resume
            </a>
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-[#B9B9C8]/60 hover:text-[#4C9FFF] transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}