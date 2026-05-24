import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Memories', href: '#memories' },
  { label: 'Garden', href: '#garden' },
  { label: 'Letter', href: '#letter' },
  { label: 'Celebrate', href: '#finale' },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-4 py-3"
        style={{
          background: scrolled
            ? 'rgba(15, 0, 8, 0.85)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,128,142,0.12)' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <div className="max-w-lg mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.span
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: '1.3rem',
              color: 'var(--blush)',
              cursor: 'pointer',
            }}
            onClick={() => handleNavClick('#hero')}
            whileTap={{ scale: 0.95 }}
          >
            🌸 My Love
          </motion.span>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 300,
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'rgba(244,198,208,0.7)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'color 0.2s',
                  padding: '0.25rem 0',
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = 'var(--blush)')
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = 'rgba(244,198,208,0.7)')
                }
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <motion.button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                style={{
                  display: 'block',
                  width: '22px',
                  height: '1px',
                  background: 'var(--rose-gold)',
                  transformOrigin: 'center',
                }}
                animate={
                  menuOpen
                    ? i === 0
                      ? { rotate: 45, y: 5 }
                      : i === 1
                      ? { opacity: 0 }
                      : { rotate: -45, y: -5 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.3 }}
              />
            ))}
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{
              background: 'rgba(15,0,8,0.97)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col items-center gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: 'italic',
                    fontWeight: 300,
                    fontSize: '2rem',
                    color: 'var(--cream)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08 }}
                  whileTap={{ scale: 0.95, color: 'var(--blush)' }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <motion.p
              style={{
                position: 'absolute',
                bottom: '2rem',
                fontFamily: "'Dancing Script', cursive",
                fontSize: '1.1rem',
                color: 'rgba(201,128,142,0.5)',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              🌸 with love ♥
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
