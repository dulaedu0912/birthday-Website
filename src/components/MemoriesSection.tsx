import { useState, useCallback, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';

const PHOTOS = [
  { id: 1, emoji: '🌹', label: 'Your Photo', span: 'col-span-1 row-span-2', tilt: -2 },
  { id: 2, emoji: '🌸', label: 'Your Photo', span: 'col-span-1 row-span-1', tilt: 2 },
  { id: 3, emoji: '🌺', label: 'Your Photo', span: 'col-span-1 row-span-1', tilt: 1 },
  { id: 4, emoji: '💕', label: 'Your Photo', span: 'col-span-2 row-span-1', tilt: -1 },
];

const SPARKLE_EMOJIS = ['✦', '✧', '⋆', '·'];

function FloatingSparkles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute select-none"
          style={{
            left: `${8 + i * 16}%`,
            top: `${10 + (i % 3) * 30}%`,
            fontSize: `${0.5 + (i % 3) * 0.3}rem`,
            color: 'rgba(244,198,208,0.3)',
          }}
          animate={{
            y: [0, -20 - i * 5, 0],
            opacity: [0.2, 0.6, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 5 + i * 1.2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.7,
          }}
        >
          {SPARKLE_EMOJIS[i % SPARKLE_EMOJIS.length]}
        </motion.div>
      ))}
    </div>
  );
}

function MobileSwipeHint() {
  return (
    <div className="flex md:hidden items-center justify-center gap-2 mt-4 mb-2">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="rounded-full"
          style={{
            width: '6px',
            height: '6px',
            background: 'var(--rose-gold)',
          }}
          animate={{
            scale: [0.6, 1.2, 0.6],
            opacity: [0.3, 0.9, 0.3],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.25,
          }}
        />
      ))}
    </div>
  );
}

function PhotoCard({
  photo,
  index,
  scrollYProgress,
  inView,
  isMobile,
  activeId,
  rippleId,
  onTap,
}: {
  photo: typeof PHOTOS[0];
  index: number;
  scrollYProgress: motion.MotionValue<number>;
  inView: boolean;
  isMobile: boolean;
  activeId: number | null;
  rippleId: number | null;
  onTap: (id: number) => void;
}) {
  const speed = 0.08 + index * 0.04;
  const cardY = useTransform(scrollYProgress, [0, 0.5, 1], [50 * speed, 0, -50 * speed]);
  const cardScale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.92, 1, 1, 0.95]);

  return (
    <motion.div
      className={`${photo.span} relative rounded-xl overflow-hidden cursor-pointer group`}
      style={{
        minHeight: photo.span.includes('row-span-2') ? '380px' : '185px',
        border: '1px solid rgba(201,128,142,0.2)',
        transformStyle: 'preserve-3d',
        boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
        y: cardY,
        scale: cardScale,
      }}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{
        opacity: { duration: 0.6, delay: 0.1 + index * 0.1 },
      }}
      whileHover={
        !isMobile
          ? {
              scale: 1.02,
              boxShadow: '0 8px 32px rgba(201,128,142,0.3)',
              transition: { duration: 0.3 },
            }
          : {}
      }
      onClick={() => onTap(photo.id)}
    >
      {/* Placeholder background */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(92,26,46,0.5) 0%, rgba(45,10,31,0.7) 50%, rgba(15,0,8,0.8) 100%)`,
        }}
      />

      {/* Placeholder content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <span style={{ fontSize: '2.5rem', opacity: 0.4 }}>{photo.emoji}</span>
        <span
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: '0.65rem',
            color: 'rgba(201,128,142,0.5)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontWeight: 300,
          }}
        >
          {photo.label}
        </span>
      </div>

      {/* Shimmer overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, transparent 20%, rgba(255,255,255,0.06) 50%, transparent 80%)',
        }}
        initial={{ x: '-100%' }}
        animate={inView ? { x: '200%' } : {}}
        transition={{ duration: 1.2, delay: 0.4 + index * 0.15, ease: 'easeInOut' }}
      />

      {/* Mobile-only touch ripple */}
      <MobileTouchRipple active={rippleId === photo.id && isMobile} />

      {/* Mobile-only tap pulse ring */}
      <AnimatePresence>
        {activeId === photo.id && isMobile && (
          <motion.div
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{
              boxShadow: 'inset 0 0 0 2px rgba(244,198,208,0.6), 0 0 24px rgba(244,198,208,0.25)',
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* Dark overlay on tap */}
      <AnimatePresence>
        {activeId === photo.id && isMobile && (
          <motion.div
            className="absolute inset-0 rounded-xl pointer-events-none"
            style={{
              background: 'rgba(0,0,0,0.3)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function MobileTouchRipple({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none md:hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(244,198,208,0.15) 0%, transparent 70%)',
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1.5 }}
          exit={{ opacity: 0, scale: 2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )}
    </AnimatePresence>
  );
}

export default function MemoriesSection() {
  const { ref, inView } = useInView({ threshold: 0.15 });
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [rippleId, setRippleId] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const rippleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleTap = useCallback((id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
    setRippleId(id);
    if (rippleTimer.current) clearTimeout(rippleTimer.current);
    rippleTimer.current = setTimeout(() => setRippleId(null), 600);
  }, []);

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative py-14 px-4"
      style={{ overflow: 'hidden' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, rgba(244,198,208,0.04) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(92,26,46,0.06) 0%, transparent 50%)',
        }}
      />

      {/* Floating sparkles */}
      <FloatingSparkles />

      <div className="relative z-10 max-w-lg mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="section-label mb-3">Moments We Cherish</p>
          <h2
            className="section-heading mb-4"
            style={{ fontSize: 'clamp(2rem, 7vw, 3rem)' }}
          >
            Our <em>Memories</em>
          </h2>
          <div className="ornament-line">
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: 'italic',
                color: 'rgba(201,128,142,0.7)',
                fontSize: '1.1rem',
                whiteSpace: 'nowrap',
              }}
            >
              📸 with love
            </span>
          </div>
        </motion.div>

        {/* Mobile-only swipe hint dots */}
        {isMobile && inView && <MobileSwipeHint />}

        {/* Photo collage grid */}
        <div className="grid grid-cols-2 gap-2 auto-rows-auto">
          {PHOTOS.map((photo, i) => (
            <PhotoCard
              key={photo.id}
              photo={photo}
              index={i}
              scrollYProgress={scrollYProgress}
              inView={inView}
              isMobile={isMobile}
              activeId={activeId}
              rippleId={rippleId}
              onTap={handleTap}
            />
          ))}
        </div>

        {/* Footer hint */}
        <motion.p
          className="text-center mt-6"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: '0.7rem',
            color: 'rgba(201,128,142,0.4)',
            letterSpacing: '0.15em',
          }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <motion.span
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✦ captured moments ✦
          </motion.span>
        </motion.p>
      </div>
    </section>
  );
}
