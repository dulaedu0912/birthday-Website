import { useState, useCallback, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';

const FLOWERS = [
  {
    id: 1,
    emoji: '🌹',
    reason: 'Your smile that lights up every room',
    subtext: 'It\'s the first thing I think of every morning',
    color: '#e8849a',
    swayClass: 'sway-1',
    size: '3.2rem',
    x: '12%',
    y: '55%',
  },
  {
    id: 2,
    emoji: '🌸',
    reason: 'Your laugh — pure magic',
    subtext: 'The most beautiful sound I\'ve ever heard',
    color: '#f4c6d0',
    swayClass: 'sway-2',
    size: '2.6rem',
    x: '28%',
    y: '35%',
  },
  {
    id: 3,
    emoji: '🌺',
    reason: 'Your kindness & gentle heart',
    subtext: 'The way you care for everyone around you',
    color: '#c9808e',
    swayClass: 'sway-3',
    size: '3.5rem',
    x: '50%',
    y: '50%',
  },
  {
    id: 4,
    emoji: '🌼',
    reason: 'Your wild, free spirit',
    subtext: 'You\'ve shown me how to truly live',
    color: '#f7e8d0',
    swayClass: 'sway-4',
    size: '2.4rem',
    x: '70%',
    y: '30%',
  },
  {
    id: 5,
    emoji: '💐',
    reason: 'The way you understand me',
    subtext: 'Without a single word sometimes',
    color: '#f8a8b8',
    swayClass: 'sway-5',
    size: '3rem',
    x: '84%',
    y: '58%',
  },
  {
    id: 6,
    emoji: '🌷',
    reason: 'Your strength & resilience',
    subtext: 'You are more powerful than you know',
    color: '#e8849a',
    swayClass: 'sway-6',
    size: '2.8rem',
    x: '38%',
    y: '68%',
  },
  {
    id: 7,
    emoji: '✿',
    reason: 'Your curiosity about everything',
    subtext: 'How your eyes light up when you\'re excited',
    color: '#f4c6d0',
    swayClass: 'sway-1',
    size: '2.2rem',
    x: '60%',
    y: '72%',
  },
  {
    id: 8,
    emoji: '🌻',
    reason: 'Your warmth & radiance',
    subtext: 'You are my sunshine on every cloudy day',
    color: '#f7e8d0',
    swayClass: 'sway-3',
    size: '2.9rem',
    x: '22%',
    y: '78%',
  },
];

// Grass blade SVG decoration
function GrassDecoration() {
  return (
    <div
      className="absolute bottom-0 left-0 right-0 pointer-events-none overflow-hidden"
      style={{ height: '80px' }}
    >
      {[...Array(18)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bottom-0"
          style={{
            left: `${(i / 18) * 100 + Math.random() * 4}%`,
            width: '2px',
            height: `${30 + Math.random() * 40}px`,
            background: `linear-gradient(to top, rgba(92,26,46,0.6), rgba(201,128,142,0.2))`,
            borderRadius: '1px',
            transformOrigin: 'bottom center',
          }}
          animate={{ rotate: [-(2 + i % 3), (2 + i % 3), -(2 + i % 3)] }}
          transition={{
            duration: 3 + (i % 4) * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: (i % 5) * 0.3,
          }}
        />
      ))}
    </div>
  );
}

function FlowerButton({
  flower,
  onTap,
  activeId,
}: {
  flower: typeof FLOWERS[0];
  onTap: (id: number) => void;
  activeId: number | null;
}) {
  const isActive = activeId === flower.id;
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleTap = useCallback(() => {
    onTap(flower.id);
    // Add bounce class
    if (btnRef.current) {
      btnRef.current.classList.remove('flower-bounce');
      void btnRef.current.offsetWidth; // reflow
      btnRef.current.classList.add('flower-bounce');
    }
  }, [flower.id, onTap]);

  return (
    <div
      className="absolute"
      style={{
        left: flower.x,
        top: flower.y,
        transform: 'translate(-50%, -50%)',
        zIndex: isActive ? 20 : 5,
      }}
    >
      {/* Pop-up */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="absolute"
            style={{
              bottom: 'calc(100% + 12px)',
              left: '50%',
              x: '-50%',
              zIndex: 30,
              minWidth: '180px',
              maxWidth: '220px',
            }}
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <div
              style={{
                background: 'linear-gradient(135deg, rgba(45,10,31,0.97) 0%, rgba(92,26,46,0.97) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: `1px solid ${flower.color}60`,
                borderRadius: '14px',
                padding: '12px 16px',
                boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${flower.color}20`,
              }}
            >
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 500,
                  fontSize: '1rem',
                  color: flower.color,
                  lineHeight: 1.3,
                  marginBottom: '4px',
                }}
              >
                {flower.reason}
              </p>
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontWeight: 300,
                  fontSize: '0.72rem',
                  color: 'rgba(253,245,240,0.6)',
                  lineHeight: 1.5,
                }}
              >
                {flower.subtext}
              </p>
            </div>
            {/* Arrow */}
            <div
              style={{
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 0,
                height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderTop: `8px solid rgba(92,26,46,0.97)`,
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* The flower button */}
      <button
        ref={btnRef}
        className={`flower-btn ${flower.swayClass}`}
        onClick={handleTap}
        aria-label={`Flower: ${flower.reason}`}
        style={{ fontSize: flower.size }}
      >
        <span className="will-change-transform">{flower.emoji}</span>
      </button>

      {/* Active ring */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              boxShadow: `0 0 0 2px ${flower.color}80, 0 0 20px ${flower.color}40`,
              borderRadius: '50%',
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FlowerGarden() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const { ref, inView } = useInView({ threshold: 0.2 });

  const handleTap = useCallback((id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  }, []);

  const handleBackdropClick = useCallback(() => {
    setActiveId(null);
  }, []);

  return (
    <section
      id="garden"
      className="garden-bg relative py-14 px-4"
      style={{ overflow: 'hidden' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 80%, rgba(201,128,142,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Section header */}
      <motion.div
        ref={ref}
        className="text-center mb-10 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="section-label mb-3">Touch Each Bloom</p>
        <h2
          className="section-heading mb-3"
          style={{ fontSize: 'clamp(2rem, 7vw, 3rem)' }}
        >
          A Garden of <em>Reasons</em>
        </h2>
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: 'clamp(0.82rem, 3.5vw, 0.93rem)',
            color: 'rgba(253,245,240,0.55)',
            lineHeight: 1.8,
          }}
        >
          Tap any flower to discover a reason why I love you
        </p>
      </motion.div>

      {/* Garden container */}
      <div className="relative max-w-lg mx-auto">
        {/* Backdrop to close popup */}
        {activeId !== null && (
          <div
            className="fixed inset-0 z-10"
            onClick={handleBackdropClick}
            aria-hidden="true"
          />
        )}

        {/* Garden stage */}
        <motion.div
          className="relative mx-auto"
          style={{
            width: '100%',
            maxWidth: '420px',
            height: 'min(380px, 90vw)',
            background:
              'radial-gradient(ellipse at 50% 90%, rgba(92,26,46,0.3) 0%, rgba(45,10,31,0.1) 60%, transparent 100%)',
            borderRadius: '50% 50% 0 0 / 30% 30% 0 0',
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Ground line */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: '3px',
              background:
                'linear-gradient(to right, transparent, rgba(201,128,142,0.4), transparent)',
            }}
          />

          {/* Ground glow */}
          <div
            className="absolute bottom-0 left-0 right-0 pointer-events-none"
            style={{
              height: '40px',
              background:
                'linear-gradient(to top, rgba(201,128,142,0.08), transparent)',
            }}
          />

          {/* Flowers */}
          {FLOWERS.map((flower) => (
            <FlowerButton
              key={flower.id}
              flower={flower}
              onTap={handleTap}
              activeId={activeId}
            />
          ))}

          {/* Grass */}
          <GrassDecoration />
        </motion.div>

        {/* Hint text */}
        <motion.p
          className="text-center mt-6"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: '0.75rem',
            color: 'rgba(201,128,142,0.5)',
            letterSpacing: '0.1em',
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          ✦ {FLOWERS.length} reasons and counting ✦
        </motion.p>
      </div>
    </section>
  );
}
