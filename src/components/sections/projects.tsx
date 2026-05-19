'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Target, Terminal, Box, ExternalLink, Code } from 'lucide-react';

const projects = [
  {
    title: 'GRADUWAY',
    role: 'Architect & Lead',
    type: 'ALUMNI NETWORKING',
    description: 'A 3-role Flutter platform with real-time Firebase synchronization. Features a 5-screen admin dashboard and permission-based routing.',
    tech: ['Flutter', 'Firebase', 'NoSQL', 'OOP'],
    link: 'https://github.com/nagasaitejo/GraduWay',
  },
  {
    title: 'SaaS NEXUS',
    role: 'Microservice Commander',
    type: 'MULTI-TENANT PLATFORM',
    description: 'Containerized multi-tenant backend with PostgreSQL and RBAC. Engineered for extreme scalability using microservice patterns.',
    tech: ['Node.js', 'PostgreSQL', 'Docker', 'JWT'],
    link: 'https://github.com/nagasaitejo/Multi-Tenant-SaaS',
  },
  {
    title: 'CRACKIT',
    role: 'GenAI Strategist',
    type: 'LEARNING ENGINE',
    description: 'AI-powered learning application with Flutter. Implements algorithm-based problem categorization and progress tracking.',
    tech: ['Flutter', 'GenAI', 'Firebase', 'Algorithms'],
    link: 'https://github.com/nagasaitejo/CRACKIT',
  }
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: '.project-grid',
          start: 'top 70%',
        },
        x: -100,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power4.out',
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 bg-[#050a05] text-[#39ff14] font-mono overflow-hidden">
      {/* FPS HUD Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-[#39ff14]" />
        <div className="absolute top-10 right-10 w-20 h-20 border-t-2 border-r-2 border-[#39ff14]" />
        <div className="absolute bottom-10 left-10 w-20 h-20 border-b-2 border-l-2 border-[#39ff14]" />
        <div className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-[#39ff14]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border border-[#39ff14] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="mb-16 border-l-4 border-[#39ff14] pl-6">
          <div className="flex items-center gap-2 mb-2">
            <Target className="animate-pulse" />
            <span className="text-sm tracking-[0.5em] uppercase">Tactical Mission History</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black italic uppercase">The Archive of Conquests</h2>
        </div>

        <div className="project-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group relative bg-black/40 border border-[#39ff14]/30 p-6 flex flex-col hover:bg-[#39ff14]/10 transition-colors"
            >
              <div className="absolute top-2 right-2 text-[10px] opacity-40">
                REF_ID: 00{index + 1}
              </div>

              <div className="flex items-center gap-2 mb-4">
                 <Terminal size={18} />
                 <span className="text-xs uppercase tracking-tighter">{project.type}</span>
              </div>

              <h3 className="text-3xl font-black mb-1 group-hover:translate-x-2 transition-transform duration-300">
                {project.title}
              </h3>
              <p className="text-[10px] font-bold text-white/60 mb-4 tracking-widest">{project.role}</p>

              <div className="flex-grow">
                 <p className="text-sm text-[#39ff14]/80 leading-relaxed mb-6">
                   {project.description}
                 </p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 border border-[#39ff14]/20 bg-black/40">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 border-t border-[#39ff14]/20 pt-4">
                 <a
                   href={project.link}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="flex items-center gap-2 text-xs hover:bg-[#39ff14] hover:text-black px-3 py-1.5 transition-colors"
                 >
                   <Code size={14} /> DECRYPT REPO
                 </a>
              </div>
            </div>
          ))}
        </div>

        {/* Tactical Footer */}
        <div className="mt-16 flex flex-col md:flex-row justify-between items-center opacity-40 text-[10px]">
           <div className="flex gap-8 mb-4 md:mb-0">
             <span>LAT: 16.9891° N</span>
             <span>LONG: 82.2475° E</span>
             <span>SECTOR: AP_KAKINADA</span>
           </div>
           <div className="animate-pulse">
             [SYSTEM ONLINE] // NO UNAUTHORIZED ACCESS
           </div>
        </div>
      </div>
    </section>
  );
}
