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

  // Obras de la galería curada (reemplaza las rutas en assets/img/galeria/ con tus fotos reales)
  galleryWorks: [
    {
      id: "aura-escultorica",
      title: "Aura Escultórica",
      category: "fantasia",
      categoryLabel: "Arte Fantástico",
      servicePreset: "Arte Fantástico & Editorial",
      stylePreset: "Colección Aura Escultórica / Maléfica (Fantasía)",
      image: "assets/img/galeria/obra-fantasia-aura.jpg",
      imageWebp: "assets/img/galeria/obra-fantasia-aura.webp",
      caption: "Halo trenzado aéreo e hilos metálicos dorados.",
      description:
        "Pieza conceptual de arquitectura aérea creada para fotografía editorial, fantasía oscura y producciones visuales de alto impacto."
    },
    {
      id: "hada-reina",
      title: "Hada Reina",
      category: "novias",
      categoryLabel: "Alta Novia",
      servicePreset: "Alta Novia & Ceremonias",
      stylePreset: "Colección Hada Reina (Alta Novia Etérea)",
      image: "assets/img/galeria/obra-novia-hada.jpg",
      imageWebp: "assets/img/galeria/obra-novia-hada.webp",
      caption: "Trenzado etéreo con perlas y detalles botánicos.",
      description:
        "Recogido nupcial romántico con trenzado orgánico y aplicación artesanal de tocado botánico en oro pálido y perlas."
    },
    {
      id: "corona-trenzada",
      title: "Corona Trenzada",
      category: "cine",
      categoryLabel: "Cine & Editorial",
      servicePreset: "Cine, TV & Producción Audiovisual",
      stylePreset: "Corona de Dos Trenzas Apiladas (Estilo Portada)",
      image: "assets/img/galeria/obra-editorial-corona.jpg",
      imageWebp: "assets/img/galeria/obra-editorial-corona.webp",
      caption: "Arquitectura de trenzas apiladas estilo galería.",
      description:
        "Volumen escultórico de alta precisión diseñado para caracterización audiovisual, portadas editoriales y pasarela de autor."
    },
    {
      id: "nordica-nocturna",
      title: "Nórdica Nocturna",
      category: "cine",
      categoryLabel: "Cine & Editorial",
      servicePreset: "Cine, TV & Producción Audiovisual",
      stylePreset: "Colección Nórdica (Trenzado Arquitectónico)",
      image: "assets/img/galeria/obra-cine-nordica.jpg",
      imageWebp: "assets/img/galeria/obra-cine-nordica.webp",
      caption: "Diadema vertical de doble trenza y ondas pulidas.",
      description:
        "Inspiración mitológica con silueta sobria, hilos dorados y moño posterior esculpido para rodajes y retratos de estudio."
    },
    {
      id: "savia-gala",
      title: "Savia Gala",
      category: "eventos",
      categoryLabel: "Eventos & Galas",
      servicePreset: "Eventos, Pasarelas & Galas",
      stylePreset: "Colección Savia Gala (Alfombra & Eventos)",
      image: "assets/img/galeria/obra-eventos-gala.jpg",
      imageWebp: "assets/img/galeria/obra-eventos-gala.webp",
      caption: "Doble corona trenzada con moño bajo de gala.",
      description:
        "Estilismo de alfombra y eventos exclusivos que combina porte majestuoso, comodidad absoluta y fijación impecable toda la noche."
    },
    {
      id: "oro-y-obsidiana",
      title: "Oro & Obsidiana",
      category: "novias",
      categoryLabel: "Alta Novia",
      servicePreset: "Alta Novia & Ceremonias",
      stylePreset: "Diseño 100% personalizado a medida",
      image: "assets/img/galeria/obra-atelier-obsidiana.jpg",
      imageWebp: "assets/img/galeria/obra-atelier-obsidiana.webp",
      caption: "Ondas escultóricas fluidas con destellos dorados.",
      description:
        "Recogido atemporal de líneas puras y alto brillo, ideal para novias contemporáneas y galas de etiqueta."
    }
  ]
};
