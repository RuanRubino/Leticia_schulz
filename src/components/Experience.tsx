import { motion } from "motion/react"
import { Briefcase } from "lucide-react"
import { experience } from "@/data/resume"

export default function Experience() {
  return (
    <section id="experiencia" className="relative py-20 sm:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-500">
            Trajetória
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-rose-950 sm:text-4xl">
            Experiência profissional
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-2xl">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-rose-300 via-rose-400 to-crimson-600 sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative flex items-start gap-5 sm:w-1/2 ${
                  i % 2 === 0
                    ? "sm:pr-10 sm:text-right sm:ml-0"
                    : "sm:pl-10 sm:ml-auto sm:flex-row-reverse sm:text-left"
                }`}
              >
                <span
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-crimson-600 text-white shadow-md shadow-rose-300/60 sm:absolute sm:top-0 ${
                    i % 2 === 0 ? "sm:-right-4" : "sm:-left-4"
                  }`}
                >
                  <Briefcase size={14} />
                </span>

                <div className="rounded-2xl border border-rose-100 bg-white/80 p-5 shadow-sm shadow-rose-200/40 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-crimson-600">
                    {item.period}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-rose-950">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-rose-500">{item.place}</p>
                  <p className="mt-2 text-sm leading-relaxed text-rose-900/60">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
