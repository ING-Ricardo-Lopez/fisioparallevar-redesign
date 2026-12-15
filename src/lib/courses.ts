export type Course = {
  id: string;
  /** What the visitor needs today; used as the finder option. */
  need: string;
  title: string;
  summary: string;
  length?: string;
  includes: string[];
  note?: string;
  cover: string;
  href: string;
};

// Contents taken from the academy's own course pages.
export const COURSES: Course[] = [
  {
    id: "drenaje",
    need: "Trabajar solo con mis manos",
    title: "Drenaje Linfático Brasileño",
    summary:
      "Técnica manual para drenar y moldear, sin aparatos ni maderas. Es un buen punto de partida si todavía no tienes equipo.",
    length: "Más de 4 horas de clase",
    includes: [
      "Drenaje en abdomen, brazos y piernas",
      "Cómo reconocer y valorar los tipos de grasa",
      "Cierre de costillas y técnica brasileña en rostro",
      "Una clase sobre cuánto cobrar",
      "Ficha clínica y consentimiento informado en PDF",
    ],
    cover: "DRENAJE-LINFATICO-BRASILENO-scaled.png",
    href: "https://go.hotmart.com/K74540500I",
  },
  {
    id: "aparatologia",
    need: "Aprovechar mi equipo multifuncional",
    title: "Fórmula Brasileña con Aparatología",
    summary:
      "Aprendes a dosificar cada tecnología y a combinarla con trabajo manual, tengas la marca de equipo que tengas.",
    length: "Más de 15 horas de clase",
    includes: [
      "Cavitación: diferencia entre 40K y 80K, parámetros y tiempos",
      "Radiofrecuencia: temperatura, duración y frecuencia de uso",
      "Lipoláser combinado con técnicas moldeadoras",
      "Drenaje brasileño para después de los aparatos",
      "Manuales de apoyo descargables",
    ],
    cover: "FORMULA-BRASILENA-CON-APARATOLOGIA.png",
    href: "https://go.hotmart.com/U80688242O",
  },
  {
    id: "marcaje",
    need: "Definir cintura y abdomen",
    title: "Marcaje Abdominal Colombiano",
    summary:
      "Siete técnicas para trabajar el abdomen, desde el desbloqueo hasta el marcaje final.",
    length: "Más de 48 lecciones",
    includes: [
      "Desbloqueo abdominal visceral y diafragmático",
      "Malax colónico: manual, con madera y con percutor",
      "Marcaje manual, con ventosas y con maderoterapia",
      "Kinesiotape estético y taller de vendas frías",
      "Casos de estudio de cada técnica",
    ],
    cover: "marcaje-abdominal-colombiano.png",
    href: "https://go.hotmart.com/Y74574053L",
  },
  {
    id: "micropuntura",
    need: "Tratar estrías, cicatrices o manchas",
    title: "Micropuntura Brasileña 3 en 1",
    summary:
      "Tres técnicas en un curso: dermógrafo, alta frecuencia y electroporación. Empieza desde cero.",
    includes: [
      "Uso del dermógrafo paso a paso",
      "Alta frecuencia y electroporación en tus tratamientos",
      "Aplicación en estrías, cicatrices, manchas y líneas de expresión",
      "Práctica en ti antes de atender a otra persona",
      "Cómo ponerle precio al servicio",
    ],
    note: "Es una técnica con aguja. Revisa qué exige tu país para practicarla.",
    cover: "MICROPUNTURA-BRASILENA-3-en-1.png",
    href: "https://go.hotmart.com/S95593158J",
  },
  {
    id: "wood-therapy",
    need: "Estudiar en inglés",
    title: "Colombian Wood Therapy",
    summary:
      "El Marcaje Abdominal Colombiano con las clases en inglés, centrado en la maderoterapia.",
    includes: [
      "Marcaje abdominal con maderoterapia",
      "Clases explicadas en inglés",
      "Certificado al terminar",
    ],
    note: "No incluye los bonos de la versión en español.",
    cover: "COLOMBIAN-WOOD-THERAPY.jpg",
    href: "https://go.hotmart.com/O103841647T",
  },
];
