import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, User, Share2, Bookmark } from 'lucide-react';

interface PostDetailProps {
  isDark: boolean;
}

const posts = [
  {
    id: 1,
    title: 'El futuro del desarrollo con IA',
    content: `
      <p>La inteligencia artificial no es solo una tendencia pasajera; es una revolución fundamental en la forma en que interactuamos con la tecnología. En el ámbito del desarrollo de software, estamos viendo un cambio de paradigma sin precedentes.</p>
      <p>Herramientas como GitHub Copilot, Cursor y modelos de lenguaje avanzados están permitiendo a los desarrolladores centrarse en la arquitectura y la lógica de alto nivel, mientras que la IA se encarga de las tareas repetitivas y el código boilerplate.</p>
      <h3>¿Qué significa esto para los desarrolladores?</h3>
      <p>No significa que los programadores serán reemplazados, sino que sus habilidades evolucionarán. La capacidad de "prompt engineering", la revisión crítica de código generado por IA y la comprensión profunda de los sistemas se volverán más valiosas que nunca.</p>
      <p>En este post, exploraremos cómo integrar estas herramientas en tu flujo de trabajo diario sin perder la calidad ni la seguridad de tus aplicaciones.</p>
    `,
    date: '12 Mar, 2026',
    readTime: '5 min',
    author: 'Giovanny Avila',
    image: 'https://picsum.photos/seed/ai/1920/1080'
  },
  {
    id: 2,
    title: 'Diseño Minimalista en 2026',
    content: `
      <p>El minimalismo en el diseño digital ha evolucionado. Ya no se trata solo de espacios en blanco y tipografías sans-serif; se trata de intencionalidad y reducción de la carga cognitiva.</p>
      <p>En un mundo saturado de información, la claridad es el nuevo lujo. Las interfaces que logran comunicar más con menos elementos son las que realmente destacan y perduran en la mente del usuario.</p>
      <h3>Principios clave para este año</h3>
      <ul>
        <li>Jerarquía visual extrema.</li>
        <li>Micro-interacciones sutiles pero significativas.</li>
        <li>Uso audaz del color como elemento funcional, no solo decorativo.</li>
      </ul>
    `,
    date: '10 Mar, 2026',
    readTime: '4 min',
    author: 'Giovanny Avila',
    image: 'https://picsum.photos/seed/design/1920/1080'
  },
  {
    id: 3,
    title: 'Optimizando el rendimiento en React 19',
    content: `
      <p>React 19 trae consigo mejoras significativas en el compilador y en la forma en que manejamos el estado y los efectos. La optimización ya no es una tarea manual tediosa, sino una parte integral del framework.</p>
      <p>Desde el uso de 'use' para manejar promesas hasta las mejoras en las Server Actions, hay mucho que aprender para sacar el máximo provecho a esta versión.</p>
    `,
    date: '05 Mar, 2026',
    readTime: '7 min',
    author: 'Giovanny Avila',
    image: 'https://picsum.photos/seed/react/1920/1080'
  }
];

export default function PostDetail({ isDark }: PostDetailProps) {
  const { id } = useParams();
  const post = posts.find(p => p.id === Number(id));

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post no encontrado</h1>
          <Link to="/portfolio.cv/blog" className="text-primary hover:underline">Volver al blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 font-roboto ${isDark ? 'bg-black text-slate-400' : 'bg-cream text-slate-900'}`}>
      {/* Background Container (35% height) */}
      <div className="h-[35vh] w-full relative overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="absolute top-8 left-8 z-20">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors font-medium bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
          >
            <ArrowLeft size={16} /> Volver al Blog
          </Link>
        </div>
      </div>

      {/* Foreground Container (100% width mobile, 90% desktop, 15% overlap) */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`relative z-10 w-full md:w-[90%] mx-auto -mt-[15vh] mb-20 shadow-sm rounded-none md:rounded-3xl overflow-hidden transition-colors duration-300 ${isDark ? 'bg-slate-900 border-y md:border border-white/5' : 'bg-white border-y md:border border-slate-100'}`}
      >
        <div className="p-6 md:p-16 lg:p-20">
          <header className="mb-12">
            <div className="flex items-center gap-6 text-sm text-primary font-medium mb-6">
              <span className="flex items-center gap-2"><Calendar size={16} /> {post.date}</span>
              <span className="flex items-center gap-2"><Clock size={16} /> {post.readTime} de lectura</span>
            </div>
            
            <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {post.title}
            </h1>
            
            <div className="flex items-center justify-between py-6 border-y border-slate-100 dark:border-white/5">
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  <User size={24} />
                </div>
                <div>
                  <p className={`font-bold transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>{post.author}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Autor Principal</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <button className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`}>
                  <Share2 size={20} />
                </button>
                <button className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`}>
                  <Bookmark size={20} />
                </button>
              </div>
            </div>
          </header>

          <div 
            className={`prose prose-lg max-w-none transition-colors duration-300 ${isDark ? 'prose-invert text-slate-400' : 'text-slate-700'}`}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </motion.div>
    </div>
  );
}
