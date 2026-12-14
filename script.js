/* ---------- Datos de proyectos ---------- */
const proyectos = {
  p1: {
    categoria: "Identidad de marca",
    categoria_en: "Brand Identity",
    titulo: "Caruso's",
    anno: "2024 · Proyecto académico",
    anno_en: "2024 · Academic project",
    plantilla: "carusos",
    fondo: "#f3ebd4", color: "#111",
    resumen: "assets/bolsasinfondo.png",
    logo: "assets/SINTORNI.png",
    mockups: ["assets/chocolate.png", "assets/almendras.png"],
    superpuestos: ["assets/vino.png", "assets/crema.png","assets/logocarusos1.2-2.png", "assets/miel.png"], // Mockups pequeños superpuestos al bodegón
    carrusel: [],    // hasta 4 imágenes para el scroll horizontal
    extra: [], // imágenes a todo ancho al final
    descripcion: "Se diseñó desde cero una identidad visual para una tienda ficticia de ingredientes sicilianos en Manhattan llamada Caruso's. El proyecto incluyó el diseño de un logo, paleta de colores, aplicaciones de packaging y redes sociales. El diseño se inspiró en la bandera siciliana y en las ideas que traían los creadores de ella, con el objetivo de transmitir la esencia de la marca y su conexión con la cultura siciliana, a la vez que se creaba una identidad visual atractiva y coherente para el público neoyorquino.",
    descripcion_en: "A visual identity was designed from scratch for a fictional store of Sicilian ingredients in Manhattan called Caruso's. The project included logo design, color palette, packaging applications and social media. The design was inspired by the Sicilian flag and the ideas brought by its creators, with the aim of conveying the essence of the brand and its connection to Sicilian culture, while creating an attractive and coherent visual identity for the New York audience.",
    tags: ["InDesign", "Illustrator", "Photoshop"]
  },
  p2: {
    plantilla: "teatros",
    categoria: "Rebranding",
    categoria_en: "Rebranding",
    titulo: "Teatros del Canal",
    anno: "2025 · Proyecto académico | En grupo",
    anno_en: "2025 · Academic project | Group",
    fondo: "#ffffff", color: "#fff",
    resumen: "assets/Pases de actor.jpg",
    logo: "assets/logoteatro.png",
    mockups: ["assets/teatros.png", "assets/ticket.png", "assets/CD.jpg"], // Añade aquí hasta 3 rutas de mockups flotantes
    carrusel: [],
    extra: ["assets/posterparque.jpg", "assets/Papelería.jpg", "assets/BolsaCompra.jpg"],
    descripcion: "Se rediseñó por completo la identidad visual de los Teatros del Canal, la cuál se había quedado obsoleta en comparación a su competencia. El proyecto incluyó el diseño de un nuevo logo, paleta de colores, aplicaciones en cartelería, merchandising y el diseño de un manual de mano para la marca, con el objetivo de unificar su imagen y transmitir una identidad más fresca, experimental y coherente con su misión de promover las artes escénicas. Todo el diseño se basó en los estados del agua, elemento que se relaciona con el nombre de la marca y que se utilizó como hilo conductor para crear una identidad visual dinámica y versátil.",
    descripcion_en: "The visual identity of Teatros del Canal was completely redesigned, it had become obsolete compared to its competitors. The project included the design of a new logo, color palette, promotional materials, merchandising and the design of a brand manual, with the aim of unifying its image and conveying a fresher, experimental identity coherent with its mission to promote performing arts. All the design was based on the states of water, an element related to the brand's name and used as a thread to create a dynamic and versatile visual identity.",
    tags: ["InDesign", "Illustrator", "Photoshop"]
  },
  p3: {
    plantilla: "chimpatia",
    categoria: "Rebranding",
    categoria_en: "Rebranding",
    titulo: "Chimpatía",
    anno: "2025 · Proyecto académico",
    anno_en: "2025 · Academic project",
    fondo: "#fcfcf0", color: "#2d573d",
    resumen: "assets/Chimpa1.jpg",
    logo: "assets/chimpalogo.png",
    mockups: ["assets/pati.png", "assets/calcetines.png", "assets/bolsita.png", "", ""], // Rutas para los mockups flotantes de la última escena
    carrusel: [],
    imagenesDecorativas: ["assets/mango.png", "assets/banana.png", "assets/aguacate.png"],
    extra: ["assets/publi1.jpg", "assets/Chimpa2.jpg", "assets/Chimpa3.jpg"],
    descripcion: "Se rediseñó la identidad visual de Chimpatía, fundación Rainfer, una protectora de primates en Madrid. El proyecto incluyó el diseño de un nuevo logo, paleta de colores, tipografía, ilustración, aplicaciones en cartelería y merchandising, y una campaña publicitaria tanto en instagram como en cartelería, con la idea de incluir, a su vez, una nueva página web, la cuál era el mayor problema de la marca.\nEsta estaba desactualizada y no transmitía la esencia de la fundación. El objetivo era crear una identidad más fresca, amigable y coherente que reflejara la misión de la organización y conectara mejor con su audiencia.",
    descripcion_en: "The visual identity of Chimpatía, Rainfer Foundation, a primate shelter in Madrid, was redesigned as it was outdated. The project included the design of a new logo, color palette, typography, illustration, promotional materials and merchandising, and an advertising campaign on both Instagram and posters, with the idea of also including a new website, which was the brand's biggest problem.\nIt was outdated and did not convey the foundation's essence. The goal was to create a fresher, friendlier and coherent identity that reflected the organization's mission and connected better with its audience.",
    tags: ["InDesign", "Illustrator", "Photoshop", "Figma"]
  }
  ,p4: {
    plantilla: "bandcamp",
    categoria: "Rebranding",
    categoria_en: "Rebranding",
    titulo: "Bandcamp",
    anno: "2026 · Proyecto académico",
    anno_en: "2026 · Academic project",
    fondo: "#141733", color: "#fff",
    resumen: "assets/mock1.3.jpg",       // mockup principal, PNG sin fondo
    logo: "assets/bandcamp.png",
    mockups: ["assets/2cartelbc.png", "assets/cartelbc.png", "assets/cartel3bc.png"],       // [0] arriba izq. · [1] derecha · [2] sobre el fondo · [3] zona final
    superpuestos: ["assets/tazabc.png", "assets/totebc.png"],  // hasta 4 PNG pequeños que se superponen a los mockups 1 y 2
    fondoImg: "assets/EJEMPLO2.jpg",      // imagen de fondo de la última zona
    carrusel: [],
    extra: [],
    descripcion: "Se rediseñó la identidad visual de Bandcamp, una plataforma de música independiente. El proyecto incluyó el diseño de un nuevo logo, paleta de colores, tipografía y elementos gráficos para su sitio web y materiales promocionales. Como reto, esta identidad se rediseñó en un mes, incluyendo una investigación extensa sobre la competencia y demás factores. Se propone un diseño basado en las figuras de Chladni y una estética shoegaze y toques de Y2K y cyber, siempre queriendo mantener un espíritu experimental y moderno, con un enfoque en la música y la cultura alternativa.",
    descripcion_en: "The visual identity of Bandcamp, an independent music platform, was redesigned. The project included the design of a new logo, color palette, typography and graphic elements for their website and promotional materials. As a challenge, this identity was redesigned in one month, including extensive research on the competition and other factors. The design is based on Chladni figures and a shoegaze aesthetic with touches of Y2K and cyber, always wanting to maintain an experimental and modern spirit, with a focus on music and alternative culture.",
    tags: ["InDesign", "Illustrator", "Photoshop"]
  }
};

/* ---------- Utilidades ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const themeBtn = $('#themeToggle');
const langBtn  = $('#langToggle');
const modal    = $('#modal');
const lightbox = $('#lightbox');

let lang = sessionStorage.getItem('language') || 'es';
let currentProject = null;

/* ---------- Tema ---------- */
function applyTheme(theme) {
  root.dataset.theme = theme;
  sessionStorage.setItem('theme', theme);
  updateToggles();
}

/* ---------- Idioma ---------- */
function updateToggles() {
  const dark = root.dataset.theme === 'dark';
  themeBtn.textContent = lang === 'es' ? (dark ? 'Modo claro' : 'Modo oscuro')
                                       : (dark ? 'Light mode' : 'Dark mode');
  langBtn.textContent = lang === 'es' ? 'EN' : 'ES';
  langBtn.setAttribute('aria-label', lang === 'es' ? 'Change language' : 'Cambiar idioma');
}

function setLang(l) {
  lang = l;
  sessionStorage.setItem('language', l);
  root.lang = l;
  $$('[data-es][data-en]').forEach(el => { el.innerHTML = el.dataset[l]; });
  updateToggles();
  if (currentProject) fillModalText(currentProject);
}

themeBtn.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
langBtn.addEventListener('click', () => setLang(lang === 'es' ? 'en' : 'es'));

/* ---------- Modal de proyecto: lienzo dinámico ----------
   Cada escena es una cuadrícula de 12 columnas x 12 filas.
   area: "filaIni/colIni/filaFin/colFin" · z: capa · vel: velocidad de parallax (+/-)
   Si una imagen está vacía se muestra un recuadro marcador. Puedes borrar, copiar
   o reordenar escenas, o definir `escenas: [...]` en un proyecto para crear la tuya. */
const lienzo = $('#lienzo');

/* ---------- Composiciones: una por marca ----------
   Parámetros de cada elemento:
   area  "filaIni/colIni/filaFin/colFin" · z capa · vel parallax (+/-) · rot grados de giro
   cls   clases extra: libre (respeta la proporción) · sombra · redondo · recorte (con pos/zoom)
   deco  pieza decorativa sin imagen: circulo · blob · pildora · arco · marco · regla · caja
   css   estilos sueltos (color de fondo, padding…) · pos/zoom solo para `recorte`
   Cada escena puede llevar anim: fade · pop · suave · wipe (cómo entra al hacer scroll). */

const portada = (p, extras = [], anim, mostrarTags = false) => ({
  fondo: p.fondo, color: p.color, ar: '16/8', anim, items: [
    { texto: 'ficha', area: '2/1/5/13', z: 3, categoria: true, sinTags: !mostrarTags },
    { src: p.logo, ph: 'Logo (PNG sin fondo)', area: '5/1/13/13', z: 2, vel: .12, logoGrande: true },
    ...extras
  ]
});
const resto = (arr, desde) => arr.slice(desde).map(src => ({ tipo: 'imagen', src }));

function composicion(p) {
  const plantillas = { carusos, continua: carusos, teatros, chimpatia, bandcamp, identidad };
  return (plantillas[p.plantilla] || generica)(p);
}

/* Caruso's · tradicional y lujosa: eje central simétrico, arco siciliano,
   filetes y marcos dorados, bodegón de productos y entradas lentas (fade). */
function carusos(p) {
  const m = i => p.mockups?.[i] || '';
  const sp = p.superpuestos || [];
  const oro = 'color:#b08d57';
  const prop = (i, area, z, rot, vel) =>
    sp[i] ? [{ src: sp[i], area, z, rot, vel, mockup: true, cls: 'libre sombra' }] : [];
  const flotante = (i, area, z, rot, vel) =>
    m(i) ? [{ src: m(i), area, z, rot, vel, mockup: true, cls: 'libre sombra' }] : [];
  return [
    { fondo: p.fondo, color: p.color, ar: '4/9.75', filas: 54, anim: 'fade', items: [
      // portada: ficha y logo exactamente donde estaban
      { texto: 'ficha', area: '2/1/5/13', z: 3, categoria: true },
      { src: p.logo, ph: 'Logo (PNG sin fondo)', area: '5/2/15/12', z: 2, vel: .12, logoGrande: true },

      // descripción centrada entre dos filetes dorados
      { deco: 'regla', area: '16/5/17/9', css: oro },
      { texto: 'descripcion', area: '17/4/25/10', z: 2, centrada: true, css: 'text-align:center' },
      { deco: 'regla', area: '25/5/26/9', css: oro },

      // arco + bolsa que lo desborda + bodegón de productos
      { deco: 'arco', area: '28/4/50/10', z: 1, css: oro },
      { src: p.resumen, ph: 'Mockup principal (PNG sin fondo)', area: '31/3/48/11', z: 3, vel: .05, mockup: true, cls: 'libre sombra' },
      ...flotante(0, '32/1/43/5', 6, -5, .12),
      ...flotante(1, '26/8/41/13', 6, 5, -.1),
      ...prop(0, '39/1/50/5', 4, -3, .12),   // vino
      ...prop(3, '36/9/46/13', 4, 3, -.1),   // miel
      ...prop(1, '46/8/54/12', 5, 0, .08),   // crema
      ...prop(2, '27/1/33/5', 5, -10, -.06) // sello / logo pequeño
    ]},
    ...resto(p.extra || [], 0)
  ];
}

/* Teatros del Canal · experimental y llamativa: recursos gráficos,
   imágenes giradas, tarjeta oscura que muerde la imagen, recortes ampliados
   de la misma foto y entradas con rebote (pop). */
function teatros(p) {
  const TINTA = '#e72080';
  const x = p.extra || [];
  const flotante = (i, area, z, rot, vel) =>
    p.mockups?.[i] ? [{ src: p.mockups[i], area, z, rot, vel, mockup: true, cls: 'libre sombra' }] : [];
  return [
    { fondo: p.fondo, color: '#111', ar: '16/8', anim: 'pop', items: [
      { texto: 'ficha', area: '2/1/5/13', z: 3, categoria: true,
        css: 'align-items:flex-end;text-align:right;color:#111' },
      { src: p.logo, ph: 'Logo (PNG sin fondo)', area: '5/1/13/13', z: 2, vel: .12, logoGrande: true },
      { src: 'assets/Recurso 1.png', area: '2/8/10/13', z: 1, vel: .1, cls: 'libre' },
      { src: 'assets/Recurso 2.png', area: '9/1/13/4', z: 1, vel: -.14, cls: 'libre' }
    ]},
    { ar: '16/11', anim: 'pop', items: [
      { src: 'assets/1.jpg', area: '1/1/13/13', z: 1, cover: true, cls: 'fondo-suave' },
      { src: 'assets/Recurso 1.png', area: '2/6/12/13', z: 1, vel: .1, cls: 'libre' },
      { src: 'assets/Recurso 3.png', area: '8/1/12/6', z: 1, rot: -8, cls: 'libre' },
      { src: p.resumen, ph: 'Resumen del proyecto', area: '1/1/11/8', z: 3, rot: -4, vel: .06, cls: 'libre sombra' },
      { texto: 'descripcion', area: '6/7/12/13', z: 4, rot: 2, vel: -.05,
        css: `background:${TINTA};color:#fff;padding:clamp(1rem,2vw,2rem);height:fit-content` }
    ]},
    ...(x[0] ? [{ fondo: '#ffffff', color: '#fff', ar: '16/10', anim: 'pop', items: [
      { src: 'assets/Recurso 2.png', area: '8/1/13/5', z: 1, vel: -.12, cls: 'libre' },
      { src: 'assets/Recurso 1.png', area: '1/1/4/6', z: 1, rot: -6, cls: 'libre' },
      { src: x[0], area: '2/2/12/9', z: 2, rot: 3, vel: .08, mockup: true, cls: 'libre sombra' },
      ...(x[1] ? [{ src: x[1], area: '1/8/7/12', z: 3, rot: -5, vel: -.08, mockup: true, cls: 'libre sombra' }] : []),
      ...(x[2] ? [{ src: x[2], area: '6/10/12/13', z: 4, rot: 4, vel: .1, mockup: true, cls: 'libre sombra' }] : []),
      ...flotante(0, '2/1/11/7', 5, -8, .14),
      ...flotante(1, '1/10/6/13', 6, 6, -.12),
      ...flotante(2, '8/6/12/10', 7, -5, .1)
    ]}] : []),
    ...resto(x, 3)
  ];
}

/* Chimpatía · agradable y tranquila: formas orgánicas, esquinas redondeadas,
   giros mínimos, fotos en escalera suave y entradas lentas (suave). */
function chimpatia(p) {
  const x = p.extra || [];
  const imagenesDecorativas = p.imagenesDecorativas || [];
  const flotante = (i, area, z, rot, vel) =>
    p.mockups?.[i] ? [{ src: p.mockups[i], area, z, rot, vel, eager: true, mockup: true, cls: 'libre sombra' }] : [];
  const CREMA = '#1c1736', VERDE = p.fondo;
  const foto = (i, area, z, rot, vel) =>
    x[i] ? [{ src: x[i], area, z, rot, vel, cls: 'libre sombra redondo' }] : [];
  return [
    portada(p, [], 'suave', true),
    { ar: '16/11', anim: 'suave', items: [
      ...(imagenesDecorativas[0] ? [{ src: imagenesDecorativas[0], area: '1/1/5/4', z: 3, vel: .06, eager: true, cls: 'libre' }] : []),
      { src: p.resumen, ph: 'Resumen del proyecto', area: '1/4/10/13', z: 2, rot: 1.5, vel: .05, cls: 'libre sombra redondo' },
      { texto: 'descripcion', area: '5/1/12/7', z: 3, rot: -1, vel: -.04,
        css: `background:${CREMA};color:${VERDE};padding:clamp(1.25rem,2.4vw,2.5rem);border-radius:2rem;width:min(100%,34rem);height:fit-content` }
    ]},
    { fondo: p.fondo, color: p.color, ar: '16/12', anim: 'suave',
      css: 'margin-top:clamp(-5rem,-6vw,-3rem);', items: [
      ...(imagenesDecorativas[1] ? [{ src: imagenesDecorativas[1], area: '6/1/12/6', z: 5, eager: true, cls: 'libre' }] : []),
      ...(imagenesDecorativas[2] ? [{ src: imagenesDecorativas[2], area: '1/8/6/12', z: 5, vel: -.06, eager: true, cls: 'libre' }] : []),
      ...foto(0, '1/1/8/6', 2, -2, .06),
      ...foto(1, '3/5/11/10', 3, 1.5, -.05),
      ...foto(2, '6/9/13/13', 4, -1, .08),
      ...flotante(0, '2/5/6/9', 5, -6, .12),
      ...flotante(1, '5/9/9/13', 6, 5, -.1),
      ...flotante(2, '7/4/12/8', 7, -4, .08),
      ...flotante(3, '8/1/13/5', 8, -5, .12),
      ...flotante(4, '8/9/13/13', 8, 5, -.1)
    ]},
    ...resto(x, 3)
  ];
}

/* Bandcamp · experimental pero moderna: cambios secos de fondo, bloques de color
   desplazados, marcos y líneas finas, composición asimétrica y entradas en
   barrido (wipe). Rellena mockups / superpuestos / fondoImg / extra y encajan solos. */
function bandcamp(p) {
  const m = i => p.mockups?.[i] || '';
  const sp = p.superpuestos || [];
  const x = p.extra || [];
  const CIAN = p.fondo, BLANCO = '#ffffff', HUESO = '#f2f2ee';
  const prop = (i, area, z, rot, vel) =>
    sp[i] ? [{ src: sp[i], area, z, rot, vel, mockup: true, cls: 'libre sombra' }] : [];
  const areasExtra = ['1/1/8/6', '5/5/13/10', '1/9/8/13'];
  const hayMas = m(3) || x.length;
  return [
    { fondo: CIAN, color: '#fff', ar: '16/8', anim: 'wipe', items: [
      { texto: 'ficha', area: '2/1/5/13', z: 3, categoria: true,
        css: 'align-items:flex-end;text-align:right' },
      { src: p.logo, ph: 'Logo (PNG sin fondo)', area: '4/2/13/12', z: 2, logoGrande: true },
    ]},
    { fondo: BLANCO, color: '#111', ar: '16/10', anim: 'wipe', items: [
      { deco: 'regla', area: '6/1/7/13', z: 1, css: 'color:rgba(0,0,0,.25)' },
      { deco: 'caja', area: '5/6/13/13', z: 1, css: `background:${CIAN}` },
      { src: p.resumen, ph: 'Mockup principal (PNG sin fondo)', area: '1/6/11/13', z: 3, vel: .08, mockup: true, cls: 'libre sombra-suave', css: 'translate:calc(-3rem) var(--py,0)' },
      { texto: 'descripcion', area: '7/1/13/5', z: 4, css: 'justify-content:flex-end' }
    ]},
    { fondo: CIAN, color: '#fff', ar: '16/8', anim: 'wipe', items: [
      { src: 'assets/chladni.png', area: '3/1/11/13', z: 1, cls: 'libre' },
      { deco: 'marco', area: '2/3/12/10', z: 2, css: 'color:rgba(255,255,255,.55)' },
      { src: m(0), ph: 'Mockup 1 (PNG sin fondo)', area: '1/1/9/7', z: 3, vel: .08, mockup: true, cls: 'libre sombra' },
      { src: m(1), ph: 'Mockup 2 (PNG sin fondo)', area: '4/6/13/13', z: 4, vel: -.1, mockup: true, cls: 'libre sombra' },
      ...prop(0, '6/3/11/8', 5, -6, .14),
      ...prop(1, '2/9/6/12', 5, 5, -.14)
    ]},
    { fondo: HUESO, color: '#111', ar: '16/9', anim: 'wipe', items: [
      { src: p.fondoImg, ph: 'Imagen de fondo', area: '1/4/13/13', z: 1, cover: true, vel: .05 },
      { deco: 'caja', area: '9/1/13/4', z: 2, css: `background:${CIAN}` },
      { src: m(2), ph: 'Mockup 3 (PNG sin fondo)', area: '3/1/11/7', z: 3, vel: .18, mockup: true, cls: 'libre sombra' },
      ...prop(2, '8/6/12/9', 4, -4, .1),
      ...prop(3, '2/10/6/13', 4, 6, -.1)
    ]},
    ...(hayMas ? [{ fondo: BLANCO, color: '#111', ar: '16/10', anim: 'wipe', items: [
      ...x.slice(0, 3).map((src, i) => ({ src, area: areasExtra[i], z: 2 + i, vel: i % 2 ? -.1 : .08, cls: 'libre sombra' })),
      ...(m(3) ? [{ src: m(3), area: '5/9/13/13', z: 5, vel: -.12, mockup: true, cls: 'libre sombra' }] : [])
    ]}] : []),
    ...resto(x, 3)
  ];
}

/* Plantillas antiguas (por si creas un proyecto nuevo sin plantilla propia) */
function generica(p) {
  const m = i => p.mockups?.[i] || '';
  const c = i => p.carrusel?.[i] || '';
  return [
    { fondo: p.fondo, color: p.color, ar: '16/9', items: [
      { texto: 'titulo', area: '2/1/6/9', z: 4 },
      { texto: 'ficha', area: '2/10/5/13' },
      { src: p.logo, ph: 'Logo (PNG sin fondo)', area: '4/6/11/12', z: 2, vel: .12 },
      { src: m(0), ph: 'Mockup 1 (PNG sin fondo)', area: '7/1/13/7', z: 3, vel: -.08, mockup: true }
    ]},
    { ar: '16/10', items: [
      { texto: 'descripcion', area: '2/1/12/6', z: 2 },
      { src: p.resumen, ph: 'Resumen del proyecto', area: '1/5/13/13', compacta: true, vel: .06 }
    ]},
    { tipo: 'carrusel', imgs: [c(0), c(1), c(2), c(3)] },
    ...(p.extra || []).map(src => ({ tipo: 'imagen', src }))
  ];
}

function identidad(p) {
  return [
    portada(p),
    { ar: '16/10', items: [
      { texto: 'descripcion', area: '2/1/12/6', z: 2 },
      ...(p.resumen ? [{ src: p.resumen, area: '1/6/13/13', compacta: true, vel: .06 }] : [])
    ]},
    ...resto(p.extra || [], 0)
  ];
}

function renderItem(it, i, alt) {
  let st = `grid-area:${it.area};z-index:${it.z || 1};--d:${(i % 3) * 90}ms`;
  if (it.rot)  st += `;--rot:${it.rot}deg`;
  if (it.pos)  st += `;--pos:${it.pos}`;
  if (it.zoom) st += `;--zoom:${it.zoom}`;
  if (it.css)  st += `;${it.css}`;
  let inner;
  if (it.deco) inner = '';
  else if (it.texto === 'titulo') inner = `<p class="mut" data-t="categoria"></p><h2 id="modalTitulo" data-t="titulo"></h2>`;
  else if (it.texto === 'ficha') inner = `${it.categoria ? '<p class="mut" data-t="categoria"></p>' : ''}<p class="mut" data-t="anno"></p>${it.sinTags ? '' : '<p class="mut" data-t="tags"></p>'}`;
  else if (it.texto === 'descripcion') inner = `<p class="desc" data-t="descripcion"></p>`;
  else inner = it.src ? `<img src="${it.src}" alt="${alt}" loading="${it.eager ? 'eager' : 'lazy'}" />`
                      : `<div class="ph">${it.ph || ''}</div>`;
  const cls = 'it' + (it.texto ? ` texto t-${it.texto}` : '') + (it.categoria ? ' ficha-caruso' : '') + (it.centrada ? ' texto-centrado' : '') + (it.cover ? ' cover' : '') + (it.compacta ? ' compacta' : '') + (it.logoGrande ? ' logo-grande' : '') + (it.mockup ? ' mockup' : '') + (it.deco ? ` deco d-${it.deco}` : '') + (it.cls ? ` ${it.cls}` : '');
  return `<div class="${cls}" style="${st}"${it.vel ? ` data-vel="${it.vel}"` : ''}>${inner}</div>`;
}

function renderEscena(e, alt, fondo, color) {
  const bg = e.fondo || e.bg || fondo;
  const fg = e.color || color;
  const colors = `background:${bg};color:${fg};`;
  if (e.tipo === 'imagen')
    return `<div class="escena imagen mockup" style="${colors}"><img class="it" src="${e.src}" alt="${alt}" loading="lazy" /></div>`;
  if (e.tipo === 'carrusel')
    return `<div class="escena carrusel" style="${colors}"><div class="riel">${e.imgs.map((s, i) =>
      `<div class="it" style="--d:${i * 90}ms">${s ? `<img src="${s}" alt="${alt}" loading="lazy" />` : '<div class="ph">Imagen</div>'}</div>`).join('')}</div></div>`;
  const st = `--ar:${e.ar || '16/9'};--rows:${e.filas || 12};--scene-bg:${bg};${colors}${e.css || ''}`;
  return `<div class="escena${e.anim ? ' anim-' + e.anim : ''}" style="${st}">${e.items.map((it, i) => renderItem(it, i, alt)).join('')}</div>`;
}

function fillModalText(id) {
  const p = proyectos[id], en = lang === 'en';
  const v = {
    categoria: en ? p.categoria_en : p.categoria, titulo: p.titulo,
    anno: en ? p.anno_en : p.anno, descripcion: en ? p.descripcion_en : p.descripcion,
    tags: p.tags.join(' · ')
  };
  $$('[data-t]', modal).forEach(el => { el.textContent = v[el.dataset.t]; });
}

/* Aparición al hacer scroll + parallax */
let io, raf = 0;
function updateCloseButtonTextColor() {
  const close = $('#modalCerrar');
  if (!close) return;
  const y = close.getBoundingClientRect().top + close.offsetHeight / 2;
  const scene = $$('.escena', modal).find(el => {
    const rect = el.getBoundingClientRect();
    return rect.top <= y && rect.bottom > y;
  });
  if (!scene) return;
  const background = getComputedStyle(scene).backgroundColor;
  const channels = background.match(/\d+(?:\.\d+)?/g);
  if (!channels || channels.length < 3) return;
  const [red, green, blue] = channels.slice(0, 3).map(Number);
  const brightness = red * .299 + green * .587 + blue * .114;
  modal.style.setProperty('--texto-cerrar', brightness > 160 ? '#111' : '#fff');
}

function parallax() {
  raf = 0;
  updateCloseButtonTextColor();
  if (matchMedia('(max-width: 760px)').matches) return;
  const h = modal.clientHeight;
  $$('.escena', modal).forEach(esc => {
    const r = esc.getBoundingClientRect();
    if (r.bottom < 0 || r.top > h) return;
    $$('[data-vel]', esc).forEach(el => {
      const off = r.top + el.offsetTop + el.offsetHeight / 2 - h / 2; // distancia del elemento al centro de la pantalla
      el.style.setProperty('--py', `${(-off * el.dataset.vel).toFixed(1)}px`);
    });
  });
}
modal?.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(parallax); }, { passive: true });

function openModal(id) {
  const p = proyectos[id];
  if (!p) return;
  currentProject = id;
  modal.style.setProperty('--texto-cerrar', '#111');
  lienzo.innerHTML = (p.escenas || composicion(p)).map(e => renderEscena(e, p.titulo, p.fondo, p.color)).join('');
  fillModalText(id);
  modal.scrollTop = 0;
  modal.classList.add('on');
  updateCloseButtonTextColor();
  document.body.classList.add('bloqueado');
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    if (e.target.classList.contains('escena')) {
      $$('.it', e.target).forEach(el => el.classList.add('vis'));
    } else {
      e.target.classList.add('vis');
    }
    io.unobserve(e.target);
  }), { root: modal, rootMargin: '0px 0px -8% 0px', threshold: .1 });
  $$('.escena.anim-wipe', modal).forEach(el => io.observe(el));
  $$('.it', modal).filter(el => !el.closest('.anim-wipe')).forEach(el => io.observe(el));
  parallax();
}

function closeModal() {
  modal.classList.remove('on');
  document.body.classList.remove('bloqueado');
  currentProject = null;
}

$$('.fila[data-id]').forEach(fila => {
  fila.addEventListener('click', e => { e.preventDefault(); openModal(fila.dataset.id); });
});
$('#modalCerrar')?.addEventListener('click', closeModal);

/* ---------- Lightbox de la galería ---------- */
$$('.foto-sub').forEach(btn => {
  btn.addEventListener('click', () => {
    const img = $('img', btn);
    $('img', lightbox).src = img.src;
    $('img', lightbox).alt = img.alt;
    lightbox.classList.add('on');
    document.body.classList.add('bloqueado');
  });
});
lightbox.addEventListener('click', () => {
  lightbox.classList.remove('on');
  if (!modal?.classList.contains('on')) document.body.classList.remove('bloqueado');
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (lightbox.classList.contains('on')) lightbox.click();
  else if (modal?.classList.contains('on')) closeModal();
});

/* ---------- Inicio ---------- */
updateToggles();
setLang(lang);
