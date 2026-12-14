export const SITE = {
  name: "Coronel Salazar",
  tagline: "Consorcio Jurídico",
  title: "Coronel Salazar – Consorcio Jurídico",
  description:
    "Amparo, litigio administrativo y gestión de trámites ante autoridades federales y locales en Ciudad de México.",
  /** Monograma del despacho (PNG/WebP con fondo transparente en /public). */
  logo: "/logo.webp",
  mainPhone: "55 4570 5101",
};

export const telHref = (tel: string) => `tel:+52${tel.replace(/\s/g, "")}`;
export const whatsappHref = "https://wa.me/525545705101";

export const nav = [
  { label: "Inicio", href: "#inicio" },
  { label: "Áreas de práctica", href: "#areas" },
  { label: "Litigio contra multas", href: "#multas" },
  { label: "Trámites", href: "#tramites" },
  { label: "Equipo", href: "#equipo" },
  { label: "Contacto", href: "#contacto" },
];

export const lawyers = [
  {
    name: "David Salazar Marin",
    tel: "55 4570 5101",
    mail: "davidsalazarmarin2013@gmail.com",
  },
  {
    name: "Antonio Coronel Tentle",
    tel: "55 8037 5736",
    mail: "acorongeltentle@outlook.com",
  },
];

export type AreaId =
  | "amparo"
  | "administrativo"
  | "laboral"
  | "civil"
  | "familiar"
  | "penal";

export const areas: {
  id: AreaId;
  title: string;
  sub?: string;
  description: string;
}[] = [
  {
    id: "amparo",
    title: "Amparo",
    sub: "(órdenes de aprensión…)",
    description: "Defensa de sus derechos frente a actos de autoridad.",
  },
  {
    id: "administrativo",
    title: "Administrativo",
    sub: "(multas, licencias, servidores públicos)",
    description: "Atención de procedimientos ante la administración pública.",
  },
  {
    id: "laboral",
    title: "Laboral",
    description: "Asesoría en conflictos entre trabajadores y empleadores.",
  },
  {
    id: "civil",
    title: "Civil",
    description: "Orientación en controversias patrimoniales y contractuales.",
  },
  {
    id: "familiar",
    title: "Familiar",
    description: "Acompañamiento sereno en asuntos del ámbito familiar.",
  },
  {
    id: "penal",
    title: "Penal",
    description: "Defensa técnica y oportuna en materia penal.",
  },
];

export const authorities = [
  "COFEPRIS",
  "IMSS",
  "SAT",
  "SENER",
  "CFE",
  "y demás autoridades",
];

export const processSteps = [
  {
    title: "Consulta inicial",
    text: "Escuchamos su situación con atención y confidencialidad.",
  },
  {
    title: "Análisis del caso",
    text: "Revisamos los documentos y los hechos relevantes.",
  },
  {
    title: "Estrategia",
    text: "Le explicamos con claridad las vías legales disponibles.",
  },
  {
    title: "Seguimiento",
    text: "Le mantenemos informado durante todo el proceso.",
  },
];

export const faqs = [
  {
    q: "¿Cómo puedo solicitar una primera consulta?",
    a: "Puede llamarnos o llenar el formulario de contacto; nos comunicaremos con usted a la brevedad.",
  },
  {
    q: "¿Qué documentos debo tener a la mano?",
    a: "Cualquier notificación, resolución o documento relacionado con su asunto. En la consulta le indicaremos si hace falta algo más.",
  },
  {
    q: "¿La información que comparto es confidencial?",
    a: "Sí. Su información se trata con reserva profesional conforme a nuestro aviso de privacidad.",
  },
  {
    q: "¿Pueden garantizar un resultado?",
    a: "Ningún despacho serio puede garantizar resultados. Le ofrecemos análisis honesto y defensa diligente de su caso.",
  },
];
