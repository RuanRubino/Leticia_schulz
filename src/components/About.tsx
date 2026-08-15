import { motion } from "motion/react"
import { Heart, Microscope, Users } from "lucide-react"
import aboutPhoto from "@/assets/lehmicro2.jpeg"
import { profile } from "@/data/resume"

const highlights = [
  {
    icon: Microscope,
    title: "Rotina laboratorial",
    text: "Rigor metodológico e domínio de técnicas de bancada em ambiente de laboratório clínico.",
  },
  {
    icon: Heart,
    title: "Cuidado humanizado",
    text: "Ambiente seguro, empático e acolhedor na assistência e no atendimento ao paciente.",
  },
  {
    icon: Users,
    title: "Trabalho em equipe",
    text: "Boas relações interpessoais e forte capacidade de adaptação a rotinas de trabalho.",
  },
]

export default function About() {
  return (
    <section id="sobre" className="relative py-20 sm:py-28">
      <div className="section-container grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative order-2 flex justify-center lg:order-1"
        >
          <div className="relative h-[380px] w-[300px] overflow-hidden rounded-[2rem] shadow-2xl shadow-rose-300/50 sm:h-[440px] sm:w-[360px]">
            <img src={aboutPhoto} alt="Letícia no laboratório" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-crimson-900/40 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl bg-white/90 px-5 py-4 text-center shadow-xl shadow-rose-300/40 backdrop-blur-sm">
            <p className="font-display text-sm font-semibold text-crimson-700">
              "Unindo cuidado técnico à excelência do diagnóstico"
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="order-1 lg:order-2"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-500">
            Sobre mim
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-rose-950 sm:text-4xl">
            Ciência, empatia e{" "}
            <span className="text-gradient">atenção aos detalhes</span>
          </h2>
          <p className="mt-5 leading-relaxed text-rose-900/70">{profile.about}</p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-rose-100 bg-white/70 p-4 shadow-sm shadow-rose-200/40 backdrop-blur-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-crimson-600 text-white">
                  <Icon size={18} />
                </span>
                <p className="mt-3 text-sm font-semibold text-rose-950">{title}</p>
                <p className="mt-1 text-xs leading-relaxed text-rose-900/60">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
