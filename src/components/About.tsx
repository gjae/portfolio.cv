import { motion } from 'motion/react';

interface AboutProps {
  isDark: boolean;
}

export default function About({ isDark }: AboutProps) {
  return (
    <section className="min-h-screen snap-start flex items-center py-20" id="sobre-mi">
      <div className="max-w-[960px] mx-auto px-6">
        <div className="flex flex-col gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className={`text-3xl font-bold mb-6 transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>Sobre mí</h2>
            <p className={`text-lg leading-relaxed mb-6 transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Con una sólida base en ingeniería de software, me especializo en el desarrollo de sistemas backend eficientes y escalables. Mi enfoque se centra en la creación de arquitecturas robustas que soporten el crecimiento y la complejidad de las aplicaciones modernas.
            </p>
            <p className={`text-lg leading-relaxed mb-6 transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              He trabajado diseñando e implementando soluciones tecnológicas que optimizan procesos y mejoran el rendimiento del sistema, siempre priorizando la seguridad y la mantenibilidad del código.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
