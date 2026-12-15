const UPLOADS = "https://fisioparallevar.com/wp-content/uploads/2026/01";

export const upload = (file: string) => `${UPLOADS}/${file}`;

/** Photos that only exist on the academy's own site. */
export const academyUpload = (path: string) =>
  `https://drenajelinfaticobrasileno-academyonline.com/wp-content/uploads/${path}`;

export const LINKS = {
  whatsapp: "https://bit.ly/AQU%C3%8D_M%C3%81S_INFORMACI%C3%93N",
  catalogue: "https://drenajelinfaticobrasileno-academyonline.com/",
  instagram: "https://www.instagram.com/esculpiendo.cuerpos.academy/",
  facebook: "https://www.facebook.com/fisioparallevar/",
} as const;
