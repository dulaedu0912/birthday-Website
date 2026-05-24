import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  emoji: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  rotation: number;
}

const EMOJIS = ['🌸', '🌹', '🌺', '💕', '✨', '🌷', '💫', '🌼', '♥', '🫧'];

function generateConfetti(count: number): ConfettiParticle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 100 + Math.random() * 20,
    emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    size: 0.9 + Math.random() * 1.4,
    duration: 2.5 + Math.random() * 3,
    delay: Math.random() * 2,
    drift: (Math.random() - 0.5) * 60,
    rotation: (Math.random() - 0.5) * 720,
  }));
}

function ConfettiLayer({ active }: { active: boolean }) {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);

  useEffect(() => {
    if (active) {
      setParticles(generateConfetti(35));
    }
  }, [active]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 5 }}>
      <AnimatePresence>
        {active &&
          particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute select-none"
              style={{
                left: `${p.x}%`,
                bottom: '0%',
                fontSize: `${p.size}rem`,
                zIndex: 5,
              }}
              initial={{ y: 0, x: 0, opacity: 0, rotate: 0, scale: 0 }}
              animate={{
                y: [0, -(window.innerHeight * 0.85)],
                x: [0, p.drift],
                opacity: [0, 1, 1, 0],
                rotate: [0, p.rotation],
                scale: [0, 1, 0.8, 0.3],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: [0.22, 1, 0.36, 1],
                repeat: Infinity,
                repeatDelay: 1 + Math.random() * 2,
              }}
            >
              {p.emoji}
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}

// Blooming flower burst
function FlowerBurst({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 3 }}>
          {[...Array(12)].map((_, i) => {
            const angle = (i / 12) * 360;
            const emoji = EMOJIS[i % EMOJIS.length];
            return (
              <motion.div
                key={i}
                className="absolute select-none"
                style={{ fontSize: '1.5rem' }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{
                  x: Math.cos((angle * Math.PI) / 180) * (60 + Math.random() * 40),
                  y: Math.sin((angle * Math.PI) / 180) * (60 + Math.random() * 40),
                  opacity: [0, 1, 0],
                  scale: [0, 1.2, 0],
                  rotate: [0, angle * 2],
                }}
                transition={{
                  duration: 2.5,
                  delay: Math.random() * 0.5,
                  ease: 'easeOut',
                  repeat: Infinity,
                  repeatDelay: 4,
                }}
              >
                {emoji}
              </motion.div>
            );
          })}
        </div>
      )}
    </AnimatePresence>
  );
}

// Big heart pulse
function HeartPulse() {
  return (
    <motion.div
      className="relative flex items-center justify-center"
      style={{ width: '120px', height: '120px', margin: '0 auto' }}
    >
      {/* Outer rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 rounded-full"
          style={{
            border: '1px solid rgba(201,128,142,0.3)',
          }}
          animate={{ scale: [1, 1.5 + i * 0.3, 1], opacity: [0.6, 0, 0.6] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeOut',
            delay: i * 0.7,
          }}
        />
      ))}
      {/* Heart */}
      <motion.span
        style={{ fontSize: '3.5rem', position: 'relative', zIndex: 2 }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        💕
      </motion.span>
    </motion.div>
  );
}

export default function FinalSection() {
  const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: false });
  const [confettiActive, setConfettiActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (inView) {
      timerRef.current = setTimeout(() => setConfettiActive(true), 400);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      setConfettiActive(false);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [inView]);

  return (
    <section
      id="finale"
      className="final-section px-4 py-14 text-center"
      ref={ref}
      style={{ overflow: 'hidden' }}
    >
      {/* Ambient glow layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(201,128,142,0.15) 0%, rgba(92,26,46,0.1) 40%, transparent 70%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 20% 80%, rgba(244,198,208,0.07) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(247,232,208,0.05) 0%, transparent 50%)',
        }}
      />

      {/* Confetti / flower burst */}
      <ConfettiLayer active={confettiActive} />

      {/* Content */}
      <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center gap-8">
        {/* Top ornament */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <HeartPulse />
        </motion.div>

        {/* Label */}
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          From My Heart to Yours
        </motion.p>

        {/* Main title */}
        <motion.h2
          className="final-title"
          style={{ fontSize: 'clamp(2rem, 8vw, 3.8rem)', lineHeight: 1.2 }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Here's to you,<br />
          <span style={{ color: 'var(--blush)' }}>today and always.</span>
        </motion.h2>

        {/* Ornament */}
        <motion.div
          className="ornament-line w-full"
          style={{ maxWidth: '240px' }}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              color: 'rgba(201,128,142,0.7)',
              fontSize: '1rem',
              whiteSpace: 'nowrap',
            }}
          >
            🌸
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="final-sub"
          style={{ fontSize: 'clamp(1.4rem, 5vw, 2rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1 }}
        >
          Happy Birthday, my love 🎂✨
        </motion.p>

        {/* Body text */}
        <motion.p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(0.85rem, 3.5vw, 1rem)',
            color: 'rgba(253,245,240,0.55)',
            lineHeight: 1.85,
            maxWidth: '400px',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 1.2 }}
        >
          May this year bring you every joy you deserve, every dream you've whispered to yourself at night, and every moment of wonder that makes your soul feel alive.
        </motion.p>

        {/* Quote */}
        <motion.div
          style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(201,128,142,0.2)',
            borderRadius: '1rem',
            padding: 'clamp(1rem, 4vw, 1.5rem)',
            maxWidth: '380px',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.4 }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: 'clamp(1rem, 4vw, 1.3rem)',
              color: 'var(--cream)',
              lineHeight: 1.7,
              marginBottom: '0.75rem',
            }}
          >
            "You are the poem I never knew how to write, and this life is the story I have always wanted to tell."
          </p>
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 300,
              fontSize: '0.72rem',
              color: 'var(--rose-gold)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}
          >
            — Forever yours
          </p>
        </motion.div>

        {/* Bottom flowers */}
        <motion.div
          className="flex items-center gap-3 flex-wrap justify-center"
          style={{ fontSize: '1.6rem' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.6 }}
        >
          {['🌹', '🌸', '💕', '🌺', '✨', '🌷', '💫', '🌸', '🌹'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {/* Footer */}
        <motion.p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: '0.65rem',
            color: 'rgba(201,128,142,0.35)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: '2rem',
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2 }}
        >
          Made with love • Just for you • Always ♥
        </motion.p>
      </div>

      {/* Flower burst overlay */}
      <FlowerBurst active={confettiActive} />
    </section>
  );
}
