import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#formacao", label: "Formação" },
  { href: "#cursos", label: "Cursos" },
  { href: "#contato", label: "Contato" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/80 shadow-sm shadow-rose-200/50 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="section-container flex h-16 items-center justify-between sm:h-20">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-crimson-700 sm:text-xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-crimson-600 text-sm font-bold text-white shadow-md shadow-rose-300/50">
            LS
          </span>
          <span className={cn(scrolled ? "text-crimson-700" : "text-crimson-700")}>Letícia Schulz</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-rose-900/70 transition-colors hover:text-crimson-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="rounded-full bg-gradient-to-r from-rose-500 to-crimson-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-rose-300/60 transition-transform hover:scale-105"
          >
            Fale comigo
          </a>
        </nav>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-crimson-700 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="flex flex-col gap-1 border-t border-rose-100 bg-white/95 px-6 pb-4 backdrop-blur-md md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 text-sm font-medium text-rose-900/80 hover:bg-rose-50 hover:text-crimson-600"
            >
              {link.label}
            </a>
          ))}
        </motion.nav>
      )}
    </motion.header>
  )
}
