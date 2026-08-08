import { Translations } from '../types';

const es: Translations = {
  htmlLang: 'es',
  languageName: 'Español',
  metaTitle: 'Cortar Sprites — Divide hojas de sprites gratis y en línea',
  metaDescription:
    'Divide hojas de sprites, packs de stickers e imágenes en cuadrícula en archivos separados desde tu navegador. Filas y columnas a medida, recorte de bordes, PNG o JPG, exportación a GIF animado y descarga en ZIP. Sin subir nada y sin registro.',

  title: 'Cortar Sprites',
  subtitle: 'Divide tus hojas de sprites en imágenes individuales al instante.',
  uploadTitle: 'Arrastra una imagen aquí o haz clic para elegirla',
  uploadDesc: 'PNG, JPG, JPEG, WEBP, GIF',
  uploadHint: 'Todo ocurre en tu equipo: la imagen nunca sale de este dispositivo.',
  settings: 'Configuración',
  rows: 'Filas',
  cols: 'Columnas',
  format: 'Formato de salida',
  trimSettings: 'Recortar bordes (px)',
  trimX: 'Horizontal',
  trimY: 'Vertical',
  slicePreview: 'Vista previa del corte',
  downloadAll: 'Descargar todo en ZIP',
  settingsShort: 'Ajustes',
  downloadAllShort: 'Descargar ZIP',
  reset: 'Restablecer',
  replaceImage: 'Cambiar imagen',
  startOver: 'Empezar de nuevo',
  dropToReplace: 'Suelta para reemplazar la imagen actual',
  processing: 'Procesando...',
  noImage: 'Sube una imagen para empezar',
  generated: 'Imágenes generadas',
  width: 'Ancho',
  height: 'Alto',
  originalSize: 'Original',
  sliceSize: 'Cada corte',
  avgSize: 'de media',
  heroTitle: 'Divide una hoja de sprites en imágenes separadas',
  heroSubtitle:
    'Define la cuadrícula, recorta los márgenes y descarga todos los fotogramas en un ZIP o expórtalos como GIF animado. Todo funciona dentro de tu navegador.',
  howToUse: 'Cómo se usa',
  gotIt: 'Entendido, empecemos',
  close: 'Cerrar',
  downloadSlice: 'Descargar este corte',

  gifSection: 'GIF animado',
  fps: 'Fotogramas por segundo',
  gifLoop: 'Reproducción',
  gifLoopForever: 'En bucle',
  gifLoopOnce: 'Una sola vez',
  gifPreview: 'Vista previa de la animación',
  play: 'Reproducir',
  pause: 'Pausar',
  generateGif: 'Generar GIF',
  encodingGif: 'Generando',
  downloadGif: 'Descargar GIF',
  gifReady: 'GIF generado',
  gifNeedsFrames: 'Se necesitan al menos 2 cortes para animar.',

  featuresTitle: 'Qué hace',
  customGrid: 'Cuadrícula a medida',
  customGridDesc:
    'Corta cualquier imagen indicando filas y columnas, con una guía superpuesta que muestra al momento por dónde pasan los cortes.',
  smartTrimming: 'Recorte de bordes',
  smartTrimmingDesc:
    'Quita un número fijo de píxeles en cada casilla para eliminar líneas divisorias, marcos o el espacio entre fotogramas.',
  instantZip: 'ZIP al instante',
  instantZipDesc:
    'Descarga todos los fotogramas en un único archivo, nombrados por fila y columna, o guarda cualquier corte por separado.',
  gifExport: 'GIF animado',
  gifExportDesc:
    'Reproduce los fotogramas a la velocidad que quieras y exporta la secuencia completa como un GIF en bucle, con transparencia incluida.',

  howToTitle: 'Cómo dividir una imagen en cuatro pasos',
  howToSubtitle: 'Sin cuenta, sin instalar nada y sin esperas de subida.',
  steps: [
    {
      title: 'Añade tu imagen',
      desc: 'Arrastra un archivo a la página o haz clic para elegirlo. Funciona con PNG, JPG, WEBP y GIF.',
    },
    {
      title: 'Indica filas y columnas',
      desc: 'Escribe el tamaño de la cuadrícula o elige un valor predefinido. La vista previa se actualiza mientras escribes, así puedes comprobar la alineación.',
    },
    {
      title: 'Recorta los bordes',
      desc: 'Si la hoja tiene líneas divisorias o márgenes, sube el recorte horizontal y vertical hasta que la guía roja quede pegada al dibujo.',
    },
    {
      title: 'Descarga',
      desc: 'Elige PNG o JPG y guarda todo en un ZIP, o comprueba los fotogramas como animación y expórtalos en GIF.',
    },
  ],

  useCasesTitle: 'Usos habituales',
  useCasesSubtitle: 'Cualquier imagen dispuesta en una cuadrícula regular se puede dividir aquí.',
  useCases: [
    {
      title: 'Hojas de sprites de videojuegos',
      desc: 'Separa un ciclo de caminado o una tira de animación en fotogramas numerados, listos para tu motor o tu herramienta de animación.',
    },
    {
      title: 'Packs de stickers y emojis',
      desc: 'Convierte una lámina de stickers en archivos independientes para las apps de mensajería que piden una imagen por sticker.',
    },
    {
      title: 'Publicaciones en cuadrícula de Instagram',
      desc: 'Corta una foto panorámica en piezas de 3×1 o 3×3 que encajan como una sola imagen en tu perfil.',
    },
    {
      title: 'Escaneos y fotos de producto',
      desc: 'Separa de una sola pasada una página con varias fotos escaneadas o varios productos.',
    },
    {
      title: 'Colecciones de iconos y avatares',
      desc: 'Devuelve una lámina de iconos exportada desde tu programa de diseño a los archivos individuales que necesitas.',
    },
    {
      title: 'Atlas de texturas',
      desc: 'Extrae piezas equidistantes de un tileset o un atlas de texturas sin abrir un editor de imágenes.',
    },
  ],

  privacyTitle: 'Tus imágenes no salen de tu dispositivo',
  privacyBody:
    'El corte se hace en el navegador con la API Canvas. No se sube nada, no se guarda nada y no hay ningún servidor que pueda filtrarlo. Puedes desconectarte de la red y la herramienta sigue funcionando.',
  formatsTitle: 'Formatos y límites',
  formatsBody:
    'Lee PNG, JPG, JPEG, WEBP y GIF (solo el primer fotograma). Exporta en PNG sin pérdida y con transparencia, o en JPG con calidad 0,9 para archivos más ligeros. Los fotogramas también pueden unirse en un GIF animado; ten en cuenta que la transparencia del GIF es de 1 bit, así que los bordes suavizados quedan totalmente opacos o totalmente transparentes. Se admiten cuadrículas de hasta 50×50 y las imágenes muy grandes solo dependen de la memoria disponible.',

  faqTitle: 'Preguntas frecuentes',
  faq: [
    {
      q: '¿Se suben mis imágenes a algún sitio?',
      a: 'No. Todo el proceso ocurre en tu navegador mediante la API Canvas. Tus archivos nunca pasan por un servidor.',
    },
    {
      q: '¿Se mantiene la transparencia?',
      a: 'Sí, si exportas en PNG. El JPG no tiene canal alfa, por lo que las zonas transparentes acaban con un fondo sólido: elige PNG para sprites de videojuegos y stickers.',
    },
    {
      q: '¿Qué pasa si mis casillas no son exactamente iguales?',
      a: 'La imagen se divide en casillas iguales, así que una disposición irregular no encajará del todo. Si los marcos tienen un grosor constante puedes compensarlo con el recorte de bordes; si no, recorta antes la imagen original.',
    },
    {
      q: '¿Cómo quito las líneas entre fotogramas?',
      a: 'Sube los valores de recorte horizontal y vertical. Cada casilla se recorta esa cantidad de píxeles por los cuatro lados, y la guía roja discontinua de la vista previa muestra lo que se va a conservar.',
    },
    {
      q: '¿Cómo se nombran los archivos?',
      a: 'Cada corte se llama slice_fila_columna, empezando por cero, así que slice_0_0 es el fotograma de arriba a la izquierda. Llegan dentro de una carpeta slices en el ZIP.',
    },
    {
      q: '¿Hay un límite de tamaño?',
      a: 'No hay un tope fijo. Las imágenes muy grandes y las cuadrículas densas consumen más memoria, así que las láminas enormes pueden ir lentas en dispositivos antiguos.',
    },
    {
      q: '¿Puedo dividir un GIF animado?',
      a: 'Como entrada solo se lee el primer fotograma. Lo contrario sí funciona por completo: una vez dividida la lámina, puedes reproducir los fotogramas y exportarlos como un GIF animado nuevo.',
    },
    {
      q: '¿Cómo convierto una hoja de sprites en un GIF animado?',
      a: 'Ajusta las filas y las columnas para que cada casilla contenga un fotograma, elige los fotogramas por segundo y pulsa Generar GIF. Se reproducen en orden de lectura, de izquierda a derecha y de arriba abajo, y puedes dejarlo en bucle o que se reproduzca una sola vez.',
    },
    {
      q: '¿Tiene algún coste?',
      a: 'No. La herramienta es gratuita, no necesita cuenta y no pone marcas de agua ni límites de exportación.',
    },
  ],

  footerNote: 'Funciona por completo en tu navegador. Sin subidas y sin cuentas.',
  switchLanguage: 'Idioma',
};

export default es;