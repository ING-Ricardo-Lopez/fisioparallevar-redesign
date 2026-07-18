import {
  InstagramLogo,
  FacebookLogo,
} from "./Icons";

const FOOTER_LINKS = [
  {
    label: "Cursos",
    href: "#cursos",
  },
  {
    label: "Sobre Abril",
    href: "#about",
  },
  {
    label: "Testimonios",
    href: "#testimonios",
  },
  {
    label: "Contacto",
    href: "#contacto",
  },
];

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/esculpiendo.cuerpos.academy/",
    icon: InstagramLogo,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/fisioparallevar/",
    icon: FacebookLogo,
  },
];

export default function Footer() {
  return (
    <footer className="bg-surface-alt border-t border-border">
      <div className="container-section py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="text-sm font-semibold tracking-tight text-ink">
              FISIOPARALLEVAR
            </span>
            <p className="text-xs text-ink-muted mt-2 leading-relaxed max-w-sm">
              Academia de estética reductiva líder en el mundo digital. 
              Transformando vidas y negocios desde Fisioparallevar.
            </p>
          </div>

          {/* Links */}
          <div>
            <span className="text-xs font-semibold text-ink-muted uppercase tracking-widest block mb-4">
              Navegación
            </span>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <span className="text-xs font-semibold text-ink-muted uppercase tracking-widest block mb-4">
              Redes
            </span>
            <div className="flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-ink-muted hover:text-ink hover:border-ink-muted transition-all duration-300"
                  aria-label={s.label}
                >
                  <s.icon size={16}  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-[11px] text-ink-dim">
            &copy; {new Date().getFullYear()} Fisioparallevar. Todos los derechos reservados.
          </p>
          <p className="text-[10px] text-ink-dim leading-relaxed max-w-xl">
            Este sitio no es parte del sitio web de Facebook o Facebook, Inc. 
            Además, este sitio no está respaldado por Facebook de ninguna manera. 
            FACEBOOK es una marca registrada de FACEBOOK, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
