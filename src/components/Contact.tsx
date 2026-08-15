import { motion } from "motion/react"
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { profile } from "@/data/resume"
import MicroscopeIcon from "./MicroscopeIcon"

export default function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, #6d1032 0%, #b00f3d 50%, #e11d48 100%)",
        }}
      />
      <motion.div
        className="pointer-events-none absolute -right-10 -top-10 text-white/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        <MicroscopeIcon className="h-64 w-64" animated={false} />
      </motion.div>

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-200">
            Contato
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            Vamos conversar?
          </h2>
          <p className="mt-4 text-rose-100/90">
            Aberta a oportunidades de estágio, colaborações e conexões na área
            da saúde. Entre em contato pelos canais abaixo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3"
        >
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 rounded-2xl bg-white/10 p-6 text-center text-white ring-1 ring-white/20 backdrop-blur-sm transition-transform hover:scale-105 hover:bg-white/15"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crimson-600">
              <MessageCircle size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold">WhatsApp</p>
              <p className="mt-1 text-xs text-rose-100/80">{profile.phone}</p>
            </div>
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="flex flex-col items-center gap-3 rounded-2xl bg-white/10 p-6 text-center text-white ring-1 ring-white/20 backdrop-blur-sm transition-transform hover:scale-105 hover:bg-white/15"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crimson-600">
              <Mail size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold">E-mail</p>
              <p className="mt-1 break-all text-xs text-rose-100/80">{profile.email}</p>
            </div>
          </a>

          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/10 p-6 text-center text-white ring-1 ring-white/20 backdrop-blur-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-crimson-600">
              <MapPin size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold">Localização</p>
              <p className="mt-1 text-xs text-rose-100/80">Cascavel / PR</p>
            </div>
          </div>
        </motion.div>

        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          href={`https://wa.me/${profile.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-10 flex w-fit items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-crimson-700 shadow-xl shadow-crimson-900/30 transition-transform hover:scale-105 sm:text-base"
        >
          <Phone size={18} />
          Enviar mensagem no WhatsApp
        </motion.a>
      </div>
    </section>
  )
}
