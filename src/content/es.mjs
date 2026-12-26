// Todo lo que dice la portada en español. Entre asteriscos, lo que va en dorado.
export default {
  lang: 'es',
  locale: 'es_ES',
  date: 'es-ES',
  title: 'Visionara: tablero de sueños, diario y metas para 2027',
  description:
    'Haz tu tablero de sueños 2027 con tus propias fotos, conviértelo en metas y hábitos y escribe unas líneas al día. Gratis para iPhone, iPad y Android.',
  ogAlt: 'Un móvil con un tablero de sueños a medio montar, sobre un paisaje de papel',

  ui: {
    skip: 'Ir al contenido',
    home: 'Visionara, inicio',
    help: 'Ayuda',
    other: 'English',
    get: 'Descargar',
    week: 'La semana',
    appStore: 'App Store',
    googlePlay: 'Google Play',
    appStoreLong: 'Descargar Visionara en el App Store',
    googlePlayLong: 'Descargar Visionara en Google Play',
    privacy: 'Privacidad',
    terms: 'Términos',
    contact: 'Contacto',
    backTop: 'Volver al lunes',
    done: 'hecho',
  },

  days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
  letters: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  ids: ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'],
  topics: ['tu tablero de sueños', 'tu día', 'siempre a la vista', 'el diario', 'las metas', 'los temas', 'tu jardín'],

  hero: {
    title: 'Tu tablero de sueños *2027*',
    text: 'Reúne lo que quieres de este año en un tablero, con tus fotos y tus palabras. Luego dedícale unos minutos al día.',
    note: 'Descarga gratis. iPhone, iPad y Android.',
    cue: 'Sigue bajando y pasa una semana con ella',
    phone: 'El editor de Visionara con un tablero terminado: fotos del mar, de amigos, de una casa llena de plantas, de un globo y de un cachorro.',
    prints: ['Santorini, junio', 'Nuestras llaves', 'Ese viaje en coche'],
  },

  tuesday: {
    title: 'Tu día, en un *lugar tranquilo*',
    text: 'Abres la app y está todo: tu tablero, los planes de hoy y una pregunta pequeña.',
    question: '¿Cómo te sientes?',
    hint: 'Venga, toca una',
    moods: {
      happy: ['Feliz', 'Qué bien. El pétalo del martes ya está abierto.'],
      calm: ['En calma', 'En calma. Guárdate ese rato.'],
      neutral: ['Neutral', 'Ni bien ni mal también cuenta.'],
      sad: ['Triste', 'Los días tristes también abren un pétalo.'],
      angry: ['Enfado', 'Enfado. Mejor fuera que dentro.'],
      anxious: ['Ansiedad', 'Ansiedad. El jueves puedes escribirlo.'],
      tired: ['Cansancio', 'Cansancio. Mañana toca algo tranquilo.'],
      excited: ['Ilusión', '¡Ilusión! Guarda un poco para el viernes.'],
    },
    phone: 'La pantalla Hoy de Visionara: la fecha, el tablero, una racha de 18 días y cómo te sientes.',
  },

  wednesday: {
    title: 'Tus sueños, siempre *a la vista*',
    text: 'Convierte tu tablero en fondo de pantalla y lo verás cada vez que mires la hora. O pon un widget en tu pantalla de inicio.',
    phone: 'La pantalla de bloqueo de un móvil con el tablero de sueños como fondo.',
    widget: 'Mi vida ideal y metas 2027',
    quote: 'Cada día crezco un poco más.',
    streak: 'días',
    streakNote: 'Hoy ya has escrito',
    best: 'Récord: 18',
  },

  thursday: {
    title: 'Escríbelo y *siéntete mejor*',
    text: 'Con tres líneas basta. Y si prefieres hablar, graba un audio y pásalo a texto.',
    mood: 'En calma',
    saved: '21:32',
    entry: [
      'Hoy he corrido junto al mar antes de trabajar. Agradezco las cosas pequeñas: el sol, un buen café y una mañana tranquila.',
    ],
    spoken: 'Y por fin le he contado lo del viaje a mi hermana. Al decirlo en voz alta me ha parecido de verdad.',
    audio: 'Audio',
    turn: 'Pasar a texto',
    turned: 'Ya está en la hoja',
    chatTitle: 'O háblalo',
    chatText: 'El acompañante IA conoce tu diario y tus metas, así que nunca empiezas de cero.',
    chatName: 'Acompañante IA',
    chatSub: 'Conoce tu diario y tus metas',
    chat: [
      ['me', 'Empiezo mis metas con ganas y a las dos semanas lo dejo.'],
      ['it', 'Es muy habitual, Lucía, y no dice nada malo de ti. ¿Qué meta te importa más ahora mismo?'],
      ['me', 'Correr. Quiero hacer una media maratón el año que viene.'],
      ['it', 'Veo en tu diario que te sientes feliz los días que corres junto al mar. Empecemos por ahí: tres salidas cortas por semana.'],
    ],
    chatNote: 'Guardado solo en tu móvil · No es un terapeuta',
  },

  friday: {
    title: 'Convierte sueños en *logros diarios*',
    text: 'Cuelga una meta de cualquier foto: una cifra que alcanzar, un hábito o algo que hacer una vez. Luego, haz lo de hoy.',
    hint: 'Márcalas, a ver qué pasa',
    board: 'Mi visión 2027',
    left: ['Quedan {n} hoy', 'Queda 1 hoy', 'Lo de hoy, hecho'],
    goals: [
      { kind: 'check', title: 'Meditar 10 minutos', before: 'racha de 12 días', after: 'racha de 13 días', color: '#3F8A6B' },
      { kind: 'check', title: 'Correr', before: '1/3 esta semana · racha de 3 semanas', after: '2/3 esta semana · racha de 3 semanas', tally: 1, color: '#C2543D' },
      { kind: 'plus', title: 'Ahorrar para mi viaje', before: '2150 / 3000 €', after: '2200 / 3000 €', from: 71.7, to: 73.4, color: '#A87B12' },
    ],
    summit: '¡Has llegado!',
  },

  saturday: {
    title: 'Un tablero para *cada sueño*',
    text: 'Elige un tema y la app te prepara una primera versión. Cambia las fotos y las frases y mueve lo que quieras hasta que se parezca a ti.',
    boards: { love: 'Amor', wellness: 'Bienestar', home: 'Hogar', travel: 'Viajar' },
    alt: 'Un tablero con el tema «{theme}»',
  },

  sunday: {
    title: 'Mira cómo *creces*',
    text: 'Cada semana planta una flor en tu jardín, con un pétalo por cada día que anotaste algo. ¿Te saltaste uno? No se marchita nada.',
    yours: 'Esta es la tuya. Acabas de pasar aquí una semana.',
  },

  year: {
    title: '365 días pasarán *de todos modos*',
    today: 'Hoy es el día {n} de {total}.',
    text: 'El año pasa con un plan o sin él. Así se ve con uno.',
    play: 'Ver el vídeo',
    length: '30 segundos',
    video: 'hSrtA0e7Ky4',
    frame: 'Vídeo de Visionara: 365 días',
    note: 'El vídeo se ve desde YouTube, que puede guardar datos en tu navegador.',
  },

  privacy: {
    title: 'Lo que escribes es *tuyo*',
    facts: [
      ['Se queda en tu móvil', 'El diario, los ánimos, los tableros y las metas se guardan en tu dispositivo. Solo van a la nube con PRO, como copia de seguridad.'],
      ['El acompañante pregunta antes', 'Antes de la primera conversación, la app te explica qué envía a OpenAI para responderte y espera a que digas que sí.'],
      ['Puedes ponerle llave', 'Abre Visionara con un PIN de 6 dígitos, con tu cara o con tu huella.'],
      ['Puedes irte', 'Elimina tu cuenta desde los ajustes de la app cuando quieras.'],
    ],
    honest: 'La versión gratis lleva anuncios, y medimos cómo se usa la app para mejorarla.',
    link: 'Lee exactamente qué recogemos',
  },

  faq: {
    title: 'Buenas preguntas',
    items: [
      ['¿Es gratis?', 'Sí. La versión gratis lleva anuncios y tiene límites en los tableros, las listas, las búsquedas de imágenes, los audios que pasas a texto y las conversaciones con el acompañante. PRO quita los anuncios y esos límites, añade la copia en la nube y abre todos los widgets. Es una suscripción mensual o anual, y la app te enseña el precio antes de pagar.'],
      ['¿Puedo usar mis fotos?', 'Sí, directamente de tu galería. También puedes buscar fotos gratis dentro de la app o empezar con un tema y cambiar las cosas después.'],
      ['¿El acompañante es un terapeuta?', 'No. Es una IA con la que pensar en voz alta. Puede equivocarse y no sustituye a un profesional. Si estás en peligro o piensas en hacerte daño, llama al número de emergencias de tu país.'],
      ['¿Y si cambio de móvil?', 'Con PRO, inicia sesión en el móvil nuevo y tu diario, tus tableros y tus listas vuelven desde la copia. Sin PRO no hay copia en la nube: lo que has hecho se queda en el móvil antiguo.'],
      ['¿En qué móviles funciona?', 'En iPhone y iPad con iOS 16.4 o posterior, y en Android 7 o posterior. La app habla 15 idiomas.'],
      ['¿Cómo cancelo PRO?', 'Desde tus suscripciones del App Store o de Google Play. Conservas PRO hasta que termine el periodo que ya has pagado.'],
    ],
    more: 'Más ayuda',
  },

  download: {
    title: 'El día uno puede ser *hoy*',
    text: 'Descarga Visionara y cuelga tu primera foto.',
    scan: 'Escanéalo con el móvil',
    qr: 'Código QR que abre Visionara en la tienda de tu móvil',
  },

  footer: { made: 'Visionara la hace SerenityTech, en España.' },

  pages: {
    contents: 'En esta página',
    updated: 'Actualizado el {date}',
  },

  notFound: {
    title: 'Esta página *se fue a la deriva*',
    text: 'Puede que la dirección haya cambiado o que la página no haya existido nunca.',
    back: 'Volver al principio',
  },

  get: {
    title: 'Descarga *Visionara*',
    page: 'Descarga Visionara para iPhone, iPad y Android',
    text: 'Si tu tienda no se abre sola, elige una.',
  },
};
