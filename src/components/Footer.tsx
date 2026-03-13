interface FooterProps {
  isDark: boolean;
}

export default function Footer({ isDark }: FooterProps) {
  return (
    <footer className={`py-10 border-t text-center transition-colors duration-300 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
      <p className={`text-sm transition-colors duration-300 ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
        © {new Date().getFullYear()} Giovanny Avila. Diseñado con simplicidad.
      </p>
    </footer>
  );
}
