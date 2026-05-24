import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="hero-section" id="hero">
      {/* Ambient glow orbs */}
      <div className="hero-glow hero-glow-1" />
      <div className="hero-glow hero-glow-2" />
      <div className="hero-glow hero-glow-3" />

      {/* Decorative ring */}
      <motion.div
        className="absolute"
        style={{
          width: 'min(420px, 90vw)',
          height: 'min(420px, 90vw)',
          border: '1px solid rgba(201, 128, 142, 0.12)',
          borderRadius: '50%',
          top: '50%',
          left: '50%',
          x: '-50%',
          y: '-50%',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute"
        style={{
          width: 'min(340px, 75vw)',
          height: 'min(340px, 75vw)',
          border: '1px solid rgba(244, 198, 208, 0.08)',
          borderRadius: '50%',
          top: '50%',
          left: '50%',
          x: '-50%',
          y: '-50%',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-6"
        style={{ maxWidth: '640px', gap: '1.25rem' }}
      >
        {/* Top label */}
        <motion.p
          className="hero-date"
          style={{ fontSize: '0.65rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          A Love Letter in Bloom
        </motion.p>

        {/* Ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          style={{
            width: '80px',
            height: '1px',
            background: 'linear-gradient(to right, transparent, var(--rose-gold), transparent)',
          }}
        />

        {/* Main heading */}
        <motion.h1
          className="hero-title"
          style={{ fontSize: 'clamp(2.6rem, 9vw, 5.5rem)' }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Happy Birthday,
          <br />
          <span style={{ color: 'var(--blush)', fontWeight: 500 }}>My Love</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="hero-subtitle"
          style={{ fontSize: 'clamp(1.3rem, 5vw, 2rem)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.2 }}
        >
          You are my favourite adventure 🌸
        </motion.p>

        {/* Ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.5 }}
          style={{
            width: '80px',
            height: '1px',
            background: 'linear-gradient(to right, transparent, var(--rose-gold), transparent)',
          }}
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.8 }}
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(0.85rem, 3.5vw, 1rem)',
            color: 'rgba(244, 198, 208, 0.7)',
            letterSpacing: '0.05em',
            lineHeight: 1.8,
          }}
        >
          Every petal, every word, every heartbeat —<br />
          this is all for you.
        </motion.p>
      </div>

      {/* Floating emoji petals */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl pointer-events-none select-none"
          style={{
            left: `${10 + i * 15}%`,
            top: `${15 + (i % 3) * 20}%`,
            fontSize: `${1 + (i % 3) * 0.4}rem`,
            opacity: 0.25 + (i % 3) * 0.1,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, (i % 2 === 0 ? 15 : -15), 0],
          }}
          transition={{
            duration: 4 + i * 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.5,
          }}
        >
          🌸
        </motion.div>
      ))}

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
      >
        <span
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: '0.6rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--rose-gold)',
            opacity: 0.7,
          }}
        >
          Scroll
        </span>
        <div className="scroll-line" />
        <motion.span
          style={{ fontSize: '0.75rem', color: 'var(--rose-gold)', opacity: 0.7 }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
