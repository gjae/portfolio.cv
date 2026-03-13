import { Linkedin, Github, Moon, Sun } from 'lucide-react';

interface SocialNavbarProps {
  isDark: boolean;
  toggleDark: () => void;
}

export default function SocialNavbar({ isDark, toggleDark }: SocialNavbarProps) {
  const socials = [
    { icon: <Linkedin size={18} />, href: "https://linkedin.com/in/giovanny-avila", label: "LinkedIn" },
    { icon: <Github size={18} />, href: "https://github.com/giovanny-avila", label: "GitHub" },
  ];

  return (
    <nav className={`sticky top-0 z-30 w-full backdrop-blur-md border-b h-16 flex items-center justify-between px-6 md:px-12 transition-colors duration-300 ${isDark ? 'bg-black/90 border-white/10' : 'bg-cream/90 border-black/5'}`}>
      <div className="flex items-center gap-6">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center gap-2 transition-all duration-300 ${isDark ? 'text-slate-400 hover:text-primary' : 'text-slate-500 hover:text-primary'}`}
            aria-label={social.label}
          >
            <div className={`p-2 rounded-full transition-colors ${isDark ? 'bg-white/5 group-hover:bg-primary/20' : 'bg-black/5 group-hover:bg-primary/10'}`}>
              {social.icon}
            </div>
            <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">
              {social.label}
            </span>
          </a>
        ))}
      </div>

      <button
        onClick={toggleDark}
        className={`p-2 rounded-full transition-all duration-300 ${isDark ? 'bg-white/5 text-yellow-400 hover:bg-white/10' : 'bg-black/5 text-slate-600 hover:bg-black/10'}`}
        aria-label="Toggle dark mode"
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </nav>
  );
}
