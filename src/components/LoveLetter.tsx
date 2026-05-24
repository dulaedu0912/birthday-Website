import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

// Animated pulsing heart SVG
function PulsingHeart() {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{
        left: '50%',
        top: '50%',
        x: '-50%',
        y: '-50%',
        fontSize: 'clamp(200px, 50vw, 320px)',
        opacity: 0.035,
        lineHeight: 1,
      }}
      animate={{
        scale: [1, 1.08, 1],
        opacity: [0.03, 0.055, 0.03],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      ♥
    </motion.div>
  );
}

const LETTER_PARAGRAPHS = [
  `My darling, on this day, I want you to know something that words have always struggled to contain — you are the most magnificent thing that has ever walked into my life. Not because you're perfect, but because you are perfectly, undeniably, irreplaceably you.`,
  `I have watched you carry the weight of the world with a grace that leaves me breathless. I have seen you laugh until tears roll down your cheeks, and in those moments, I have thought  this. This is what living is for. Your joy is contagious. Your spirit is limitless. And your love... your love has made me a better person in every sense of the word.`,
  `You have held my hand through the quiet moments and the loud ones. You have been my calm in chaos and my adventure when life felt too still. Every single day with you has been a gift I did not know I deserved.`,
  `Today, on your birthday, I don't want to simply celebrate the year you were born I want to celebrate every year, every day, every second that you have existed and made this world infinitely more beautiful by being in it.`,
  `Here is my promise to you: I will choose you, today and every day that follows. I will be your home when you need to rest, your wings when you need to fly, and the hand that finds yours in the dark.`,
];

export default function LoveLetter() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section
      id="letter"
      className="letter-section py-14 px-4"
      style={{ overflow: 'hidden' }}
    >
      {/* Background heart glow */}
      <div className="heart-glow" />

      {/* Extra radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 30% 20%, rgba(244,198,208,0.04) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(92,26,46,0.08) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-lg mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <p className="section-label mb-3">Words from the Heart</p>
          <h2
            className="section-heading mb-4"
            style={{ fontSize: 'clamp(2rem, 7vw, 3rem)' }}
          >
            A Letter <em>to You</em>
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
              ✦ with all my love ✦
            </span>
          </div>
        </motion.div>

        {/* Letter card */}
        <motion.div
          className="letter-container relative"
          style={{ padding: 'clamp(1.5rem, 6vw, 2.5rem)' }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Pulsing heart background */}
          <PulsingHeart />

          {/* Corner ornaments */}
          {[
            { top: '1rem', left: '1rem' },
            { top: '1rem', right: '1rem' },
            { bottom: '1rem', left: '1rem' },
            { bottom: '1rem', right: '1rem' },
          ].map((style, i) => (
            <div
              key={i}
              className="absolute pointer-events-none select-none"
              style={{
                ...style,
                fontSize: '0.9rem',
                color: 'rgba(201,128,142,0.25)',
              }}
            >
              ✿
            </div>
          ))}

          {/* Date */}
          <motion.p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 300,
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'var(--rose-gold)',
              marginBottom: '1.5rem',
              opacity: 0.7,
            }}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.7 } : {}}
            transition={{ delay: 0.5 }}
          >
            {new Date().toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </motion.p>

          {/* Salutation */}
          <motion.p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 500,
              fontStyle: 'italic',
              fontSize: 'clamp(1.3rem, 5vw, 1.7rem)',
              color: 'var(--blush)',
              marginBottom: '1.5rem',
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            My Dearest,
          </motion.p>

          {/* Letter body */}
          <div className="relative z-10">
            {LETTER_PARAGRAPHS.map((para, i) => (
              <motion.p
                key={i}
                className={`letter-body ${i === 0 ? 'letter-drop-cap' : ''}`}
                style={{
                  fontSize: 'clamp(0.9rem, 3.8vw, 1.1rem)',
                  marginBottom: i < LETTER_PARAGRAPHS.length - 1 ? '1.3rem' : '2rem',
                }}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + i * 0.15, duration: 0.8 }}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Divider */}
          <motion.div
            className="ornament-line mb-6"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1.5 }}
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: 'italic',
                color: 'rgba(201,128,142,0.5)',
                fontSize: '0.9rem',
                whiteSpace: 'nowrap',
              }}
            >
              ♥
            </span>
          </motion.div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="text-right"
          >
            <p
              style={{
                fontFamily: "'Lato', sans-serif",
                fontWeight: 300,
                fontSize: '0.75rem',
                color: 'rgba(253,245,240,0.5)',
                marginBottom: '0.4rem',
                letterSpacing: '0.1em',
              }}
            >
              Forever yours,
            </p>
            <p
              className="letter-signature"
              style={{ fontSize: 'clamp(1.8rem, 6vw, 2.4rem)' }}
            >
               The one who loves you most 💕
            </p>
          </motion.div>
        </motion.div>

        {/* Floating hearts */}
        {['♥', '♡', '♥', '♡'].map((h, i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-none select-none"
            style={{
              fontSize: `${0.8 + i * 0.3}rem`,
              color: 'var(--rose-gold)',
              left: `${10 + i * 25}%`,
              top: `${15 + (i % 2) * 70}%`,
              opacity: 0.2,
            }}
            animate={{ y: [0, -12, 0], opacity: [0.15, 0.3, 0.15] }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.8,
            }}
          >
            {h}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
