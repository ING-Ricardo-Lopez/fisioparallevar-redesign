import { LINKS } from "@/lib/site";

const SOCIAL = [
  { label: "Instagram", href: LINKS.instagram },
  { label: "Facebook", href: LINKS.facebook },
  { label: "WhatsApp", href: LINKS.whatsapp },
];

export default function Footer() {
  return (
    <footer className="on-dark bg-ink py-12 text-lilac">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="display text-3xl text-white">fisioparallevar</p>
          <p className="mt-2">Academia online de estética reductiva.</p>
        </div>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {SOCIAL.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-white underline-offset-4 hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap mt-10">
        <p className="border-t border-white/20 pt-6 text-sm leading-relaxed">
          © {new Date().getFullYear()} Fisioparallevar. Todos los derechos reservados. Este sitio no forma parte
          de Facebook ni cuenta con su respaldo. FACEBOOK es una marca registrada de FACEBOOK, Inc.
        </p>
      </div>
    </footer>
  );
}
