/**
 * CONFIGURACIÓN CENTRAL DE ESCULTURALANA
 * ======================================
 * Edita aquí el número de WhatsApp, redes sociales y las obras de la galería
 * sin necesidad de tocar el HTML ni el CSS.
 */
window.ESCULTURALANA_CONFIG = {
  brandName: "ESCULTURALANA",
  artistName: "Alana",
  // Número en formato internacional sin "+" ni espacios (Venezuela: 58 + número)
  whatsappNumber: "584122681947",
  whatsappDisplay: "+58 412-2681947",
  instagramUrl: "https://www.instagram.com/esculturalana/?hl=es-la",
  threadsUrl: "https://www.threads.net/@esculturalana",
  // Actualiza aquí el enlace exacto de la cuenta aliada de accesorios (@cuent...)
  accessoriesInstagramUrl: "https://www.instagram.com/esculturalana/?hl=es-la",

  // Obras curadas de la galería (7 obras reales del portafolio + 2 referencias editoriales de Alta Novia)
  galleryWorks: [
    {
      id: "reina-eterea-3d",
      title: "Reina Etérea · Arquitectura 3D",
      category: "fantasia",
      categories: ["fantasia", "eventos"],
      categoryLabel: "Arte Fantástico",
      servicePreset: "Arte Fantástico & Editorial",
      stylePreset: "Colección Mariposa / Fairytopia",
      image: "assets/img/galeria/fantasia-arquitectura-3d.jpg",
      imageWebp: "assets/img/galeria/fantasia-arquitectura-3d.webp",
      caption: "Arcos trenzados suspendidos en 3D enmarcando el rostro.",
      description:
        "Escultura capilar real de arquitectura suspendida con ondas y trenzas frontales que enmarcan el rostro con aire etéreo y alta precisión estructural."
    },
    {
      id: "rodaje-chroma-dorsal",
      title: "Rodaje en Set · Corona Dorsal",
      category: "cine",
      categories: ["cine", "fantasia"],
      categoryLabel: "Cine & Producción",
      servicePreset: "Cine, TV & Producción Audiovisual",
      stylePreset: "Colección Nórdica (Trenzado Arquitectónico)",
      image: "assets/img/galeria/cine-rodaje-chroma.jpg",
      imageWebp: "assets/img/galeria/cine-rodaje-chroma.webp",
      caption: "Producción audiovisual en estudio chroma con cascada trenzada.",
      description:
        "Montaje real en set de cine y chroma key: corona trenzada en tono rosa pastel rematada con trenza dorsal esculpida para cámara en movimiento."
    },
    {
      id: "malefica-escultura-botanica",
      title: "Maléfica · Escultura Botánica",
      category: "fantasia",
      categories: ["fantasia", "cine"],
      categoryLabel: "Arte Fantástico",
      servicePreset: "Arte Fantástico & Editorial",
      stylePreset: "Colección Aura Escultórica / Maléfica (Fantasía)",
      image: "assets/img/galeria/fantasia-malefica-cuernos.jpg",
      imageWebp: "assets/img/galeria/fantasia-malefica-cuernos.webp",
      caption: "Cuernos tejidos en cabello, espiga arquitectónica y detalle esmeralda.",
      description:
        "Pieza conceptual de autor con cuernos escultóricos tejidos, trenzado en espiga de alto relieve, remate en silueta de corazón e hilo verde esmeralda."
    },
    {
      id: "trama-corazon-posterior",
      title: "Trama Escultórica · Vista Posterior",
      category: "fantasia",
      categories: ["fantasia", "novias"],
      categoryLabel: "Arte Fantástico",
      servicePreset: "Arte Fantástico & Editorial",
      stylePreset: "Colección Hada Reina (Alta Novia Etérea)",
      image: "assets/img/galeria/fantasia-corazon-trenzado.jpg",
      imageWebp: "assets/img/galeria/fantasia-corazon-trenzado.webp",
      caption: "Cúpula trenzada, corazón estructural y cascada de burbujas.",
      description:
        "Arquitectura capilar vista desde atrás: corona entretejida con anillos metálicos, marco trenzado en corazón y trenza burbuja cayendo sobre ondas largas."
    },
    {
      id: "gala-cristal-perfil",
      title: "Gala de Cristal · Perfil Escultórico",
      category: "eventos",
      categories: ["eventos", "fantasia", "novias"],
      categoryLabel: "Eventos & Galas",
      servicePreset: "Eventos, Pasarelas & Galas",
      stylePreset: "Colección Savia Gala (Alfombra & Eventos)",
      image: "assets/img/galeria/eventos-gala-cristal.jpg",
      imageWebp: "assets/img/galeria/eventos-gala-cristal.webp",
      caption: "Semirecogido escultórico lateral con ondas suaves para gala.",
      description:
        "Estilismo de fantasía refinada para celebraciones de lujo y galas temáticas, equilibrando volumen trenzado en coronilla con caída fluida y luminosa."
    },
    {
      id: "estudio-glam-ondas",
      title: "Estudio Glam · Ondas Clásicas",
      category: "eventos",
      categories: ["eventos", "cine"],
      categoryLabel: "Eventos & Campañas",
      servicePreset: "Eventos, Pasarelas & Galas",
      stylePreset: "Colección Savia Gala (Alfombra & Eventos)",
      image: "assets/img/galeria/eventos-estudio-glam.jpg",
      imageWebp: "assets/img/galeria/eventos-estudio-glam.webp",
      caption: "Ondas pulidas de alto brillo para campaña fotográfica y eventos.",
      description:
        "Peinado sobrio y pulido con ondas clásicas estructuradas, diseñado para lucir impecable bajo iluminación de estudio, campañas comerciales y eventos."
    },
    {
      id: "espiral-gotica-autor",
      title: "Espiral Gótica · Escultura de Autor",
      category: "fantasia",
      categories: ["fantasia", "cine"],
      categoryLabel: "Arte Fantástico",
      servicePreset: "Arte Fantástico & Editorial",
      stylePreset: "Colección Aura Escultórica / Maléfica (Fantasía)",
      image: "assets/img/galeria/fantasia-espiral-gotica.jpg",
      imageWebp: "assets/img/galeria/fantasia-espiral-gotica.webp",
      caption: "Torre capilar vertical en espiral para editorial y fantasía oscura.",
      description:
        "Escultura vertical de alto impacto firmada por Alana: estructura ascendente en espiral pulida combinada con rizos suaves que enmarcan el rostro."
    },
    {
      id: "hada-reina",
      title: "Hada Reina · Alta Novia",
      category: "novias",
      categories: ["novias"],
      categoryLabel: "Alta Novia",
      servicePreset: "Alta Novia & Ceremonias",
      stylePreset: "Colección Hada Reina (Alta Novia Etérea)",
      image: "assets/img/galeria/obra-novia-hada.jpg",
      imageWebp: "assets/img/galeria/obra-novia-hada.webp",
      caption: "Trenzado etéreo con perlas y detalles botánicos artesanales.",
      description:
        "Inspiración nupcial romántica con trenzado orgánico y aplicación de tocado botánico en oro pálido y perlas, diseñado a medida para novias."
    },
    {
      id: "oro-y-obsidiana",
      title: "Oro & Obsidiana · Alta Coiffure",
      category: "novias",
      categories: ["novias", "eventos"],
      categoryLabel: "Alta Novia",
      servicePreset: "Alta Novia & Ceremonias",
      stylePreset: "Diseño 100% personalizado a medida",
      image: "assets/img/galeria/obra-atelier-obsidiana.jpg",
      imageWebp: "assets/img/galeria/obra-atelier-obsidiana.webp",
      caption: "Ondas escultóricas fluidas con destellos metálicos dorados.",
      description:
        "Recogido atemporal de líneas puras, alto brillo e hilos dorados sutiles, ideal para novias vanguardistas y noches de etiqueta."
    }
  ]
};
