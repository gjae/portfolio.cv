import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

interface EducationProps {
  isDark: boolean;
}

export default function Education({ isDark }: EducationProps) {
  const education = [
    {
      degree: 'Licenciatura en Computación / Ciencias de la Computación',
      institution: 'Universidad del Zulia',
      location: 'Maracaibo, Venezuela',
      year: '2027 (En curso)',
      current: true
    },
    {
      degree: 'Ingeniero en Informática',
      institution: 'UPTMA',
      location: 'Maracaibo, Venezuela',
      year: '2023',
      current: false
    }
  ];

  return (
    <section className="min-h-screen snap-start flex items-center py-20" id="formacion">
      <div className="max-w-[960px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className={`text-3xl font-bold mb-2 transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>Formación Académica</h2>
          <p className={`transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Mi trayectoria educativa y certificaciones profesionales.</p>
        </motion.div>

        <div className="space-y-8">
          {education.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative pl-8 border-l-2 transition-colors group ${isDark ? 'border-primary/40 hover:border-primary' : 'border-primary/20 hover:border-primary'}`}
            >
              <div className={`absolute -left-[9px] top-0 size-4 rounded-full border-2 border-primary group-hover:bg-primary transition-colors ${isDark ? 'bg-black' : 'bg-cream'}`} />
              
              <div className={`p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all duration-300 ${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-black/5'}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <GraduationCap size={20} />
                    </div>
                    <h3 className={`text-xl font-bold transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>{item.degree}</h3>
                  </div>
                  {item.current && (
                    <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full self-start md:self-center ${isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-500/10 text-emerald-600'}`}>
                      En curso
                    </span>
                  )}
                </div>

                <div className={`flex flex-wrap gap-6 text-sm transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary/60" />
                    <span>{item.institution}, {item.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-primary/60" />
                    <span>{item.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
