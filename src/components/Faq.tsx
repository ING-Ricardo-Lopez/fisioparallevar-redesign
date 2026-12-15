import { LINKS } from "@/lib/site";
import { Plus } from "./Icons";

const QUESTIONS = [
  {
    q: "¿Necesito experiencia previa?",
    a: "No. Los cursos empiezan desde cero. Los toman esteticistas, fisioterapeutas, kinesiólogos, nutricionistas, masajistas y terapeutas, y también personas que quieren iniciar en el oficio.",
  },
  {
    q: "¿Tengo que conectarme a una hora fija?",
    a: "No. Las clases están grabadas y las ves en el horario que tengas disponible, desde la web o la app de Hotmart. Puedes repetirlas las veces que quieras.",
  },
  {
    q: "¿Cuánto dura un curso y cuánto tiempo tengo acceso?",
    a: "Según el curso, son entre 3 y 20 horas de clase. Tienes acceso al menos 5 años, con las actualizaciones incluidas.",
  },
  {
    q: "¿Recibo un certificado?",
    a: "Sí. Cada capacitación entrega un certificado curricular con aval de la AMMCO, la Asociación Mexicana de Medicina Complementaria.",
  },
  {
    q: "¿Y si el curso no es lo que esperaba?",
    a: "Tienes 7 días de garantía desde la compra. Pides la devolución y la gestiona Hotmart, que es quien procesa el pago.",
  },
  {
    q: "¿Cómo puedo pagar?",
    a: "Con tarjeta de crédito, débito o PayPal desde cualquier país. En algunos también en efectivo: Oxxo en México, Baloto en Colombia, Sencillito en Chile y PagoEfectivo en Perú.",
  },
  {
    q: "¿A quién le pregunto si me atoro en una maniobra?",
    a: "Puedes preguntar dentro de cada clase. A los 8 días de inscribirte entras también al grupo privado de alumnas, donde se responden dudas a diario.",
  },
];

export default function Faq() {
  return (
    <section id="dudas" aria-labelledby="dudas-titulo" className="py-20 md:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <h2 id="dudas-titulo" className="display text-[clamp(2.5rem,10vw,4.6rem)]">
            Antes de inscribirte
          </h2>
          <p className="mt-5 max-w-[24rem] leading-relaxed">
            ¿Tu duda no está aquí?{" "}
            <a
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-violet underline underline-offset-4 hover:text-ink"
            >
              Escríbenos por WhatsApp
            </a>
            .
          </p>
        </div>

        <div className="border-b border-ink/20">
          {QUESTIONS.map((item) => (
            <details key={item.q} name="dudas" className="faq border-t border-ink/20">
              <summary className="flex items-center justify-between gap-6 py-5 text-xl leading-snug font-bold">
                {item.q}
                <span className="faq-mark">
                  <Plus />
                </span>
              </summary>
              <p className="max-w-[40rem] pb-6 text-lg leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
