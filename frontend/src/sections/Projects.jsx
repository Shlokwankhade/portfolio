import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'Project One',
    tech: ['React', 'Three.js', 'Node.js'],
    description: 'An immersive 3D experience.',
  },
  {
    id: 2,
    title: 'Project Two',
    tech: ['Next.js', 'Tailwind', 'MongoDB'],
    description: 'A full-stack SaaS dashboard.',
  },
  {
    id: 3,
    title: 'Project Three',
    tech: ['TypeScript', 'Express', 'PostgreSQL'],
    description: 'A real-time analytics platform.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12 text-center text-4xl font-bold"
      >
        Projects
      </motion.h2>
      <div className="grid gap-8 md:grid-cols-3">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
            className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition"
          >
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-gray-400">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}