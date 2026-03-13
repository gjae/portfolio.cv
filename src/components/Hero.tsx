import { motion } from 'motion/react';

interface HeroProps {
  isDark: boolean;
}

export default function Hero({ isDark }: HeroProps) {
  return (
    <section className="flex-1 flex flex-col items-center justify-center py-20 px-6 text-center max-w-[960px] mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8 hidden md:block"
      >
        <div
          className={`bg-center bg-no-repeat aspect-square bg-cover rounded-full h-40 w-40 ring-4 ${isDark ? 'ring-primary/40' : 'ring-primary/20'}`}
          style={{
            backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDgTjdiSSOLoiw78iccSQ83fCx3hhXhbi33JRvdfWl7rF2rY3l46uYT2MEC2NyvPq_dexrLP5zXq2PgkPfDrk_gunH_rS_UoBYprcfSOw38xERp7ngKsO5WgcMTmSXbPBW77UH4bEWfke2AhI0ZQqEWgI8XSS76Z6DwIgL4TjjWJDdq9J5N6srHRswRqPZC3ftRmp2v2VzTB2JWiBwb9I1jjdoY9SDOv5Ef8GDlKzIC6kjxKmkY0Zok5JDfiRMBeV7S9_x4DLRrb5A")`,
          }}
        />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`text-4xl md:text-5xl font-extrabold mb-4 tracking-tight transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}
      >
        Giovanny Avila
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-xl text-primary font-medium mb-2"
      >
        Backend software Engineer
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className={`text-lg mb-8 transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}
      >
        Basado en Maracaibo. Edo Zulia, Venezuela. Desarrollando soluciones tecnólogicas
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex gap-4"
      >
        <a
          href="#contacto"
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity"
        >
          Contactar
        </a>
        <a
          href="#proyectos"
          className={`px-8 py-3 rounded-xl font-bold transition-colors ${isDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-slate-800 text-white hover:bg-slate-700'}`}
        >
          Ver Proyectos
        </a>
      </motion.div>
    </section>
  );
}
