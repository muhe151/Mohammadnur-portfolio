import { motion } from 'framer-motion'

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#06070f]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.1, duration: 0.4 }}
      onAnimationComplete={() => {}}
    >
      <div className="text-center">
        <motion.div
          className="mx-auto mb-6 h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-400 to-cyan-400"
          animate={{ rotate: 360, borderRadius: ['30%','50%','30%'] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        />
        <p className="font-display text-sm tracking-[0.3em] text-white/70">LOADING</p>
      </div>
    </motion.div>
  )
}