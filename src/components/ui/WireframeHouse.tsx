import { motion } from "framer-motion"

export function WireframeHouse() {
  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      <div className="absolute inset-0 arch-grid-dense opacity-60" aria-hidden />
      <div className="absolute inset-6 border border-line" aria-hidden />

      <svg
        viewBox="0 0 320 320"
        className="relative z-10 w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {/* Ground line */}
        <motion.line
          x1="28"
          y1="268"
          x2="292"
          y2="268"
          stroke="#3a3a3a"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Main volume */}
        <motion.rect
          x="72"
          y="120"
          width="176"
          height="148"
          stroke="#c4c4c4"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Cantilever upper mass */}
        <motion.rect
          x="48"
          y="72"
          width="140"
          height="72"
          stroke="#f2f2f2"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Window openings */}
        <motion.rect
          x="68"
          y="88"
          width="36"
          height="40"
          stroke="#8a8a8a"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.7 }}
        />
        <motion.rect
          x="120"
          y="88"
          width="48"
          height="40"
          stroke="#8a8a8a"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.85 }}
        />

        {/* Door */}
        <motion.rect
          x="164"
          y="196"
          width="36"
          height="72"
          stroke="#8a8a8a"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
        />

        {/* Measurement ticks */}
        <motion.line
          x1="72"
          y1="280"
          x2="248"
          y2="280"
          stroke="#b8a99a"
          strokeWidth="0.8"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.1 }}
        />
        <line x1="72" y1="276" x2="72" y2="284" stroke="#b8a99a" strokeWidth="0.8" />
        <line x1="248" y1="276" x2="248" y2="284" stroke="#b8a99a" strokeWidth="0.8" />

        {/* Vertical dimension */}
        <motion.line
          x1="36"
          y1="72"
          x2="36"
          y2="268"
          stroke="#3a3a3a"
          strokeWidth="0.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.9 }}
        />
      </svg>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 label-caps text-[10px] text-warm-dim tracking-[0.28em]">
        ESQUEMA  —  01
      </div>
    </div>
  )
}
