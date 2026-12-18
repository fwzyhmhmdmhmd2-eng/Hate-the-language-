import type { Native, Target } from "./types";

const T = {
  tagline: {
    ar: "Hate the language, learn it lazily, you lazy!",
    es: "Hate the language, learn it lazily, you lazy!",
  },
  iSpeak: { ar: "أتحدث", es: "Hablo" },
  forced: { ar: "مُجبَر على تعلّم", es: "Me obligan a aprender" },
  muteSound: { ar: "كتم الصوت", es: "Silenciar sonidos" },
  unmuteSound: { ar: "تشغيل الصوت", es: "Activar sonidos" },
  greetNew: {
    ar: "أوه، وجه جديد. أنا دودو. لنُنهِ هذه الـ 20 دقيقة من التعذيب عشان أرجع أنام.",
    es: "Vaya, una cara nueva. Soy Dodo. Acabemos con estos 20 minutos de tortura para que pueda volver a dormir.",
  },
  greetBack: {
    ar: "أوه، أهلاً بعودتك. لنُنهِ هذه الـ 20 دقيقة من التعذيب عشان أرجع أنام.",
    es: "Oh, mira quién volvió. Acabemos con estos 20 minutos de tortura para que pueda volver a dormir.",
  },
  absentRoast: {
    ar: "براحتك، خليك فاشل كده مش هكلمك!",
    es: "¡Tómate tu tiempo, sigue siendo un vago así y ni te hablo!",
  },
  survived: { ar: "جلسات نجوتَ منها: {n}", es: "Sesiones sobrevividas: {n}" },
  resumeTitle: { ar: "جلستك لم تكتمل", es: "Tienes una sesión a medias" },
  resume: { ar: "أكمل الجلسة", es: "Continuar sesión" },
  discard: { ar: "تجاهل", es: "Ignorar" },
  // 2-tab home screen
  tabFree: { ar: "✍️ اكتب أو الصق (مساحتك الحرة)", es: "✍️ Escribe o pega (tu espacio libre)" },
  tabMood: { ar: "😴 مزاج دودو (مكتبة المود)", es: "😴 El humor de Dodo (biblioteca)" },
  pasteTitle: { ar: "الصق مشهدك", es: "Pega tu escena" },
  pasteHint: {
    ar: "اكتب أو الصق أي اقتباس من رواية، حوار فيلم، كلمات أغنية، أو موقف حقيقي بالعربي أو الإسباني أو الإنجليزي — وهنترجمه تلقائيًا للإنجليزي.",
    es: "Escribe o pega tu cita favorita de una novela, diálogo de película, canción o situación real en AR/ES/EN — la traducimos automáticamente al inglés.",
  },
  pastePlaceholder: {
    ar: "اكتب أو الصق هنا بالعربي أو الإسباني أو الإنجليزي…",
    es: "Escribe o pega aquí en español, árabe o inglés…",
  },
  pasteStart: { ar: "ابدأ بهذا المشهد", es: "Empezar con esta escena" },
  pasteLoading: { ar: "دودو يترجم نصّك وهو يتثاءب…", es: "Dodo traduce tu texto entre bostezos…" },
  pasteTooShort: {
    ar: "ده قصير أوي حتى بمقاييسي. اكتب 3 كلمات على الأقل.",
    es: "Eso es corto hasta para mí. Escribe al menos 3 palabras.",
  },
  translateFallback: {
    ar: "الترجمة التلقائية غير متاحة الآن. فتحنا لك المشهد عشان تقرأه وتسمعه.",
    es: "La traducción automática no respondió ahora. Abrimos la escena igual para leerla y escucharla.",
  },
  vibesTitle: { ar: "مكتبة المود الجاهزة", es: "Biblioteca de escenas listas" },
  vibesHint: { ar: "اختر مزاجك وابدأ بضغطة واحدة.", es: "Elige tu humor y empieza con un clic." },
  catMovie: { ar: "🎬 مشاهد أفلام", es: "🎬 Escenas de películas" },
  catNovel: { ar: "📖 اقتباسات روايات", es: "📖 Citas de novelas" },
  catSong: { ar: "🎵 مقاطع أغاني", es: "🎵 Letras de canciones" },
  catComedy: { ar: "😂 نكت ومواقف كوميدية", es: "😂 Chistes y comedia" },
  // Pocket notebook
  pocketOpen: { ar: "دفتر جمل النجاة", es: "Cuaderno de supervivencia" },
  pocketEmpty: {
    ar: "دفترك فاضي! اضغط على أيقونة القلب أو الحفظ بجانب أي جملة أو كلمة أثناء الجلسة.",
    es: "¡Tu cuaderno está vacío! Toca el corazón o marcador junto a cualquier frase o palabra durante la sesión.",
  },
  pocketSaved: { ar: "تم الحفظ في دفتر جمل النجاة!", es: "¡Guardado en tu cuaderno de supervivencia!" },
  pocketRemoved: { ar: "تمت الإزالة من الدفتر.", es: "Quitado del cuaderno." },
  pocketSaveAria: { ar: "حفظ في دفتر جمل النجاة", es: "Guardar en el cuaderno" },
  pocketRemoveAria: { ar: "إزالة من دفتر جمل النجاة", es: "Quitar del cuaderno" },
  // 30-Second Memory Check
  quizBadge: { ar: "اختبار الذاكرة · 30 ثانية", es: "Chequeo de memoria · 30 s" },
  quizIntro: {
    ar: "استنى يا كسول.. قبل ما نبدأ، خلينا نشوف مخك السمكة افتكر حاجة من المرة اللي فاتت ولا كله اتبخر!",
    es: "Espera, perezoso... antes de empezar, veamos si tu memoria de pez recuerda algo de la última vez o si ya se evaporó todo.",
  },
  quizProgress: { ar: "سؤال {a} من {b}", es: "Pregunta {a} de {b}" },
  quizRight: { ar: "معجزة! لسه فاكرها!", es: "¡Milagro! ¡Aún la recuerdas!" },
  quizWrong: {
    ar: "كنت متوقع.. ذاكرتك محتاجة إنعاش.",
    es: "Lo sabía... tu memoria necesita reanimación.",
  },
  quizNext: { ar: "السؤال التالي", es: "Siguiente pregunta" },
  quizStartSession: { ar: "يلا نبدأ المشهد (1A)", es: "Empezar la escena (1A)" },
  quizSkip: { ar: "تخطي / Skip (أنا ناسي أصلاً)", es: "Saltar / Skip (ni me acuerdo)" },
  // Session chrome
  startScene: { ar: "ابدأ", es: "Empezar" },
  quit: { ar: "خروج", es: "Salir" },
  pauseTimer: { ar: "إيقاف المؤقت", es: "Pausar el reloj" },
  resumeTimer: { ar: "تشغيل المؤقت", es: "Reanudar el reloj" },
  timeUp: {
    ar: "انتهت العشرون دقيقة. تستطيع التوقف… أو الاستمرار إن كنت تحب العذاب.",
    es: "Se acabaron los 20 minutos. Puedes parar… o seguir si te gusta sufrir.",
  },
  step1: { ar: "المشهد", es: "La escena" },
  step2: { ar: "الأساسيات", es: "Lo esencial" },
  step3: { ar: "التمثيل", es: "Doblaje" },
  step4: { ar: "الكتابة", es: "Escritura" },
  toNext: { ar: "انتهيت، التالي", es: "Listo, siguiente" },
  toNap: { ar: "استراحة سريعة مع دودو", es: "Pequeña siesta con Dodo" },
  finish: { ar: "أعطني شهادتي", es: "Dame mi certificado" },
  // Step 1A & 1B
  phase1A: { ar: "1A · استماع أعمى", es: "1A · Escucha ciega" },
  phase1B: { ar: "1B · قراءة صامتة", es: "1B · Lectura silenciosa" },
  blindDodo: {
    ar: "خبّيت النص عليك. اسمع فقط زي ما بيحصل في الحقيقة، وبعدين قولي فهمت كام %.",
    es: "Escondí el texto. Solo escucha como en la vida real y dime cuánto entendiste.",
  },
  blindHidden: { ar: "النص مخفي مؤقتًا — ركّز بأذنك!", es: "Texto oculto por ahora — ¡usa solo el oído!" },
  blindQuestion: { ar: "كم فهمت من المشهد؟", es: "¿Cuánto entendiste de la escena?" },
  blindRevealBtn: { ar: "اكشف النص وانتقل إلى 1B", es: "Mostrar texto e ir a 1B" },
  s1Dodo: {
    ar: "دلوقتي اقرأ بصمت (مفيش صوت هنا!). اضغط على أي جملة لترى ترجمتها، واحفظ اللي تعجبك بعلامة القلب.",
    es: "Ahora lee en silencio (¡sin audio aquí!). Toca cualquier frase para ver su traducción y guarda tus favoritas con el corazón.",
  },
  audioLockedNote: {
    ar: "الاستماع كان في 1A — اقرأ بصمت!",
    es: "El audio fue en 1A — ¡lee en silencio!",
  },
  summaryLabel: {
    ar: "لخّص ما فهمته في جملة أو جملتين",
    es: "Resume lo que entendiste en una o dos frases",
  },
  summaryPlaceholder: {
    ar: "اكتب ملخصك السريع هنا (عربي، إسباني أو إنجليزي)…",
    es: "Escribe tu resumen rápido aquí (español, árabe o inglés)…",
  },
  summaryBtn: { ar: "رد يا دودو", es: "Reacciona, Dodo" },
  listen: { ar: "استمع", es: "Escuchar" },
  stop: { ar: "أوقِف", es: "Parar" },
  speed: { ar: "السرعة", es: "Velocidad" },
  simplify: { ar: "تبسيط النص (وضع A2)", es: "Simplificar texto (modo A2)" },
  simplifyUnavailable: { ar: "لا توجد نسخة مبسّطة لهذا المشهد.", es: "No hay versión simple para esta escena." },
  noTranslation: { ar: "لا توجد ترجمة لهذه الجملة.", es: "No hay traducción para esta frase." },
  ttsUnsupported: {
    ar: "هذا المتصفح لا يستطيع القراءة بصوت. افتح الموقع في Chrome أو Safari.",
    es: "Este navegador no puede leer en voz alta. Abre el sitio en Chrome o Safari.",
  },
  voiceMale: { ar: "👨 صوت راجل", es: "👨 Voz de hombre" },
  voiceFemale: { ar: "👩 صوت ست", es: "👩 Voz de mujer" },
  voiceLabel: { ar: "الصوت", es: "Voz" },
  // Step 2
  s2Dodo: {
    ar: "بضع كلمات وقاعدة واحدة فقط. حتى أنا أستطيع تحمّل ذلك.",
    es: "Unas pocas palabras y una sola regla. Hasta yo puedo soportarlo.",
  },
  vocabTitle: { ar: "كلمات وتعابير مفيدة", es: "Palabras y expresiones útiles" },
  grammarTitle: { ar: "قاعدة واحدة، بلا محاضرات", es: "Una sola regla, sin sermones" },
  example: { ar: "مثال", es: "Ejemplo" },
  noEssentials: {
    ar: "المشهد الحر قصير فركزنا على القراءة والتمثيل. احفظ أي جملة تعجبك في دفترك!",
    es: "Tu escena libre va directo al grano. ¡Guarda tus frases favoritas en el cuaderno!",
  },
  // Step 3
  s3Dodo: {
    ar: "الآن مثِّل. عشرون ثانية وثلاث محاولات لكل جملة. أبهِرني، أو على الأقل لا توقظني.",
    es: "Ahora actúa. Veinte segundos y tres intentos por frase. Sorpréndeme, o al menos no me despiertes.",
  },
  hearOriginal: { ar: "الأصل", es: "Original" },
  record: { ar: "🎤 افتح المايك وجرّب تنطق", es: "🎤 Abre el micro y pronuncia" },
  stopRec: { ar: "إيقاف التسجيل", es: "Detener grabación" },
  playMine: { ar: "شغِّل صوتي", es: "Oír mi voz" },
  tryN: { ar: "المحاولة {n}", es: "Intento {n}" },
  triesLeft: { ar: "المحاولات المتبقية: {n}", es: "Intentos restantes: {n}" },
  noTries: { ar: "انتهت محاولاتك الثلاث. ارتَح.", es: "Se acabaron tus tres intentos. Descansa." },
  micDenied: {
    ar: "المتصفح قافل المايك حالياً — فعّل إذن المايك من علامة القفل 🔒 جنب رابط الموقع فوق، أو اختار وضع الكتم تحت.",
    es: "El navegador tiene el micrófono bloqueado — actívalo desde el candado 🔒 junto al enlace del sitio arriba, o elige el modo silencio abajo.",
  },
  silentBtn: { ar: "مش هقدر أعمل صوت دلوقتي 🔇", es: "No puedo hablar ahora 🔇" },
  silentGlobal: {
    ar: "🔇 وضع الصامت (لو في مكان عام أو مش قادر تتكلم)",
    es: "🔇 Modo silencio (si estás en público o no puedes hablar)",
  },
  silentHint: {
    ar: "اهمس بيها أو اقرأها بصمت في دماغك، وبعدين علّم إنها اتمرّنت من غير مايك.",
    es: "Susúrrala o léela en silencio en tu cabeza y márcala como practicada sin micrófono.",
  },
  silentDone: { ar: "تمام، كمل الجلسة ✅", es: "Listo, sigue la sesión ✅" },
  silentMarked: {
    ar: "تمام! التمرين الصامت محسوب برضه. مخك شغال حتى لو صوتك مطفي.",
    es: "¡Listo! La práctica en silencio también cuenta. Tu cerebro trabaja aunque el audio esté apagado.",
  },
  heardText: { ar: "اللي المايك سمعه:", es: "Lo que escuchó el micro:" },
  // Step 4
  s4Dodo: {
    ar: "اكتب جملة أو جملتين بالإنجليزي: استخدم كلمة جديدة أو لخِّص المشهد. ثم أحكم عليك.",
    es: "Escribe una o dos frases en inglés: usa una palabra nueva o resume la escena. Luego te juzgo.",
  },
  writePlaceholder: { ar: "اكتب هنا بالإنجليزي…", es: "Escribe aquí en inglés…" },
  askDodo: { ar: "ما رأيك يا دودو؟", es: "Que opine Dodo" },
  thinking: { ar: "دودو يفكّر (ببطء)…", es: "Dodo está pensando (despacio)…" },
  corrected: { ar: "ملاحظة دودو", es: "Nota de Dodo" },
  writeFirst: { ar: "اكتب شيئًا أولًا. لا أقرأ الأفكار.", es: "Escribe algo primero. No leo mentes." },
  mockShort: {
    ar: "هذه ليست جملة، هذا تنهُّد. اكتب أربع كلمات على الأقل.",
    es: "Eso no es una frase, es un suspiro. Escribe al menos cuatro palabras.",
  },
  mockUsed: {
    ar: "استخدمتَ {n} من كلمات اليوم ({list})! أنا شبه فخور.",
    es: "¡Usaste {n} de las palabras de hoy ({list})! Estoy casi orgulloso.",
  },
  mockNone: {
    ar: "جملة مقبولة، لكنك تجنّبتَ كل كلمات اليوم بمهارة مدهشة.",
    es: "Frase aceptable, pero esquivaste todas las palabras de hoy con una habilidad asombrosa.",
  },
  vocabChips: { ar: "كلمات اليوم", es: "Palabras de hoy" },
  // Nap break (only between Step 2 & 3)
  napTitle: { ar: "قيلولة دودو", es: "La siesta de Dodo" },
  napText: {
    ar: "استراحة واحدة بس بين الخطوة التانية والتالتة. دودو بياخد قيلولة، وأنت اشرب بقّ مية.",
    es: "Un solo descanso entre los pasos 2 y 3. Dodo se echa una siesta; tú bebe agua.",
  },
  jokeBtn: { ar: "نكتة سخيفة ☕ / Cheesy Joke", es: "Chiste malo ☕ / Cheesy Joke" },
  jokeAnother: { ar: "هات واحدة أسخف ☕", es: "Otro aún peor ☕" },
  jokeWordplay: { ar: "شرح اللعب بالكلام:", es: "El juego de palabras:" },
  tipLabel: { ar: "نصيحة دودو الواقعية", es: "Consejo realista de Dodo" },
  tipNext: { ar: "نصيحة أخرى", es: "Otro consejo" },
  napWake: { ar: "أيقظ دودو وتابِع للتمثيل", es: "Despertar a Dodo e ir a doblaje" },
  // Certificate
  certTitle: { ar: "شهادة نجاة", es: "Certificado de supervivencia" },
  certLine: { ar: "نجا من 20 دقيقة من {lang}", es: "Sobrevivió a 20 minutos de {lang}" },
  certDodo: {
    ar: "نجوتَ. أنا مصدوم مثلك. خذ شهادتك ودعني أنام.",
    es: "Sobreviviste. Estoy tan sorprendido como tú. Toma tu certificado y déjame dormir.",
  },
  certAlt: { ar: "شهادة النجاة مع اقتباس الجلسة", es: "Certificado de supervivencia con la cita de la sesión" },
  certMaking: { ar: "دودو يرسم شهادتك…", es: "Dodo está dibujando tu certificado…" },
  download: { ar: "تنزيل الصورة", es: "Descargar imagen" },
  share: { ar: "مشاركة", es: "Compartir" },
  backHome: { ar: "العودة للرئيسية", es: "Volver al inicio" },
  // Survival Streak (anti-Duolingo: pauses, never resets)
  streakZero: { ar: "🛡️ صمدتَ 0 أيام من التعذيب", es: "🛡️ Has sobrevivido 0 días de tortura" },
  streakOne: { ar: "🛡️ صمدتَ يومًا واحدًا من التعذيب", es: "🛡️ Has sobrevivido 1 día de tortura" },
  streakMany: { ar: "🛡️ صمدتَ {n} أيام من التعذيب", es: "🛡️ Has sobrevivido {n} días de tortura" },
  streakPaused: {
    ar: "العداد وقف هنا عشان حضرتك اختفيت.. يلا نكمل!",
    es: "El contador se pausó porque desapareciste... ¡sigamos!",
  },
  // Tomorrow's Mystery Card
  mysteryTitle: { ar: "🔒 صندوق فضول دودو لبكرة", es: "🔒 Caja de curiosidad de Dodo para mañana" },
  mysteryHint: {
    ar: "دودو قفل لك سر إنجليزي لبكرة. ارجع افتحه لما تبدأ جلستك الجاية!",
    es: "Dodo guardó un secreto en inglés para mañana. ¡Vuelve cuando empieces tu próxima sesión!",
  },
  mysteryReadyTitle: { ar: "🔓 سر إنجليزي اتفتح لك النهاردة!", es: "🔓 ¡Un secreto en inglés se desbloqueó hoy!" },
  mysteryOpenBtn: { ar: "افتح الصندوق", es: "Abrir la caja" },
  mysteryHideBtn: { ar: "خفّي الصندوق", es: "Cerrar la caja" },
  emo1: { ar: "قُلها وكأنك منزعج", es: "Dilo como si estuvieras molesto" },
  emo2: { ar: "قُلها بدراما مبالغ فيها", es: "Dilo con drama exagerado" },
  emo3: { ar: "قُلها وكأنك نصف نائم", es: "Dilo medio dormido" },
  loading: { ar: "دودو يستيقظ…", es: "Dodo se está despertando…" },
  ytMood: { ar: "مشهد", es: "Escena" },
} as const;

export type TKey = keyof typeof T;

export function t(key: TKey, native: Native, vars?: Record<string, string | number>): string {
  let s: string = T[key][native];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}

const TARGET_NAMES: Record<Target, Record<Native, string>> = {
  en: { ar: "الإنجليزية", es: "inglés" },
};
export const targetName = (target: Target, native: Native) => TARGET_NAMES[target][native];
export const NATIVE_NAMES: Record<Native, string> = { ar: "العربية", es: "Español" };

const REC_LINES: Record<Native, string[]> = {
  ar: [
    "ليس سيئًا. سمعتُ أسوأ… من نفسي وأنا نائم.",
    "أداء يستحق جائزة. جائزة المشاركة.",
    "واو، كدتُ أفتح عينيّ.",
    "ممثّل عظيم. لا تترك دراستك مع ذلك.",
  ],
  es: [
    "No está mal. He oído cosas peores… de mí mismo, dormido.",
    "Una actuación de premio. El premio de participación.",
    "Guau, casi abro los ojos.",
    "Gran actor. Pero no dejes los estudios.",
  ],
};
export const recLine = (native: Native, n: number) => REC_LINES[native][n % REC_LINES[native].length] ?? "";
