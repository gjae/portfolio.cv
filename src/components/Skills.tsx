import { motion } from 'motion/react';
import { Database, Code2, Zap, Server, CloudLightning, Box, Brain, Layers, BarChart3 } from 'lucide-react';

interface SkillsProps {
  isDark: boolean;
}

export default function Skills({ isDark }: SkillsProps) {
  const backendSkills = [
    { name: 'Postgresql', icon: <Database className="size-6" />, description: 'Diseño de esquemas y optimización de consultas.' },
    { name: 'Python', icon: <Code2 className="size-6" />, description: 'Automatización, APIs y procesamiento de datos.' },
    { name: 'Go', icon: <Zap className="size-6" />, description: 'Microservicios de alto rendimiento y concurrencia.' },
    { name: 'Conteinerización', icon: <Box className="size-6" />, description: 'Gestión de contenedores con Docker y orquestación.' },
    { name: 'Machine Learning', icon: <Brain className="size-6" />, description: 'Implementación de modelos predictivos y aprendizaje automático.' },
    { name: 'Ingeniería de Datos', icon: <Layers className="size-6" />, description: 'Construcción de pipelines de datos y ETLs escalables.' },
    { name: 'Ciencia de Datos', icon: <BarChart3 className="size-6" />, description: 'Análisis estadístico y visualización de datos complejos.' },
    { name: 'Infraestructura', icon: <Server className="size-6" />, description: 'Gestión de servidores y despliegue continuo.' },
    { name: 'Serverless', icon: <CloudLightning className="size-6" />, description: 'Arquitecturas escalables basadas en eventos.' },
  ];

  return (
    <section className={`min-h-screen snap-start flex items-center py-20 transition-colors duration-300 ${isDark ? 'bg-white/5' : 'bg-black/5'}`} id="habilidades">
      <div className="max-w-[960px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className={`text-3xl font-bold mb-2 transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>Habilidades Técnicas</h2>
          <p className={`transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Especializado en el desarrollo de sistemas robustos y escalables.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {backendSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all duration-300 group ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}
            >
              <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {skill.icon}
              </div>
              <h3 className={`text-lg font-bold mb-2 transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>{skill.name}</h3>
              <p className={`text-sm leading-relaxed transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
