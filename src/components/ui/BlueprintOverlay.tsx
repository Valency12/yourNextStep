import { motion } from "framer-motion"

type BlueprintOverlayProps = {
  measurement?: string
  coordinates?: string
  projectNumber?: string
  className?: string
}

export function BlueprintOverlay({
  measurement = "12.40 m",
  coordinates = "25°41' N",
  projectNumber = "01",
  className = "",
}: BlueprintOverlayProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-10 ${className}`}
      aria-hidden
    >
      <div className="absolute inset-0 arch-grid opacity-40" />

      {/* Corner marks */}
      <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-white/45" />
      <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-white/45" />
      <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-white/45" />
      <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-white/45" />

      {/* Top measurement */}
      <motion.div
        className="absolute top-5 left-10 right-10 flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <div className="h-px flex-1 bg-white/25" />
        <span className="label-caps text-[10px] text-white/55 whitespace-nowrap">
          {measurement}
        </span>
        <div className="h-px flex-1 bg-white/25" />
      </motion.div>

      {/* Vertical annotation */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
        <div className="w-px h-12 sm:h-16 bg-white/25" />
        <span
          className="label-caps text-[10px] text-white/50 whitespace-nowrap"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {coordinates}
        </span>
        <div className="w-px h-12 sm:h-16 bg-white/25" />
      </div>

      {/* Project number */}
      <div className="absolute bottom-5 right-5 flex items-end gap-2">
        <span className="label-caps text-white/40">PROY.</span>
        <span className="font-display text-2xl md:text-3xl text-white/80 tracking-widest">
          {projectNumber}
        </span>
      </div>

      <div className="absolute inset-3 border border-white/15" />
    </div>
  )
}
