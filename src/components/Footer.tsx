import { profile } from "@/data/resume"

export default function Footer() {
  return (
    <footer className="bg-rose-950 py-8 text-center text-rose-200/70">
      <div className="section-container">
        <p className="font-display text-sm font-semibold text-white">
          {profile.name}
        </p>
        <p className="mt-1 text-xs">
          © {new Date().getFullYear()} · Feito com dedicação à Biomedicina e à Hematologia Clínica
        </p>
      </div>
    </footer>
  )
}
