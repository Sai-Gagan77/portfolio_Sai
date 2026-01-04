import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  activeSection: string;
}

const navItems = [
  { id: 'home', label: 'HOME' },
  { id: 'intro', label: 'PROFILE' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'experience', label: 'CAREER' },
  { id: 'projects', label: 'WORK' },
  { id: 'contact', label: 'CONNECT' },
];

export default function LuxuryNavbar({ activeSection }: NavbarProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  // Auto-scroll the navbar to keep the active item in view
  useEffect(() => {
    if (navRef.current && itemsRef.current[activeSection]) {
      const nav = navRef.current;
      const activeItem = itemsRef.current[activeSection];
      
      if (activeItem) {
        // Calculate precise scroll using getBoundingClientRect
        const navRect = nav.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        
        // The current visual offset of the item from the left edge of the nav
        const offsetWithinNav = itemRect.left - navRect.left;
        
        // We want the item to be centered, so the desired offset is:
        const desiredOffset = (navRect.width - itemRect.width) / 2;
        
        // Calculate the difference we need to scroll
        const scrollAmount = offsetWithinNav - desiredOffset;
        
        if (Math.abs(scrollAmount) > 2) {
            nav.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }
      }
    }
  }, [activeSection]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-6 left-0 w-full z-[100] flex justify-center pointer-events-none px-4">
      <motion.nav
        ref={navRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="
          pointer-events-auto
          relative
          flex items-center gap-1.5
          p-2
          rounded-full
          bg-neutral-950/90
          backdrop-blur-xl
          border border-white/10
          shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]
          overflow-x-auto
          no-scrollbar
          max-w-full
        "
        onMouseLeave={() => setHovered(null)}
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          const isHovered = hovered === item.id;

          return (
            <button
              type="button"
              key={item.id}
              ref={(el) => { itemsRef.current[item.id] = el; }}
              onClick={() => scrollTo(item.id)}
              onMouseEnter={() => setHovered(item.id)}
              className={`
                relative
                px-4 py-2 md:px-6 md:py-2.5
                rounded-full
                text-[10px] md:text-xs font-mono font-bold tracking-widest
                transition-all duration-300
                whitespace-nowrap
                shrink-0
                ${isActive ? 'text-black font-extrabold' : 'text-neutral-500 hover:text-white'}
              `}
            >
              {/* Active Background - Gradient Gold with Glow and Border */}
              {isActive && (
                <motion.div
                  layoutId="navbar-active"
                  className="absolute inset-0 bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37] rounded-full z-0 shadow-[0_0_20px_rgba(212,175,55,0.6)] border border-white/50"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}

              {/* Hover Background */}
              {isHovered && !isActive && (
                <motion.div
                  layoutId="navbar-hover"
                  className="absolute inset-0 bg-white/10 rounded-full z-0"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}

              {/* Text Label */}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </motion.nav>
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}