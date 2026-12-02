// =========================================================
// DATOS DEL NEGOCIO - LUCY LASHES
// Editá precios, servicios o multimedia desde acá fácilmente
// =========================================================

const CONFIG_LUCY = {
  nombreNegocio: "Lucy Lashes",
  whatsappNumero: "5492262225957", // Código país Argentina (54 9) + 2262 225957
  senaMonto: 10000,
  linkMercadoPago: "https://mpago.la/1b9nE7Q",
  aliasMP: "lucy.lashess10",
  cvuMP: "0000003100071948537330",
  titularMP: "Lucia Itati Rodriguez Cartoceti",
  direccion: "Av. 75 N° 736 (Playa)",
  horarios: "Lunes a viernes de 07:00 a 15:00 hs",
  duracionGeneral: "4 a 5 semanas"
};

// Listado actualizado de servicios y precios
const SERVICIOS_LUCY = [
  {
    id: "clasicas",
    nombre: "Pestañas Clásicas",
    categoriaPrecio: "35000",
    precio: 35000,
    duracion: "4 a 5 semanas",
    descripcion: "Técnica pelo por pelo que realza tus pestañas naturales con un acabado delicado y elegante."
  },
  {
    id: "hibridas",
    nombre: "Pestañas Híbridas",
    categoriaPrecio: "32000",
    precio: 32000,
    duracion: "4 a 5 semanas",
    descripcion: "Combinación equilibrada entre pelo por pelo clásico y abanicos de volumen."
  },
  {
    id: "anime",
    nombre: "Pestañas Efecto Anime",
    categoriaPrecio: "35000",
    precio: 35000,
    duracion: "4 a 5 semanas",
    descripcion: "Picos definidos y mirada expresiva estilo editorial, adaptada a tu ojo."
  },
  {
    id: "wispy",
    nombre: "Pestañas Efecto Wispy",
    categoriaPrecio: "35000",
    precio: 35000,
    duracion: "4 a 5 semanas",
    descripcion: "Textura con diferentes largos que aporta volumen aireado y naturalidad."
  },
  {
    id: "hawaiano",
    nombre: "Pestañas Efecto Hawaiano",
    categoriaPrecio: "30000",
    precio: 30000,
    duracion: "4 a 5 semanas",
    descripcion: "Volumen ligero y delicado que realza la mirada con un acabado suave y definido."
  },
  {
    id: "foxy",
    nombre: "Pestañas Efecto Foxy",
    categoriaPrecio: "35000",
    precio: 35000,
    duracion: "4 a 5 semanas",
    descripcion: "Mirada rasgada y alargada hacia el extremo exterior para un efecto delineado."
  },
  {
    id: "lifting",
    nombre: "Efecto Lifting",
    categoriaPrecio: "35000",
    precio: 35000,
    duracion: "4 a 5 semanas",
    descripcion: "Curvatura y elevación marcada que realza la apertura natural de tus ojos."
  },
  {
    id: "rimel",
    nombre: "Pestañas Efecto Rímel",
    categoriaPrecio: "35000",
    precio: 35000,
    duracion: "4 a 5 semanas",
    descripcion: "Pestañas definidas e intensas que recrean el efecto del maquillaje sin necesidad de aplicar rímel."
  },
  {
    id: "tecnologicas",
    nombre: "Pestañas Tecnológicas 2D, 3D y 4D",
    categoriaPrecio: "32000",
    precio: 32000,
    duracion: "4 a 5 semanas",
    descripcion: "Fibras tecnológicas ultrafinas y livianas que aportan volumen y definición con un acabado delicado."
  },
  {
    id: "tecnologicas-5d-6d",
    nombre: "Pestañas Tecnológicas 5D y 6D",
    categoriaPrecio: "35000",
    precio: 35000,
    duracion: "4 a 5 semanas",
    descripcion: "Mayor volumen e intensidad para una mirada impactante, con fibras livianas y un acabado definido."
  },
  {
    id: "retoque",
    nombre: "Retoque de Set (a los 15 días)",
    categoriaPrecio: "retoque",
    precio: 15000,
    duracion: "Mantenimiento quincenal",
    descripcion: "Mantenimiento recomendado a los 15 días de la colocación para mantener el set completo."
  }
];

// Fotos y videos de trabajos (ubicados en la carpeta assets/)
const GALERIA_LUCY = [
  {
    tipo: "imagen",
    archivo: "assets/foto-volumen-01.png",
    titulo: "Set con volumen y curvatura definida"
  },
  {
    tipo: "imagen",
    archivo: "assets/foto-clasicas-01.png",
    titulo: "Acabado natural y delicado pelo por pelo"
  },
  {
    tipo: "video",
    archivo: "assets/video-proceso-lifting-anime.mp4",
    titulo: "Mini proceso: Efecto Lifting - Anime"
  },
  {
    tipo: "video",
    archivo: "assets/video-lifting-resultado.mp4",
    titulo: "Resultado final en primer plano"
  },
  {
    tipo: "video",
    archivo: "assets/video-antes-despues-01.mp4",
    titulo: "Transformación de mirada antes y después"
  },
  {
    tipo: "video",
    archivo: "assets/video-proceso-aplicacion.mp4",
    titulo: "Paso a paso de colocación y peinado final"
  }
];