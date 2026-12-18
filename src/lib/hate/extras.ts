import type { Native } from "./types";

export interface CheesyJoke {
  setup: string;
  punchline: string;
  translation: Record<Native, string>;
}

export const CHEESY_JOKES: CheesyJoke[] = [
  {
    setup: "Why don't scientists trust atoms?",
    punchline: "Because they make up everything.",
    translation: {
      ar: "ليه العلماء مش بيثقوا في الذرّات؟ عشان بتألف كل حاجة!",
      es: "¿Por qué los científicos no confían en los átomos? Porque lo inventan todo.",
    },
  },
  {
    setup: "I asked my dog what's two minus two.",
    punchline: "He said nothing.",
    translation: {
      ar: "سألت كلبي اتنين ناقص اتنين كام… مقالش حاجة!",
      es: "Le pregunté a mi perro cuánto es dos menos dos. No dijo nada.",
    },
  },
  {
    setup: "Why did the tomato turn red?",
    punchline: "Because it saw the salad dressing!",
    translation: {
      ar: "ليه الطماطم وشّها احمرّ؟ عشان شافت السلطة بتلبس!",
      es: "¿Por qué se sonrojó el tomate? ¡Porque vio a la ensalada vestirse!",
    },
  },
  {
    setup: "What do you call a sleeping dinosaur?",
    punchline: "A dino-snore!",
    translation: {
      ar: "تسمّي الديناصور النايم إيه؟ ديناصور بيشخّر!",
      es: "¿Cómo se llama un dinosaurio dormido? ¡Un dino-ronquido!",
    },
  },
  {
    setup: "I used to hate facial hair...",
    punchline: "but then it grew on me.",
    translation: {
      ar: "كنت بكره شعر الوش… بس مع الوقت طلعلي وحبيته!",
      es: "Antes odiaba la barba… hasta que me empezó a crecer el cariño.",
    },
  },
  {
    setup: "Why did the coffee file a police report?",
    punchline: "It got mugged!",
    translation: {
      ar: "ليه القهوة عملت محضر في القسم؟ عشان اتقلبت في مج!",
      es: "¿Por qué el café fue a la policía? ¡Porque le dieron un atraco con taza!",
    },
  },
  {
    setup: "What do you call a boomerang that doesn't come back?",
    punchline: "A stick.",
    translation: {
      ar: "تسمّي البوميرانج اللي مابيرجعش إيه؟ عصاية!",
      es: "¿Cómo se llama un búmeran que no vuelve? Un palo.",
    },
  },
  {
    setup: "My boss told me to have a good day...",
    punchline: "so I went home!",
    translation: {
      ar: "مديري قالي: «أتمنالك يوم سعيد»… فروّحت البيت!",
      es: "Mi jefe me deseó un buen día… ¡así que me fui a casa!",
    },
  },
];

export const SARCASTIC_TIPS: Record<Native, string[]> = {
  ar: [
    "الـ 20 دقيقة دول مجرد تسخين.. اقفل الترجمة العربي وأنت بتتفرج على مسلسلك النهاردة، مش هتموت لو مفهمتش كلمتين.",
    "الموقع ده مش سحر! روح اتكلم مع نفسك بالإنجليزي في المراية، أو خانق قطتك بالإنجليزي عشان لسانك يتعود.",
    "بطّل تحفظ قوائم كلمات كأنك داخل امتحان ثانوية. اسرق جملة واحدة تعجبك من أي فيلم واستعملها في الشات النهاردة.",
    "لو فضلت ساكت خايف تغلط في الجرامر، الأجنبي هيفكر إنك نايم زيي. اغلط بثقة!",
  ],
  es: [
    "Estos 20 minutos son solo calentamiento... apaga los subtítulos en español hoy mientras ves tu serie; no te vas a morir por no entender dos palabras.",
    "¡Este sitio no es magia! Ve a hablarte en inglés frente al espejo, o discute con tu gato en inglés para que se te suelte la lengua.",
    "Deja de memorizar listas de palabras como para un examen escolar. Róbate una sola frase de una película y úsala hoy en un chat.",
    "Si te quedas callado por miedo a equivocarte con la gramática, pensarán que estás dormido como yo. ¡Equivócate con confianza!",
  ],
};

export function tipAt(native: Native, index: number): string {
  const list = SARCASTIC_TIPS[native];
  return list[Math.abs(index) % list.length] ?? list[0] ?? "";
}

export function blindReaction(score: 0 | 50 | 100, native: Native): string {
  if (score === 100) {
    return native === "ar"
      ? "100% من غير ما تقرأ؟ يا إما عبقري يا إما بتبالغ. يلا نشوف النص."
      : "¿100% sin leer? O eres un genio o estás exagerando. Veamos el texto.";
  }
  if (score === 50) {
    return native === "ar"
      ? "50% مش وحش على ودن لسه صاحية. دلوقتي اقرأ بصمت."
      : "Un 50% no está mal para un oído recién despierto. Ahora lee en silencio.";
  }
  return native === "ar"
    ? "0%؟ تمام، على الأقل صريح. يلا نكشف النص عشان متبكيش."
    : "¿0%? Bueno, al menos eres sincero. Destapemos el texto antes de que llores.";
}

export function summaryReaction(summary: string, native: Native): string {
  const words = summary.trim().split(/\s+/).filter(Boolean).length;
  if (words < 3) {
    return native === "ar"
      ? "كده ملخص؟ ده اسم ملف مش جملة. زوّد كلمتين يا كسول."
      : "¿Eso es un resumen? Parece el nombre de un archivo. Añade dos palabras, vago.";
  }
  if (words > 28) {
    return native === "ar"
      ? "ما شاء الله كتبت رواية جديدة! خلاص فهمت إنك فهمت."
      : "¡Madre mía, escribiste otra novela! Vale, ya entendí que entendiste.";
  }
  return native === "ar"
    ? "تلخيص مقبول من كسول زيك.. دماغك لسه فيها أمل."
    : "Resumen aceptable para un vago como tú... tu cerebro aún tiene esperanza.";
}

export interface DodoSecret {
  kind: Record<Native, string>;
  teaser: Record<Native, string>;
  term: string;
  reveal: Record<Native, string>;
  example: string;
}

/** Rotating bank of funny/useful English secrets unlocked the next day. */
export const DODO_SECRETS: DodoSecret[] = [
  {
    kind: { ar: "فخ نطق محرج 😳", es: "Trampa de pronunciación 😳" },
    teaser: {
      ar: "كلمة بننطقها كل يوم ومعناها فضيحة لو غلطت في حرف!",
      es: "¡Una palabra que dices mal todos los días y te mete en un lío!",
    },
    term: "Sheet vs. Beach",
    reveal: {
      ar: "مطّ الـ «ee» في «sheet» (ملاية) و«beach» (شاطئ)! لو نطقتها قصيرة هتقول شتيمة قد الدنيا قدام الناس.",
      es: "Alarga bien la «ee» en «sheet» (sábana) y «beach» (playa). Si la dices corta, sueltas una palabrota enorme.",
    },
    example: "I need a clean sheet for the bed by the beach.",
  },
  {
    kind: { ar: "قصف جبهة بأدب 🎩", es: "Zasca educado 🎩" },
    teaser: {
      ar: "طريقة إنجليزية شيك جدًا تهزّق بيها حد وهو مبتسم!",
      es: "¡Una forma muy elegante en inglés de dejar mal a alguien con una sonrisa!",
    },
    term: "With all due respect...",
    reveal: {
      ar: "ترجمتها «مع كامل احترامي»، بس معناها الحقيقي: «الكلام اللي هقولهولك ده هيوجعك ومفيش احترام خالص!»",
      es: "Significa «con todo el respeto», pero en realidad quiere decir: «prepárate porque te voy a decir una verdad bien cruda».",
    },
    example: "With all due respect, that plan makes zero sense.",
  },
  {
    kind: { ar: "سلانج شوارع 🔥", es: "Slang callejero 🔥" },
    teaser: {
      ar: "كلمة واحدة الأجانب بيقولوها لما يشوفوا حاجة مُحرجة لدرجة القشعريرة!",
      es: "Una sola palabra que usan los nativos cuando algo da demasiada vergüenza ajena.",
    },
    term: "Cringe",
    reveal: {
      ar: "تستخدمها لما تشوف موقف أو فيديو محرج أوي لدرجة إنك عايز تستخبى تحت السرير. زي دودو الصبح!",
      es: "Se usa cuando ves algo tan incómodo o ridículo que te dan ganas de esconderte bajo la cama.",
    },
    example: "That old dance video of me is pure cringe.",
  },
  {
    kind: { ar: "فخ نطق تاني 😬", es: "Otra trampa clásica 😬" },
    teaser: {
      ar: "ليه الإنجليز بيضحكوا لما تطلب «سلطة» أو «حلوى» في مطعم؟",
      es: "¿Por qué se ríen los nativos cuando confundes el desierto con el postre?",
    },
    term: "Dessert vs. Desert",
    reveal: {
      ar: "«deSSert» (تشديد آخر حرف) يعني «حلوى» (فيها 2 S عشان نفسك تاخد اتنين!). أما «DEsert» فمعناها «صحراء»!",
      es: "«deSSert» (con dos S, porque siempre quieres dos) es «postre». «DEsert» es «desierto».",
    },
    example: "I would never eat dry sand for dessert in the desert.",
  },
  {
    kind: { ar: "قصف جبهة شغلي 💼", es: "Zasca de oficina 💼" },
    teaser: {
      ar: "جملة إيميل بريئة معناها الحقيقي: «بطّل كسل واشتغل يا بني!»",
      es: "Una frase inocente de correo que significa: «¡haz tu trabajo de una vez!».",
    },
    term: "Per my last email...",
    reveal: {
      ar: "أقوى شتيمة محترمة في عالم الشركات! معناها: «أنا قلتلك الكلام ده قبل كده يا أهبل، ارجع اقرأ!»",
      es: "El insulto corporativo más fino: «¡ya te lo dije antes, lee el maldito correo!».",
    },
    example: "Per my last email, the deadline was yesterday.",
  },
  {
    kind: { ar: "سلانج ممتع ✨", es: "Slang divertido ✨" },
    teaser: {
      ar: "تعبير غريب معناه الحرفي «ادلق الشاي»… بس الأجانب يقصدوا بيه إيه؟",
      es: "Una expresión rara que significa «derrama el té»… ¿qué querrá decir?",
    },
    term: "Spill the tea",
    reveal: {
      ar: "معناها الحرفي «ادلق الشاي»، بس في الإنجليزي اليومي معناها: «احكيلي كل الفضايح والأخبار الحلوة فورًا!»",
      es: "Literalmente «derrama el té», pero significa: «¡cuéntame todo el chisme ahora mismo!».",
    },
    example: "Come on, sit down and spill the tea!",
  },
];

export function localDayKey(ts = Date.now()): string {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function dayDiff(fromKey: string, toKey: string): number {
  const parse = (k: string) => {
    const [y = 1970, m = 1, d = 1] = k.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((parse(toKey) - parse(fromKey)) / (24 * 60 * 60 * 1000));
}
