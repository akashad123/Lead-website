import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  // { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'Placements', href: '#placements' },
  { label: 'Sports', href: '#sports' },
  { label: 'Campus', href: '#campus' },
  { label: 'Hostel', href: '#hostel' },
  { label: 'About', href: '#about' },
];

// 'transparent' – white text
// 'glass'       – very subtle glass, dark text (#5B6B80)
function useNavState() {
  const [navState, setNavState] = useState('transparent');

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('home');
      const curio = document.getElementById('our-impact');
      const sports = document.getElementById('sports');
      const hostel = document.getElementById('hostel');

      let state = 'glass';

      if (hero && hero.getBoundingClientRect().bottom > 50) {
        state = 'transparent';
      } else if (curio && curio.getBoundingClientRect().top <= 0 && curio.getBoundingClientRect().bottom > 0) {
        state = 'transparent';
      } else if (sports && sports.getBoundingClientRect().top <= 0 && sports.getBoundingClientRect().bottom > 0) {
        state = 'transparent';
      } else if (hostel && hostel.getBoundingClientRect().top <= 0 && hostel.getBoundingClientRect().bottom > 0) {
        state = 'transparent';
      }

      setNavState(state);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return navState;
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navState = useNavState();

  // Framer Motion target styles per state
  const isLight = navState === 'glass';

  const navVariants = {
    transparent: { backgroundColor: 'rgba(0,0,0,0)',   backdropFilter: 'blur(0px)', opacity: 1, y: 0, pointerEvents: 'auto' },
    glass:       { backgroundColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)', opacity: 1, y: 0, pointerEvents: 'auto' },
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={navVariants[navState]}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 py-5 ${
        isLight ? 'border-b border-white/20' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className={`font-black text-2xl tracking-tight hover:opacity-80 transition-all duration-300 ${
            isLight ? 'text-navy' : 'text-white'
          }`}
        >
          LEAD
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-all duration-300 relative group ${
                isLight
                  ? 'text-navy/80 hover:text-navy'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300 ${
                  isLight ? 'bg-navy/50' : 'bg-white/60'
                }`}
              />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#programs"
            className={`text-sm font-medium px-4 py-2 rounded-none border transition-colors duration-300 ${
              isLight
                ? 'text-navy border-navy/40 hover:bg-navy hover:text-white hover:border-navy'
                : 'text-white border-white/50 hover:bg-white hover:border-white hover:text-black'
            }`}
          >
            Explore
          </a>
          <a
            href="#programs"
            className="bg-gold text-navy text-sm font-bold px-5 py-2 rounded-none border border-gold hover:bg-transparent hover:text-white transition-colors duration-300"
          >
            Apply Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`md:hidden flex flex-col gap-1.5 p-2 transition-colors duration-300 ${
            isLight ? 'text-navy' : 'text-white'
          }`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-opacity duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-navy/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-300 hover:text-gold text-base font-medium py-2 border-b border-white/10 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#programs"
                onClick={() => setMobileOpen(false)}
                className="mt-2 bg-gold text-navy font-bold text-center py-3 rounded-none border border-gold hover:bg-transparent hover:text-white transition-colors duration-300"
              >
                Apply Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
