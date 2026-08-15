import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import MicroscopeIcon from "./MicroscopeIcon"

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const start = Date.now()
    const duration = 2200

    const interval = setInterval(() => {
      const elapsed = Date.now() - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct >= 100) {
        clearInterval(interval)
        setTimeout(() => {
          setVisible(false)
          setTimeout(onComplete, 500)
        }, 350)
      }
    }, 40)

    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 30% 20%, #ff8fa3 0%, transparent 55%), radial-gradient(circle at 80% 80%, #ff5c8a 0%, transparent 50%), linear-gradient(135deg, #b00f3d 0%, #e11d48 45%, #ff6b8a 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {[...Array(14)].map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full bg-white/20 blur-sm"
                style={{
                  width: 6 + (i % 4) * 4,
                  height: 6 + (i % 4) * 4,
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.15, 0.5, 0.15],
                }}
                transition={{
                  duration: 3 + (i % 5),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.15,
                }}
              />
            ))}
          </motion.div>

          <motion.div
            className="relative z-10 flex flex-col items-center gap-6 px-6 text-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="relative flex h-32 w-32 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm ring-1 ring-white/30 sm:h-40 sm:w-40"
              animate={{ boxShadow: ["0 0 0px rgba(255,255,255,0.2)", "0 0 40px rgba(255,255,255,0.35)", "0 0 0px rgba(255,255,255,0.2)"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <MicroscopeIcon className="h-20 w-20 text-white sm:h-24 sm:w-24" />
            </motion.div>

            <div className="space-y-1">
              <p className="font-display text-lg font-semibold tracking-wide text-white sm:text-xl">
                Letícia Schulz Ferreira
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-white/70 sm:text-sm">
                carregando portfólio
              </p>
            </div>

            <div className="w-56 sm:w-72">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                <motion.div
                  className="h-full rounded-full bg-white"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: "linear" }}
                />
              </div>
              <p className="mt-2 text-xs font-medium text-white/80">{progress}%</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
