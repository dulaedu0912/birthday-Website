import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function SectionDivider({ emoji = '🌸' }: { emoji?: string }) {
  const { ref, inView } = useInView({ threshold: 0.5 });

  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center py-5 px-6"
      style={{
        background: 'transparent',
        overflow: 'hidden',
      }}
    >
      <motion.div
        className="flex items-center gap-4 w-full max-w-sm"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={inView ? { opacity: 1, scaleX: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          style={{
            flex: 1,
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(201,128,142,0.35))',
          }}
        />
        <motion.span
          style={{ fontSize: '1rem', flexShrink: 0 }}
          animate={inView ? { rotate: [0, 360] } : {}}
          transition={{ duration: 1.5, delay: 0.3 }}
        >
          {emoji}
        </motion.span>
        <div
          style={{
            flex: 1,
            height: '1px',
            background: 'linear-gradient(to left, transparent, rgba(201,128,142,0.35))',
          }}
        />
      </motion.div>
    </div>
  );
}
