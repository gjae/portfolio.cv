import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BlogProps {
  isDark: boolean;
}

const posts = [
  {
    id: 1,
    title: 'El futuro del desarrollo con IA',
    excerpt: 'Cómo las herramientas generativas están cambiando la forma en que escribimos código y diseñamos interfaces.',
    date: '12 Mar, 2026',
    readTime: '5 min',
    author: 'Giovanny Avila',
    image: 'https://picsum.photos/seed/ai/800/400'
  },
  {
    id: 2,
    title: 'Diseño Minimalista en 2026',
    excerpt: 'Menos es más. Explorando las tendencias de diseño que priorizan la claridad y la función sobre el ruido visual.',
    date: '10 Mar, 2026',
    readTime: '4 min',
    author: 'Giovanny Avila',
    image: 'https://picsum.photos/seed/design/800/400'
  },
  {
    id: 3,
    title: 'Optimizando el rendimiento en React 19',
    excerpt: 'Nuevas características y mejores prácticas para mantener tus aplicaciones rápidas y eficientes.',
    date: '05 Mar, 2026',
    readTime: '7 min',
    author: 'Giovanny Avila',
    image: 'https://picsum.photos/seed/react/800/400'
  }
];

export default function Blog({ isDark }: BlogProps) {
  return (
    <div className={`min-h-screen transition-colors duration-300 font-roboto ${isDark ? 'bg-black text-slate-400' : 'bg-cream text-slate-900'}`}>
      <div className="max-w-[800px] mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <Link 
            to="/portfolio.cv/" 
            className="inline-flex items-center gap-2 text-primary hover:underline mb-8 font-medium"
          >
            <ArrowLeft size={16} /> Volver al Portafolio
          </Link>
          
          <h1 className={`text-5xl font-bold mb-4 transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Mi Blog
          </h1>
          <p className={`text-lg transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Pensamientos sobre tecnología, diseño y desarrollo.
          </p>
        </motion.div>

        <div className="grid gap-16">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`group border-b pb-12 transition-colors duration-300 ${isDark ? 'border-white/10' : 'border-slate-200'}`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 text-sm text-primary font-medium">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} /> {post.readTime}</span>
                </div>
                
                <Link to={`/blog/${post.id}`}>
                  <h3 className={`text-2xl font-bold group-hover:text-primary transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {post.title}
                  </h3>
                </Link>
                
                <p className={`text-base leading-relaxed mb-4 line-clamp-3 transition-colors duration-300 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="size-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <User size={12} />
                  </div>
                  <span className="text-sm font-medium">{post.author}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
