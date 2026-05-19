'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Badge */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="pointer-events-auto flex items-center gap-2 glass-panel px-4 py-2 border-l-4 border-l-cyber-blue"
        >
          <Shield className="text-cyber-blue w-5 h-5" />
          <span className="font-mono font-bold tracking-widest text-xs uppercase">TEJO_V1.0</span>
        </motion.div>

        {/* Desktop Nav */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="hidden md:flex items-center gap-8 glass-panel px-8 py-2 pointer-events-auto"
        >
          <NavLink href="#hero">Origin</NavLink>
          <NavLink href="#about">Lore</NavLink>
          <NavLink href="#projects">Archives</NavLink>
          <NavLink href="#contact">Boss</NavLink>
        </motion.div>

        {/* Mobile Toggle */}
        <div className="md:hidden pointer-events-auto">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="glass-panel p-2"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/95 z-[99] flex flex-col items-center justify-center gap-8 pointer-events-auto md:hidden"
        >
           <NavLink href="#hero" onClick={() => setIsOpen(false)}>Origin</NavLink>
           <NavLink href="#about" onClick={() => setIsOpen(false)}>Lore</NavLink>
           <NavLink href="#projects" onClick={() => setIsOpen(false)}>Archives</NavLink>
           <NavLink href="#contact" onClick={() => setIsOpen(false)}>Boss</NavLink>
        </motion.div>
      )}
    </nav>
  );
}

function NavLink({ href, children, onClick }: { href: string, children: React.ReactNode, onClick?: () => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="font-mono text-xs uppercase tracking-[0.3em] hover:text-cyber-blue transition-colors relative group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-cyber-blue group-hover:w-full transition-all duration-300" />
    </a>
  );
}
