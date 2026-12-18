// ORI — contenido editable del sitio.
// Cambiá precios, contacto, planes y preguntas aquí. Al guardar en GitHub,
// el sitio se vuelve a publicar solo.

export const sitio = {
  url: "https://www.orihogar.com",
  titulo: "ORI Hogar · Mantenimiento y remodelación del hogar en Guatemala",
  descripcion:
    "ORI se encarga del mantenimiento, las reparaciones y las remodelaciones de tu casa o apartamento en Ciudad de Guatemala. Técnicos verificados, proceso documentado e historial de tu propiedad.",
};

export const contacto = {
  whatsapp: "50248289852", // solo dígitos, con código de país
  whatsappVisible: "+502 4828 9852",
  correo: "", // vacío = no se muestra correo en el sitio
  instagram: "https://instagram.com/origuatemala",
  facebook: "", // vacío hasta renombrar la página de Sirius
};

export const hero = {
  titulo: "Tu casa bien cuidada, sin que tengas que estar pendiente.",
  bajada:
    "ORI se encarga del mantenimiento, las reparaciones y las remodelaciones de tu casa o apartamento. Con proceso documentado, técnicos verificados y el historial completo de todo lo que se hace.",
  // Ruta dentro de /public, por ejemplo "/img/hero.jpg". Vacío = sin imagen.
  imagen: "",
  imagenAlt: "Técnico de ORI llegando a la casa de una clienta",
};

export const precios = {
  inspeccion: "Q2,900",
  express: "Q700",
  cargoVisita: "Q350", // vacío = no se publica monto
};

export const mostrar = {
  usd: true,
  cantera: true,
  trayectoria: false, // cifras sin verificar: dejar apagado hasta confirmarlas
};

export const imagenes = {
  fotoTecnico: "", // foto real de un técnico para la tarjeta de WhatsApp
  cantera: "",
};

export const trayectoria = { anios: "15+", clientes: "100+", proyectos: "Q1.5M" };

export const zonas = [
  "Zona 10",
  "Zona 13",
  "Zona 14",
  "Zona 15",
  "Zona 16",
  "Carretera a El Salvador",
  "Santa Catarina Pinula",
];

export const problemas = [
  "No saber a quién llamar cuando algo falla.",
  "No poder confiar en que el trabajo se hará bien y a tiempo.",
  "Tener que estar presente para supervisar cada trabajo.",
  "No tener un registro de lo que se ha hecho en tu casa.",
  "Sentir que asumís el riesgo cada vez que contratás a alguien.",
];

export const pilares = [
  {
    tag: "Proceso",
    titulo: "Cada servicio sigue un flujo documentado.",
    texto:
      "No improvisamos. Cada trabajo tiene checklist de entrada, protocolo en sitio y revisión de cierre contigo.",
    puntos: [
      "Protectores de calzado al entrar",
      "Protección de superficies y muebles",
      "Limpieza total del área al terminar",
      "Seguimiento a las 24–48 horas",
    ],
  },
  {
    tag: "Gente",
    titulo: "Sabés exactamente quién entra a tu casa.",
    texto:
      "Antes de cada visita recibís el nombre y la foto del técnico que va a llegar. Uniforme limpio, gafete visible, hora confirmada.",
    puntos: [
      "Técnicos formados en la Cantera ORI",
      "Experiencia técnica bajo normas de EE.UU.",
      "Sin comer, fumar ni celular dentro de la casa",
    ],
  },
  {
    tag: "Memoria",
    titulo: "Tu casa tiene historial. Y es tuyo.",
    texto:
      "Cada inspección, cada reparación y cada material queda registrado. Cuando vendas, tenés cómo demostrar cómo se cuidó la propiedad.",
    puntos: ["Reporte digital de cada servicio", "Fotos de antes y después", "Bitácora del inmueble"],
  },
];

export const servicios = [
  { k: "A", titulo: "Mantenimiento general", texto: "Limpieza profunda, pulido de pisos, lavado a presión, pintura, control de plagas, cisternas, techos y canaletas." },
  { k: "B", titulo: "Electricidad e iluminación", texto: "Revisión general, tablero principal, breakers y tomas, luminarias interiores y exteriores, UPS y generadores." },
  { k: "C", titulo: "Fontanería e hidrosanitaria", texto: "Desatoro y limpieza de drenajes, fugas, mezcladoras, limpieza de tuberías, calentadores y bombas." },
  { k: "D", titulo: "Aire acondicionado", texto: "Limpieza de filtros, mantenimiento preventivo de splits, carga de gas refrigerante e instalación de unidades." },
  { k: "E", titulo: "Jardinería y exteriores", texto: "Corte de césped, poda, deshierbe, sistemas de riego, mantenimiento de piscina, pérgolas y deck." },
  { k: "F", titulo: "Seguridad y tecnología", texto: "Cámaras y CCTV, alarmas, portones eléctricos, sensores de humo, red y Wi-Fi." },
  { k: "G", titulo: "Carpintería y cerrajería", texto: "Ajuste de puertas y ventanas, cambio de cerraduras, muebles empotrados, barnizado y sellado." },
  { k: "H", titulo: "Remodelaciones", texto: "Baños y cocinas, cambio de pisos, gypsum y cielo falso, pérgolas y deck, obras menores." },
  { k: "+", titulo: "Apartamentos y corporativo", texto: "Catálogos dedicados para apartamento y para oficinas o bodegas, con alcance y precio propios." },
];

export const checklist = [
  { cat: "Exterior", items: ["Presencia de humedad o fisuras visibles", "Estado de canaletas y bajadas pluviales", "Sellado de ventanas y puertas exteriores"] },
  { cat: "Electricidad", items: ["Tablero principal e identificación de circuitos", "Estado del sistema de tierra física", "Consumo en reposo · detección de fugas eléctricas"] },
  { cat: "Fontanería", items: ["Presión de agua fría y caliente", "Fugas en tuberías, grifos o sanitarios"] },
];

export const planes = [
  {
    nombre: "ORI Basics",
    precio: "Q395",
    usd: "$49",
    frecuencia: "Frecuencia trimestral",
    incluyeAnterior: false,
    incluye: [
      "Revisión eléctrica básica",
      "Limpieza de techos, canaletas y drenajes",
      "Limpieza exterior de ventanas",
      "Revisión de plomería: fugas, sanitarios, calentador",
      "Revisión de puertas y cerraduras",
      "Limpieza básica de jardín, si aplica",
      "Informe fotográfico con recomendaciones",
    ],
  },
  {
    nombre: "ORI Standard",
    precio: "Q595",
    usd: "$74",
    frecuencia: "Frecuencia bimensual",
    incluyeAnterior: true,
    incluye: [
      "Limpieza profunda de áreas húmedas: cocina y baños",
      "Desinfección y mantenimiento de A/C",
      "Pulido de pisos o tratamiento de madera",
      "Inspección de electrodomésticos principales",
      "Mantenimiento preventivo de bombas, filtros y cisternas",
      "Detalle de cortesía",
      "Asesoría sobre mejoras domésticas",
    ],
  },
  {
    nombre: "ORI Gold",
    precio: "Q895",
    usd: "$112",
    frecuencia: "Frecuencia mensual",
    incluyeAnterior: true,
    incluye: [
      "Servicio express 24/7 para emergencias",
      "Revisión estructural semestral: muros, techos, humedad",
      "Control de plagas",
      "Limpieza profunda total, interior y exterior",
      "Mantenimiento y lubricación de portones eléctricos",
      "Diagnóstico energético: paneles solares y consumo",
      "Bitácora digital de tu propiedad",
    ],
  },
  {
    nombre: "ORI Platinum",
    precio: "Q1,395",
    usd: "$174",
    frecuencia: "Concierge · mensual",
    incluyeAnterior: true,
    incluye: ["Conserjería completa del cuidado de tu propiedad", "Un solo punto de contacto para todo"],
  },
];

export const cantera = {
  parrafos: [
    "Muchos de nuestros técnicos trabajaron años en Estados Unidos, bajo códigos eléctricos y sanitarios más exigentes que los que se usan aquí de manera informal. Volvieron con oficio, con estándar de servicio y con herramienta de diagnóstico que casi nadie usa en Guatemala. Lo que no tenían era a quién llegarle.",
    "Los identificamos, los formamos en el estándar ORI y los desarrollamos dentro de la empresa. No es un programa aparte: es de dónde sale la calidad que recibís en tu casa.",
  ],
  flujo: [
    ["Identificar", "Talento con experiencia técnica de EE.UU. y sin red de clientes local"],
    ["Formar", "Estándares de servicio, presentación y proceso ORI"],
    ["Desarrollar", "Crecimiento y permanencia dentro del equipo"],
    ["Resultado", "Técnicos con criterio, no mano de obra rotativa"],
  ],
};

export const pasos = [
  ["Escribís por WhatsApp", "Nos contás qué necesitás y, si podés, mandás fotos o video. Eso agiliza todo lo demás."],
  ["Agendamos la visita", "Te confirmamos día, hora y el técnico que va a llegar, con nombre y foto."],
  ["Diagnóstico y estimación", "El técnico revisa en sitio y recibís una estimación escrita con alcance y precio cerrado."],
  ["Ejecución y cierre", "Se hace el trabajo, se limpia el área, revisás con nosotros y queda registrado en el historial de tu casa."],
];

export const preguntas = [
  {
    p: "¿Por qué ORI cuesta más que un contratista independiente?",
    r: "Porque no estás pagando solo la reparación. Estás pagando que alguien verificado entre a tu casa, que el trabajo siga un proceso documentado, que exista factura y que si algo falla haya a quién reclamarle. Un proveedor formal en Guatemala cobra entre 20% y 30% sobre el informal, y esa diferencia es exactamente el riesgo que dejás de asumir.",
  },
  {
    p: "¿Casa Segura me amarra a un contrato?",
    r: "No. ORI no trabaja con contratos de permanencia. La membresía se sostiene por resultados, no por cláusulas. Si en algún momento deja de servirte, la dejás.",
  },
  {
    p: "¿La visita técnica tiene costo?",
    r: "Sí, y se acredita completo a tu servicio si decidís contratarnos. No es un gasto adicional: es parte de tu proyecto. Ese cargo nos permite mandarte al especialista correcto desde la primera visita, en lugar de mandar a quien esté libre.",
  },
  {
    p: "¿Qué pasa si el trabajo queda mal?",
    r: "Regresamos. Cada servicio cierra con una revisión contigo y un checklist de satisfacción, y hay seguimiento a las 24 o 48 horas justamente para detectarlo a tiempo.",
  },
  {
    p: "¿Trabajan en apartamentos?",
    r: "Sí. Tenemos un catálogo específico para apartamento, con los servicios que un vertical realmente necesita: balcón y terraza, rejillas y difusores, muebles empotrados, desinfección ambiental. También atendemos oficinas y bodegas con un modelo corporativo aparte.",
  },
  {
    p: "¿Cómo se cobra?",
    r: "70% de anticipo y 30% contra entrega. El anticipo financia la compra de materiales antes de empezar, que es lo que permite cumplir los tiempos prometidos.",
  },
];

// Cada botón abre WhatsApp con su propio mensaje, para saber de dónde vino el contacto.
export function wa(mensaje?: string) {
  const digits = contacto.whatsapp.replace(/\D/g, "");
  return mensaje ? `https://wa.me/${digits}?text=${encodeURIComponent(mensaje)}` : `https://wa.me/${digits}`;
}

export const ctas = {
  barra: wa("Hola ORI, quiero agendar una visita."),
  hero: wa("Hola ORI, quiero agendar una visita. (Vengo del sitio web)"),
  inspeccion: wa("Hola ORI, quiero información sobre la Inspección Profunda."),
  casaSegura: wa("Hola ORI, quiero información sobre la membresía Casa Segura."),
  cierre: wa("Hola ORI, quiero contarles qué necesita mi casa."),
};
