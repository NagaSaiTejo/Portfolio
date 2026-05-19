'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Code, Share2, Sword, Shield, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

const dialogues = [
  "Wait... are you still here? Most players leave after the Credits.",
  "You've survived the Cyberpunk glitches, the Fantasy lore, and the FPS crosshairs.",
  "I suppose you've come to challenge the Final Boss (aka My Inbox).",
  "Go ahead. Click a button. Send a signal. I'm ready for the next level."
];

export default function Contact() {
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [bossHP, setBossHP] = useState(100);
  const [isDefeated, setIsDefeated] = useState(false);

  const handleAttack = () => {
    if (bossHP > 0) {
      setBossHP(prev => Math.max(0, prev - 25));
      if (bossHP <= 25) {
        setIsDefeated(true);
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00f3ff', '#ff00ff', '#39ff14', '#ffd700']
        });
      }
    }
  };

  return (
    <section className="relative min-h-screen py-24 bg-black text-white flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_50%)]" />

      <div className="relative z-10 max-w-4xl w-full px-6 text-center">
        {!isDefeated ? (
          <div className="mb-12">
             <h2 className="text-sm font-mono tracking-[0.5em] uppercase text-red-500 mb-8">Final Boss Encounter</h2>

             {/* Boss Character Visual */}
             <motion.div
               animate={{
                 y: [0, -10, 0],
                 rotate: [0, 1, -1, 0]
               }}
               transition={{ duration: 4, repeat: Infinity }}
               className="relative inline-block mb-8"
             >
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-tr from-cyber-blue via-cyber-pink to-fantasy-gold p-1 animate-spin-slow">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                    <img
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Tejo"
                      alt="Boss Tejo"
                      width={160}
                      height={160}
                      className="w-4/5 h-4/5"
                    />
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-red-600 text-[10px] px-2 py-1 font-bold">LVL 999</div>
             </motion.div>

             {/* Boss HP Bar */}
             <div className="max-w-md mx-auto mb-8">
               <div className="flex justify-between text-[10px] font-mono mb-1 uppercase tracking-tighter">
                 <span>Tejo, The Code Architect</span>
                 <span>HP: {bossHP}%</span>
               </div>
               <div className="h-4 w-full bg-white/10 rounded-full p-1 border border-white/20">
                  <motion.div
                    initial={{ width: '100%' }}
                    animate={{ width: `${bossHP}%` }}
                    className="h-full bg-gradient-to-r from-red-600 to-red-400 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                  />
               </div>
             </div>

             {/* Dialogue Box */}
             <div
               className="glass-panel p-6 mb-12 min-h-[120px] flex items-center justify-center cursor-pointer"
               onClick={() => setDialogueIndex((prev) => (prev + 1) % dialogues.length)}
             >
                <AnimatePresence mode="wait">
                  <motion.p
                    key={dialogueIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-lg md:text-xl font-mono italic"
                  >
                    "{dialogues[dialogueIndex]}"
                  </motion.p>
                </AnimatePresence>
             </div>

             <button
               onClick={handleAttack}
               aria-label="Send Hi-Five Attack"
               className="group relative px-8 py-4 bg-white text-black font-black uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95"
             >
                <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform" />
                <span className="relative z-10 flex items-center gap-2">
                   <Sword size={20} /> SEND HI-FIVE (ATTACK)
                </span>
             </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
          >
             <Trophy size={80} className="text-fantasy-gold mb-8 animate-bounce" />
             <h2 className="text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter">Victory!</h2>
             <p className="text-xl font-mono opacity-60 mb-12 max-w-lg">
                The boss has been defeated. A portal to his inbox has opened.
             </p>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                <a
                  href="mailto:nagasaitejo@gmail.com"
                  className="glass-panel p-8 hover:bg-cyber-blue hover:text-black transition-all flex flex-col items-center gap-4 group"
                >
                  <Mail size={32} className="group-hover:scale-110 transition-transform" />
                  <span className="font-bold tracking-widest">EMAIL ME</span>
                </a>
                <a
                  href="https://github.com/nagasaitejo"
                  target="_blank"
                  className="glass-panel p-8 hover:bg-white hover:text-black transition-all flex flex-col items-center gap-4 group"
                >
                  <Code size={32} className="group-hover:scale-110 transition-transform" />
                  <span className="font-bold tracking-widest">GITHUB</span>
                </a>
                <a
                   href="https://www.linkedin.com/in/nagasaitejo"
                   target="_blank"
                   className="glass-panel p-8 hover:bg-[#0077b5] transition-all flex flex-col items-center gap-4 group"
                >
                  <Share2 size={32} className="group-hover:scale-110 transition-transform" />
                  <span className="font-bold tracking-widest">LINKEDIN</span>
                </a>
             </div>

             <button
               onClick={() => { setIsDefeated(false); setBossHP(100); }}
               aria-label="Respawn Boss"
               className="mt-12 text-[10px] uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity"
             >
                Respawn Boss?
             </button>
          </motion.div>
        )}
      </div>

      {/* Retro Credits Footer */}
      <footer className="absolute bottom-8 left-0 w-full text-center opacity-20 text-[10px] font-mono tracking-widest">
         DESIGNED & DEVELOPED BY TEJO © 2026 // ALL RIGHTS RESERVED
      </footer>
    </section>
  );
}
