'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { CyberCore } from '@/components/ui/cyber-core';
import { gsap } from 'gsap';
import { Shield, Target, Cpu, Zap } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hud-element', {
        opacity: 0,
        scale: 0.8,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
      });

      gsap.to('.glitch-text', {
        skewX: 20,
        duration: 0.1,
        repeat: -1,
        yoyo: true,
        repeatDelay: 2,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-black flex items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff00ff" />
          <CyberCore />
        </Canvas>
      </div>

      {/* HUD Overlay */}
      <div ref={hudRef} className="relative z-10 w-full max-w-7xl px-6 grid grid-cols-1 md:grid-cols-3 gap-8 pointer-events-none">

        {/* Left HUD */}
        <div className="hud-element hidden md:flex flex-col gap-6 justify-center">
          <div className="glass-panel p-4 border-l-4 border-l-cyber-blue">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="text-cyber-blue w-4 h-4" />
              <span className="text-[10px] font-mono text-cyber-blue tracking-widest uppercase">System Status</span>
            </div>
            <div className="space-y-1">
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '85%' }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                  className="h-full bg-cyber-blue"
                />
              </div>
              <p className="text-[8px] font-mono opacity-50 uppercase tracking-tighter">Core Integrity: 85%</p>
            </div>
          </div>

          <div className="glass-panel p-4 border-l-4 border-l-cyber-pink">
             <div className="flex items-center gap-2 mb-2">
              <Zap className="text-cyber-pink w-4 h-4" />
              <span className="text-[10px] font-mono text-cyber-pink tracking-widest uppercase">Active Quests</span>
            </div>
            <p className="text-[10px] font-mono">Building Scalable Realms...</p>
            <p className="text-[10px] font-mono opacity-50">Slaying bugs in Python & Node.js</p>
          </div>
        </div>

        {/* Center - Identity */}
        <div className="hud-element flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-4"
          >
             <span className="text-cyber-blue font-mono text-sm tracking-[0.3em] uppercase mb-2 block">Player Identified</span>
             <h1 className="text-4xl md:text-6xl font-black tracking-tighter glitch-text mb-4 uppercase">
               Tejo Naga Sai
             </h1>
             <p className="text-lg md:text-xl font-mono opacity-80 max-w-md mx-auto leading-tight">
               FULL STACK ALCHEMIST & ARCHITECT OF DISTRIBUTED SESSIONS
             </p>
          </motion.div>

          <div className="pointer-events-auto flex gap-4 mt-8">
            <button
              aria-label="Enter Realm"
              className="px-8 py-3 bg-cyber-blue text-black font-black uppercase tracking-widest hover:bg-white transition-colors skew-x-[-10deg]"
            >
              Enter Realm
            </button>
            <button
              aria-label="View Archives"
              className="px-8 py-3 border border-cyber-pink text-cyber-pink font-black uppercase tracking-widest hover:bg-cyber-pink hover:text-white transition-colors skew-x-[-10deg]"
            >
              View Archives
            </button>
          </div>
        </div>

        {/* Right HUD */}
        <div className="hud-element hidden md:flex flex-col gap-6 justify-center items-end text-right">
          <div className="glass-panel p-4 border-r-4 border-r-cyber-blue w-full">
            <div className="flex items-center justify-end gap-2 mb-2">
              <span className="text-[10px] font-mono text-cyber-blue tracking-widest uppercase">Combat Stats</span>
              <Target className="text-cyber-blue w-4 h-4" />
            </div>
            <div className="space-y-1 text-[10px] font-mono">
              <p>PYTHON: LVL 99</p>
              <p>REACT: LVL 85</p>
              <p>FLUTTER: LVL 90</p>
            </div>
          </div>

          <div className="glass-panel p-4 border-r-4 border-r-white/50 w-full">
            <div className="flex items-center justify-end gap-2 mb-2">
               <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Inventory</span>
               <Shield className="text-white/50 w-4 h-4" />
            </div>
            <p className="text-[10px] font-mono">5+ Production Artifacts</p>
            <p className="text-[10px] font-mono">10+ Mentor-Evaluated Milestones</p>
          </div>
        </div>

      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,243,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_2px,3px_100%] pointer-events-none z-50" />
    </section>
  );
}
