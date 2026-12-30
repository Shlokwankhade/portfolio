import { motion } from 'framer-motion'

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-xl"
    >
      <ul className="flex items-center gap-6 text-sm">
        <li>
          <a href="#hero" className="font-semibold text-white">
            Home
          </a>
        </li>
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-gray-300 transition hover:text-cyan-400"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  )
}