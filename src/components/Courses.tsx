import { motion } from "motion/react"
import { Award } from "lucide-react"
import { courses } from "@/data/resume"

export default function Courses() {
  return (
    <section id="cursos" className="relative py-20 sm:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-rose-500">
            Cursos e certificações
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-rose-950 sm:text-4xl">
            Investindo em atualização constante
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-rose-100 bg-white/80 p-5 shadow-sm shadow-rose-200/40 backdrop-blur-sm transition-shadow hover:shadow-lg hover:shadow-rose-300/40"
            >
              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-rose-100/70 transition-transform group-hover:scale-125" />
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-crimson-600 text-white">
                <Award size={18} />
              </span>
              <h3 className="relative mt-4 font-display text-base font-semibold leading-snug text-rose-950">
                {course.title}
              </h3>
              <p className="relative mt-1.5 text-sm text-rose-900/60">{course.author}</p>
              {course.hours && (
                <span className="relative mt-3 inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-crimson-700">
                  {course.hours}
                  {course.year ? ` · ${course.year}` : ""}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
