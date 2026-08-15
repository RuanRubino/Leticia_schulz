import { motion } from "motion/react"

interface MicroscopeIconProps {
  className?: string
  animated?: boolean
}

export default function MicroscopeIcon({ className, animated = true }: MicroscopeIconProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <motion.ellipse
        cx="100"
        cy="176"
        rx="56"
        ry="8"
        fill="url(#baseShadow)"
        animate={animated ? { opacity: [0.5, 0.9, 0.5], scaleX: [1, 1.08, 1] } : undefined}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <rect x="56" y="164" width="88" height="10" rx="4" fill="currentColor" opacity="0.9" />
      <rect x="90" y="120" width="10" height="46" rx="3" fill="currentColor" opacity="0.9" />

      <motion.path
        d="M95 120 C60 120 46 95 60 66 C70 46 96 40 96 40"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
        initial={animated ? { pathLength: 0, opacity: 0 } : undefined}
        animate={animated ? { pathLength: 1, opacity: 1 } : undefined}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />

      <motion.g
        animate={animated ? { y: [0, -4, 0] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="86" y="26" width="20" height="34" rx="6" fill="currentColor" />
        <rect x="80" y="18" width="32" height="12" rx="6" fill="currentColor" />
        <circle cx="96" cy="24" r="5" fill="white" opacity="0.85" />
      </motion.g>

      <rect x="54" y="98" width="30" height="8" rx="3" fill="currentColor" opacity="0.75" />
      <circle cx="52" cy="102" r="6" fill="currentColor" opacity="0.75" />

      <motion.g
        initial={animated ? { opacity: 0, scale: 0.6 } : undefined}
        animate={
          animated
            ? { opacity: 1, scale: 1, rotate: [0, 6, -6, 0] }
            : undefined
        }
        transition={{
          opacity: { duration: 0.6, delay: 0.4 },
          scale: { duration: 0.6, delay: 0.4 },
          rotate: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 },
        }}
        style={{ transformOrigin: "128px 130px" }}
      >
        <rect x="118" y="118" width="20" height="26" rx="4" fill="currentColor" opacity="0.85" />
        <circle cx="128" cy="150" r="14" fill="none" stroke="currentColor" strokeWidth="6" />
      </motion.g>

      {animated && (
        <motion.circle
          cx="128"
          cy="150"
          r="4"
          fill="currentColor"
          animate={{ opacity: [0, 1, 0], scale: [0.6, 1.4, 0.6] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
        />
      )}

      <defs>
        <radialGradient id="baseShadow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}
