import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { FeaturedProjects } from "./components/FeaturedProjects"
import { Philosophy } from "./components/Philosophy"
import { Services } from "./components/Services"
import { Process } from "./components/Process"
import { Gallery } from "./components/Gallery"
import { CTA } from "./components/CTA"
import { Footer } from "./components/Footer"
import { asset } from "./lib/asset"

function PageReveal({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1600)
    return () => window.clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-ink flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 arch-grid opacity-40" aria-hidden />
      <motion.img
        src={asset("images/logo.png")}
        alt="M+C / STUDIO"
        className="relative h-10 md:h-12 w-auto"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="mt-10 h-px w-40 bg-line overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          className="h-full bg-paper origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
      <motion.p
        className="mt-5 label-caps text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
      >
        Arquitectura
      </motion.p>
    </motion.div>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <>
      <AnimatePresence>{!ready && <PageReveal onDone={() => setReady(true)} />}</AnimatePresence>

      <div className={`min-h-screen bg-ink text-paper ${ready ? "opacity-100" : "opacity-0"}`}>
        <Header />
        <main>
          <Hero />
          <FeaturedProjects />
          <Philosophy />
          <Services />
          <Process />
          <Gallery />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  )
}
