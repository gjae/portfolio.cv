import { Mail, MapPin, Globe, Users, Share2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactProps {
  isDark: boolean;
}

export default function Contact({ isDark }: ContactProps) {
  return (
    <section className="flex-1 flex items-center py-20" id="contacto">
      <div className="max-w-[960px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-3xl font-bold mb-6 transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>Hablemos</h2>
            <p className={`mb-8 text-lg transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              ¿Tienes un proyecto en mente o simplemente quieres saludar? No dudes en escribirme.
            </p>
            <div className="space-y-4">
              <div className={`flex items-center gap-3 transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <Mail size={20} className="text-primary" />
                <span>hola@tunombre.com</span>
              </div>
              <div className={`flex items-center gap-3 transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                <MapPin size={20} className="text-primary" />
                <span>Madrid, España</span>
              </div>
            </div>

            <div className="flex gap-4 mt-10">
              {[Globe, Users, Share2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isDark ? 'bg-white/5 text-slate-400 hover:bg-primary hover:text-white' : 'bg-slate-200 text-slate-600 hover:bg-primary hover:text-white'}`}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Nombre</label>
              <input
                type="text"
                placeholder="Tu nombre"
                className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 ${isDark ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Email</label>
              <input
                type="email"
                placeholder="tu@email.com"
                className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 ${isDark ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'}`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Mensaje</label>
              <textarea
                placeholder="Cuéntame sobre tu proyecto"
                rows={4}
                className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all duration-300 resize-none ${isDark ? 'bg-white/5 border-white/10 text-white placeholder:text-slate-500' : 'bg-white border-slate-200 text-slate-900 placeholder:text-slate-400'}`}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity active:scale-[0.98]"
            >
              Enviar mensaje
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
