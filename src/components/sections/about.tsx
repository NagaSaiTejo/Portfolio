'use client';

import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Book, Wand2, Scroll, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'Python Alchemist', level: 'Master', icon: '🐍' },
  { name: 'React Enchanter', level: 'Expert', icon: '⚛️' },
  { name: 'Node.js Warlock', level: 'Master', icon: '🟢' },
  { name: 'Flutter Summoner', level: 'Expert', icon: '📱' },
  { name: 'SQL Diviner', level: 'Sage', icon: '📊' },
  { name: 'DevOps Guardian', level: 'Sentinel', icon: '🛡️' },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.7)',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen py-24 bg-[#0a0500] text-[#ffd700] overflow-hidden font-fantasy border-y-8 border-double border-[#ffd700]/20"
    >
      {/* Parallax Background Magic */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/old-map.png')] opacity-20" />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            className="mb-6 p-4 rounded-full border-4 border-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.3)]"
          >
            <Book size={48} />
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]">
            The Ancient Library of Power
          </h2>
          <div className="max-w-2xl text-xl md:text-2xl leading-relaxed text-[#ffd700]/80 italic">
            <p className="mb-6">
              "In the realm of Surampalem, a young scholar Tejomurthula Naga Sai began his quest.
              Equipped with the legendary Scroll of B.Tech (CGPA: 7.89), he mastered the forbidden
              arts of Distributed Computing and Cloud-Native Sorcery."
            </p>
            <p>
              "He has survived 10+ sprint sieges and delivered 5+ production artifacts,
              commanding legions of microservices with the power of Docker and CI/CD."
            </p>
          </div>
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="skill-card group relative p-8 bg-[#1a0f00] border-2 border-[#ffd700]/30 hover:border-[#ffd700] transition-all duration-500 hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">
                {skill.icon}
              </div>
              <div className="flex items-center gap-4 mb-4">
                 <Wand2 className="text-[#ffd700]" />
                 <h3 className="text-2xl font-bold uppercase tracking-wider">{skill.name}</h3>
              </div>
              <div className="flex justify-between items-center text-sm font-mono tracking-tighter">
                <span className="text-[#ffd700]/60">RANK: {skill.level}</span>
                <span className="text-[#ffd700]">LVL 99</span>
              </div>
              <div className="mt-4 h-1.5 w-full bg-white/5 overflow-hidden">
                <motion.div
                   initial={{ width: 0 }}
                   whileInView={{ width: '100%' }}
                   transition={{ duration: 1.5, delay: 0.2 }}
                   className="h-full bg-gradient-to-r from-orange-500 to-[#ffd700]"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Humorous Lore */}
        <div className="mt-24 p-8 border-4 border-dashed border-[#ffd700]/20 text-center">
           <div className="flex justify-center gap-4 mb-4 text-[#ffd700]/40">
             <Scroll size={24} />
             <Sparkles size={24} />
             <Scroll size={24} />
           </div>
           <p className="text-lg italic opacity-60">
             Warning: This alchemist has been known to convert caffeine directly into
             highly scalable Python modules. Proceed with caution and a fresh pot of coffee.
           </p>
        </div>
      </div>
    </section>
  );
}
