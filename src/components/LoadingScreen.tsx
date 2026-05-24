import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{
            background: 'radial-gradient(ellipse at center, #3d0f24 0%, #2d0a1f 40%, #0f0008 100%)',
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Blooming flower */}
          <motion.div
            style={{ fontSize: '4rem', marginBottom: '1.5rem' }}
            animate={{
              scale: [0.8, 1.1, 0.95, 1.05, 1],
              rotate: [0, -5, 5, -3, 0],
            }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          >
            🌸
          </motion.div>

          {/* Title */}
          <motion.p
            style={{
              fontFamily: "'Dancing Script', cursive",
              fontSize: '1.8rem',
              color: 'var(--blush)',
              marginBottom: '1rem',
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Preparing something special…
          </motion.p>

          {/* Progress bar */}
          <motion.div
            style={{
              width: '140px',
              height: '2px',
              background: 'rgba(201,128,142,0.2)',
              borderRadius: '2px',
              overflow: 'hidden',
            }}
          >
            <motion.div
              style={{
                height: '100%',
                background: 'linear-gradient(to right, var(--rose-gold), var(--blush))',
                borderRadius: '2px',
              }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.8, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
