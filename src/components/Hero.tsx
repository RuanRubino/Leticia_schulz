import { motion } from "motion/react"
import { ArrowRight, Download, MapPin } from "lucide-react"
import heroPhoto from "@/assets/lehselfie.jpeg"
import MicroscopeIcon from "./MicroscopeIcon"
import { profile } from "@/data/resume"

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(circle at 15% 10%, #ffe3e9 0%, transparent 45%), radial-gradient(circle at 85% 0%, #ffd0dc 0%, transparent 40%), linear-gradient(180deg, #fff8f9 0%, #fff1f4 100%)",
        }}
      />

      <motion.div
        className="pointer-events-none absolute -left-16 top-24 h-64 w-64 rounded-full bg-rose-200/40 blur-3xl sm:h-80 sm:w-80"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -right-10 bottom-10 h-72 w-72 rounded-full bg-crimson-200/40 blur-3xl sm:h-96 sm:w-96"
        animate={{ y: [0, 24, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-rose-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-crimson-700 sm:text-sm">
            <MapPin size={14} /> Cascavel / PR
          </span>

          <h1 className="mt-5 font-display text-4xl font-bold leading-tight text-rose-950 sm:text-5xl lg:text-6xl">
            Olá, eu sou <span className="text-gradient">{profile.name}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-crimson-600 sm:text-xl">
            {profile.role} · {profile.focus}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-rose-900/70 sm:text-lg">
            Unindo cuidado técnico e excelência diagnóstica, com foco em rotina
            laboratorial, rigor metodológico e atendimento humanizado ao paciente.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-crimson-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-300/60 transition-transform hover:scale-105 sm:text-base"
            >
              Entrar em contato
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/docs/curriculo-leticia-schulz-ferreira.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border-2 border-rose-300 bg-white/70 px-6 py-3.5 text-sm font-semibold text-crimson-700 backdrop-blur-sm transition-colors hover:bg-white sm:text-base"
            >
              <Download size={18} />
              Baixar currículo
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-8">
            <div>
              <p className="font-display text-3xl font-bold text-crimson-700">420h+</p>
              <p className="text-sm text-rose-900/60">de estágio supervisionado</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-crimson-700">8º</p>
              <p className="text-sm text-rose-900/60">período de Biomedicina</p>
            </div>
            <div>
              <p className="font-display text-3xl font-bold text-crimson-700">B+</p>
              <p className="text-sm text-rose-900/60">inglês certificado Oxford</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative">
            <motion.div
              className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-rose-300 via-rose-400 to-crimson-600 opacity-80 blur-md"
              animate={{ opacity: [0.6, 0.9, 0.6] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative h-[340px] w-[270px] overflow-hidden rounded-[2.5rem] border-4 border-white shadow-2xl shadow-rose-400/40 sm:h-[420px] sm:w-[330px]">
              <img
                src={heroPhoto}
                alt={profile.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-crimson-900/30 via-transparent to-transparent" />
            </div>

            <motion.div
              className="absolute -left-8 -top-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-xl shadow-rose-300/50 sm:-left-10 sm:h-24 sm:w-24"
              animate={{ y: [0, -12, 0], rotate: [-4, 4, -4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <MicroscopeIcon className="h-12 w-12 sm:h-14 sm:w-14" animated={false} />
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -right-4 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-rose-300/50 sm:-right-8"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-xs font-semibold text-rose-900/60">Foco</p>
              <p className="font-display text-sm font-bold text-crimson-700">
                Hematologia Clínica
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
