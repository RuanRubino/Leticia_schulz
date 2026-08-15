import { motion } from "motion/react"
import { GraduationCap } from "lucide-react"
import { education } from "@/data/resume"
import microPhoto from "@/assets/lehmicro.jpeg"

export default function Education() {
  return (
    <section id="formacao" className="relative py-20 sm:py-28">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 90% 10%, #ffe0e6 0%, transparent 45%), radial-gradient(circle at 5% 90%, #ffd3dd 0%, transparent 40%)",
        }}
      />
      <div className="section-container grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-500">
            Formação
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-rose-950 sm:text-4xl">
            Base acadêmica sólida
          </h2>
          <p className="mt-4 max-w-md text-rose-900/70">
            Formação voltada para diagnóstico clínico e prática laboratorial,
            com foco crescente em Hematologia Clínica.
          </p>

          <div className="mt-8 space-y-5">
            {education.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-2xl border border-rose-100 bg-white/80 p-5 shadow-sm shadow-rose-200/40 backdrop-blur-sm"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-crimson-600 text-white">
                  <GraduationCap size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-rose-950">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-rose-500">{item.place}</p>
                  <span className="mt-1 inline-block rounded-full bg-rose-100 px-3 py-0.5 text-xs font-semibold text-crimson-700">
                    {item.period}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex justify-center"
        >
          <div className="relative h-[360px] w-[300px] overflow-hidden rounded-[2rem] shadow-2xl shadow-rose-300/50 sm:h-[420px] sm:w-[340px]">
            <img src={microPhoto} alt="Letícia em laboratório" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-crimson-900/30 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
