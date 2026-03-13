import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const projects = [
  {
    title: 'E-commerce Dashboard',
    description: 'Panel de administración con análisis en tiempo real y gestión de inventario.',
    image: 'https://picsum.photos/seed/dashboard/800/450',
  },
  {
    title: 'HealthTech App',
    description: 'Aplicación móvil diseñada para el seguimiento de rutinas de bienestar.',
    image: 'https://picsum.photos/seed/health/800/450',
  },
  {
    title: 'Finanzas Pro',
    description: 'Landing page para una plataforma de criptoactivos enfocada en seguridad.',
    image: 'https://picsum.photos/seed/finance/800/450',
  },
  {
    title: 'Portfolio Portfolio',
    description: 'Diseño de portafolio interactivo para creativos independientes.',
    image: 'https://picsum.photos/seed/portfolio/800/450',
  },
];

interface ProjectsProps {
  isDark: boolean;
}

export default function Projects({ isDark }: ProjectsProps) {
  return (
    <section className="min-h-screen snap-start flex items-center py-20 px-6" id="proyectos">
      <div className="max-w-[960px] mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className={`text-3xl font-bold transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>Proyectos</h2>
            <p className={`transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Una selección de mis trabajos recientes</p>
          </div>
          <a href="#" className="text-primary font-semibold flex items-center gap-1 hover:underline group">
            Ver todos <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className={`aspect-video rounded-xl mb-4 overflow-hidden relative border transition-all duration-300 ${isDark ? 'bg-white/5 border-white/10' : 'bg-slate-200 border-slate-200'}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                   <span className="text-white font-bold flex items-center gap-2">
                     Ver detalles <ArrowRight size={16} />
                   </span>
                </div>
              </div>
              <h3 className={`text-xl font-bold group-hover:text-primary transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {project.title}
              </h3>
              <p className={`text-sm transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{project.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
