import { motion } from "motion/react"
import {
  Users,
  Languages,
  Handshake,
  Sparkles,
  MessageCircle,
  Crown,
} from "lucide-react"
import MarqueeAlongSvgPath from "./MarqueeAlongSvgPath"

const skillItems = [
  { label: "Liderança", icon: Crown },
  { label: "Trabalho em equipe", icon: Users },
  { label: "Fluência em inglês", icon: Languages },
  { label: "Atendimento ao público", icon: Handshake },
  { label: "Criatividade", icon: Sparkles },
  { label: "Interatividade", icon: MessageCircle },
]

const WAVE_PATH =
  "M -50,110 C 130,10 280,210 460,110 C 640,10 790,210 970,110 C 1150,10 1300,210 1470,110"

export default function SkillsMarquee() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #9f1239 0%, #e11d48 55%, #fb7185 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:26px_26px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="section-container mb-6 text-center sm:mb-10"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-100">
          Habilidades
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          Competências em movimento
        </h2>
      </motion.div>

      <div className="h-[220px] w-full sm:h-[260px]">
        <MarqueeAlongSvgPath
          path={WAVE_PATH}
          viewBox="0 0 1420 220"
          width="100%"
          height="100%"
          baseVelocity={2.2}
          repeat={2}
          slowdownOnHover
          responsive
          className="h-full w-full"
        >
          {skillItems.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-sm font-semibold text-crimson-700 shadow-xl shadow-crimson-900/30"
            >
              <Icon size={16} className="text-rose-500" />
              {label}
            </div>
          ))}
        </MarqueeAlongSvgPath>
      </div>
    </section>
  )
}
