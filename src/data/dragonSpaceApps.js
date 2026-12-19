// The captured Aplicaciones dialog renders every application inside the
// "Académicas" tab panel (the other tab panels are lazy-rendered and do not
// appear in the dump), so `categoria` mirrors the capture.
export const appsModalCategories = [
  "Académicas",
  "Administrativas",
  "Comunicación",
  "Productividad",
];

export const appsModalData = [
  {
    id: "wos",
    nombre: "Clarivate Web of Science",
    logoText: "WOS",
    color: "#1f2937",
    categoria: "Académicas",
    descripcion:
      "Base de Datos de citas y resúmenes de literatura revisada por pares: revistas científicas, libros y actas de congresos.",
    pinned: true,
  },
  {
    id: "myloft",
    nombre: "MyLOFT",
    logoText: "MyLOFT",
    color: "#0ea5e9",
    categoria: "Académicas",
    descripcion:
      "Plataforma digital que actúa como una biblioteca personal, accede, organiza, comparte y lee contenido digital suscrito por la Biblioteca USFQ.",
    pinned: true,
  },
  {
    id: "scopus",
    nombre: "Scopus",
    logoText: "Scopus",
    color: "#f59e0b",
    categoria: "Académicas",
    descripcion:
      "Base de Datos de citas y resúmenes de literatura revisada por pares: revistas científicas, libros y actas de congresos.",
    pinned: true,
  },
  {
    id: "freepik",
    nombre: "Freepik",
    logoText: "F",
    color: "#2563eb",
    categoria: "Académicas",
    descripcion:
      "Banco de imágenes con productora propia que ofrece más de 10 millones de recursos gráficos.",
    pinned: true,
  },
  {
    id: "whiteboard",
    nombre: "Whiteboard",
    logoText: "WB",
    color: "#0369a1",
    categoria: "Académicas",
    descripcion:
      "Pizarra digital en la nube que permite la colaboración visual y creativa para equipos y personas en entornos de aprendizaje o de trabajo.",
    pinned: true,
  },
  {
    id: "biblioteca",
    nombre: "Biblioteca",
    logoText: "ExLibris Primo",
    color: "#b45309",
    categoria: "Académicas",
    descripcion:
      "Búsqueda de libros impresos y electrónicos, videos, artículos, archivos digitales y más.",
    pinned: true,
  },
  {
    id: "d2l",
    nombre: "D2L",
    logoText: "D2L",
    color: "#111827",
    categoria: "Académicas",
    descripcion:
      "D2L es la plataforma educativa que permite el acceso a contenido académico en línea.",
    pinned: true,
  },
  {
    id: "banner",
    nombre: "Banner",
    logoText: "Banner",
    color: "#4c1d95",
    categoria: "Académicas",
    descripcion: "Tablero de procesos académicos.",
    pinned: true,
    route: "/usfq/dashboard", // Closes the dialog and opens Student Self Service
  },
];

// Left icon rail shared by the SharePoint and DragonSpace shells.
export const dragonSpaceRail = [
  { id: "apps", label: "Apps", icon: "fa-solid fa-grip" },
  { id: "correo", label: "Correo", icon: "fa-solid fa-envelope" },
  { id: "d2l", label: "D2L", icon: "fa-solid fa-graduation-cap" },
  { id: "home", label: "Home", icon: "fa-solid fa-house" },
  { id: "workplace", label: "Workplace", icon: "fa-solid fa-briefcase" },
  { id: "servicios", label: "Servicios", icon: "fa-solid fa-cubes" },
  { id: "dragon-help", label: "Dragon Help", icon: "fa-solid fa-dragon" },
  {
    id: "portal-doc",
    label: "Portal Documental USFQ",
    icon: "fa-solid fa-folder-open",
  },
  { id: "calendario", label: "Calendario", icon: "fa-solid fa-calendar-days" },
];
