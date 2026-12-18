import type { Scene, VocabItem } from "./types";

const DRAMA = { ar: "شجار درامي من فيلم", es: "Discusión dramática de película" };
const COMEDY = { ar: "كوميديا ساخرة", es: "Comedia sarcástica" };
const NOVEL = { ar: "اقتباس عميق من رواية", es: "Cita profunda de novela" };
const HEIST = { ar: "خطة سرقة سينمائية", es: "Plan de atraco de película" };
const ROMCOM = { ar: "اعتراف رومانسي محرج", es: "Confesión romántica incómoda" };
const VILLAIN = { ar: "خطاب شرير مبالغ فيه", es: "Monólogo de villano exagerado" };
const SONG_NIGHT = { ar: "أغنية ليلية هادئة", es: "Canción nocturna tranquila" };
const SONG_HEART = { ar: "أغنية حنين ومشاعر", es: "Canción nostálgica" };
const COMEDY_BITE = { ar: "موقف كوميدي ساخر", es: "Monólogo cómico corto" };

/** Pre-loaded original English scenes (B1–B2), categorized into Movie Scenes, Novel Quotes, and Song Lyrics. */
export const SCENES: Scene[] = [
  {
    id: "en-drama",
    target: "en",
    category: "movie",
    emoji: "🎬",
    mood: DRAMA,
    title: { ar: "الوعد المكسور", es: "La promesa rota" },
    sentences: [
      {
        text: "You promised you'd be here, and once again you let me down.",
        tr: { ar: "وعدتَني أن تكون هنا، ومرة أخرى خذلتَني.", es: "Prometiste que estarías aquí, y una vez más me fallaste." },
      },
      {
        text: "I'm fed up with your excuses, so don't even bother explaining.",
        tr: { ar: "سئمتُ من أعذارك، فلا تُتعب نفسك بالشرح.", es: "Estoy harta de tus excusas, así que ni te molestes en explicarte." },
      },
      {
        text: "If you had cared at all, you would have picked up the phone.",
        tr: { ar: "لو كنتَ تهتمّ ولو قليلًا، لكنتَ رددتَ على الهاتف.", es: "Si te hubiera importado lo más mínimo, habrías contestado el teléfono." },
      },
      {
        text: "I'm not overreacting — I'm finally standing up for myself.",
        tr: { ar: "أنا لا أبالغ في ردّة فعلي، أنا أخيرًا أدافع عن نفسي.", es: "No estoy exagerando: por fin me estoy defendiendo." },
      },
      {
        text: "So grab your keys, walk out that door, and don't look back.",
        tr: { ar: "فخُذ مفاتيحك، واخرج من ذلك الباب، ولا تلتفت خلفك.", es: "Así que coge tus llaves, sal por esa puerta y no mires atrás." },
      },
    ],
    simple: [
      { text: "You said you would come, but you did not come.", tr: { ar: "قلتَ إنك ستأتي، لكنك لم تأتِ.", es: "Dijiste que vendrías, pero no viniste." } },
      { text: "I am tired of your excuses. Please do not explain.", tr: { ar: "تعبتُ من أعذارك. من فضلك لا تشرح.", es: "Estoy cansada de tus excusas. Por favor, no expliques nada." } },
      { text: "You did not care, so you did not call me.", tr: { ar: "لم تهتمّ، لذلك لم تتصل بي.", es: "No te importó, por eso no me llamaste." } },
      { text: "I am not too angry. I am just saying what I feel.", tr: { ar: "لستُ غاضبة أكثر من اللازم. أنا فقط أقول ما أشعر به.", es: "No estoy demasiado enfadada. Solo digo lo que siento." } },
      { text: "Take your keys, leave, and do not come back.", tr: { ar: "خذ مفاتيحك، اذهب، ولا تعُد.", es: "Coge tus llaves, vete y no vuelvas." } },
    ],
    vocab: [
      { term: "let someone down", meaning: { ar: "يخذل شخصًا", es: "fallarle a alguien, decepcionar" }, example: "I trusted him, but he let me down." },
      { term: "be fed up with", meaning: { ar: "يسأم من، طفح كيله من", es: "estar harto de" }, example: "She is fed up with the noise." },
      { term: "don't bother", meaning: { ar: "لا تُتعب نفسك", es: "no te molestes" }, example: "Don't bother calling; I won't answer." },
      { term: "pick up the phone", meaning: { ar: "يردّ على الهاتف", es: "contestar el teléfono" }, example: "He never picks up the phone at work." },
      { term: "overreact", meaning: { ar: "يبالغ في ردّة الفعل", es: "exagerar, reaccionar de más" }, example: "Relax, you're overreacting." },
      { term: "stand up for yourself", meaning: { ar: "يدافع عن نفسه", es: "defenderse, hacerse respetar" }, example: "You need to stand up for yourself." },
    ],
    grammar: {
      title: { ar: "لو كان… لكان (الندم على الماضي)", es: "Si hubiera… habría (lamentar el pasado)" },
      body: {
        ar: "حين تريد أن تتحسّر على شيء لم يحدث: If + had + التصريف الثالث، ثم would have + التصريف الثالث. الماضي لن يتغيّر، لكن على الأقل ستشتكي بقواعد صحيحة.",
        es: "Para quejarte de algo que no pasó: If + had + participio, y luego would have + participio. El pasado no cambia, pero al menos te quejarás con buena gramática.",
      },
      example: "If you had cared at all, you would have picked up the phone.",
    },
    shadow: [
      { text: "I'm fed up with your excuses, so don't even bother explaining.", emotion: { ar: "قُلها وكأنك منزعج جدًا", es: "Dilo como si estuvieras muy molesto" } },
      { text: "I'm not overreacting — I'm finally standing up for myself.", emotion: { ar: "قُلها بفخر وصوت مرتجف", es: "Dilo con orgullo y la voz temblorosa" } },
      { text: "So grab your keys, walk out that door, and don't look back.", emotion: { ar: "قُلها ببرود قاتل", es: "Dilo con una frialdad total" } },
    ],
    quote: "I'm not overreacting — I'm finally standing up for myself.",
  },
  {
    id: "en-comedy",
    target: "en",
    category: "movie",
    emoji: "😏",
    mood: COMEDY,
    title: { ar: "اجتماع يوم الاثنين", es: "La reunión del lunes" },
    sentences: [
      {
        text: "Oh great, another Monday meeting that could have been an email.",
        tr: { ar: "يا للروعة، اجتماع آخر يوم الاثنين كان يمكن أن يكون رسالة إلكترونية.", es: "Genial, otra reunión de lunes que podría haber sido un correo." },
      },
      {
        text: "I'd love to help, but I'm busy pretending to work.",
        tr: { ar: "أودّ أن أساعد، لكنني مشغول بالتظاهر بالعمل.", es: "Me encantaría ayudar, pero estoy ocupado fingiendo que trabajo." },
      },
      {
        text: "My boss says I should think outside the box, yet he keeps me in a cubicle.",
        tr: { ar: "مديري يقول إن عليّ أن أفكّر خارج الصندوق، ومع ذلك يُبقيني في مكتب صغير كالصندوق.", es: "Mi jefe dice que piense de forma original, pero me tiene metido en un cubículo." },
      },
      {
        text: "Honestly, I've been running on coffee and spite since nine o'clock.",
        tr: { ar: "بصراحة، أنا أعمل على القهوة والغيظ منذ الساعة التاسعة.", es: "Sinceramente, llevo funcionando a base de café y rencor desde las nueve." },
      },
      {
        text: "Wake me up when it's Friday — or when somebody brings cake.",
        tr: { ar: "أيقظوني حين يأتي يوم الجمعة، أو حين يُحضر أحدهم كعكة.", es: "Despertadme cuando sea viernes, o cuando alguien traiga tarta." },
      },
    ],
    simple: [
      { text: "Oh no, another Monday meeting. An email is enough.", tr: { ar: "أوه لا، اجتماع آخر يوم الاثنين. رسالة إلكترونية تكفي.", es: "Oh no, otra reunión de lunes. Un correo es suficiente." } },
      { text: "I want to help, but I am busy. I only look busy.", tr: { ar: "أريد أن أساعد، لكنني مشغول. أنا أبدو مشغولًا فقط.", es: "Quiero ayudar, pero estoy ocupado. Solo parezco ocupado." } },
      { text: "My boss wants new ideas, but I sit in a small office.", tr: { ar: "مديري يريد أفكارًا جديدة، لكنني أجلس في مكتب صغير.", es: "Mi jefe quiere ideas nuevas, pero yo estoy en una oficina pequeña." } },
      { text: "Today I only have coffee and anger.", tr: { ar: "اليوم ليس عندي إلا القهوة والغضب.", es: "Hoy solo tengo café y enfado." } },
      { text: "Wake me up on Friday, or when there is cake.", tr: { ar: "أيقظوني يوم الجمعة، أو حين تكون هناك كعكة.", es: "Despertadme el viernes, o cuando haya tarta." } },
    ],
    vocab: [
      { term: "could have been", meaning: { ar: "كان يمكن أن يكون", es: "podría haber sido" }, example: "This lesson could have been shorter." },
      { term: "pretend to", meaning: { ar: "يتظاهر بـ", es: "fingir que" }, example: "He pretends to listen in class." },
      { term: "think outside the box", meaning: { ar: "يفكّر بطريقة غير تقليدية", es: "pensar de forma original" }, example: "We need to think outside the box to fix this." },
      { term: "cubicle", meaning: { ar: "مكتب صغير بحواجز", es: "cubículo (de oficina)" }, example: "Her cubicle is full of plants." },
      { term: "run on (coffee)", meaning: { ar: "يعمل بالاعتماد على (القهوة)", es: "funcionar a base de (café)" }, example: "Students run on coffee during exams." },
      { term: "spite", meaning: { ar: "غيظ، نكاية", es: "rencor, despecho" }, example: "He finished the race out of pure spite." },
    ],
    grammar: {
      title: { ar: "could have + التصريف الثالث", es: "could have + participio" },
      body: {
        ar: "تستعملها لشيء كان ممكنًا ولم يحدث، غالبًا لتتذمّر. الاجتماع كان يمكن أن يكون رسالة. يومي كان يمكن أن يكون قيلولة.",
        es: "Se usa para algo que era posible y no pasó, casi siempre para quejarse. La reunión podría haber sido un correo. Mi día podría haber sido una siesta.",
      },
      example: "Another Monday meeting that could have been an email.",
    },
    shadow: [
      { text: "Oh great, another Monday meeting that could have been an email.", emotion: { ar: "قُلها بحماس مزيّف", es: "Dilo con entusiasmo falso" } },
      { text: "I'd love to help, but I'm busy pretending to work.", emotion: { ar: "قُلها بلا أي تعبير", es: "Dilo sin ninguna expresión" } },
      { text: "Wake me up when it's Friday — or when somebody brings cake.", emotion: { ar: "قُلها وكأنك نصف نائم", es: "Dilo medio dormido" } },
    ],
    quote: "I've been running on coffee and spite since nine o'clock.",
  },
  {
    id: "en-heist",
    target: "en",
    category: "movie",
    emoji: "🕶️",
    mood: HEIST,
    title: { ar: "الخطة المثالية (تقريبًا)", es: "El plan perfecto (casi)" },
    sentences: [
      {
        text: "Listen up, because I'm only going to say this once.",
        tr: { ar: "اسمعوا جيدًا، لأنني سأقول هذا مرة واحدة فقط.", es: "Escuchad bien, porque solo voy a decirlo una vez." },
      },
      {
        text: "We sneak in through the kitchen while the guards are on their break.",
        tr: { ar: "نتسلّل من المطبخ بينما الحرّاس في استراحتهم.", es: "Nos colamos por la cocina mientras los guardias están en su descanso." },
      },
      {
        text: "If anything goes wrong, we stick to the plan and nobody panics.",
        tr: { ar: "إن حدث أي خطأ، نلتزم بالخطة ولا يفزع أحد.", es: "Si algo sale mal, seguimos el plan y nadie entra en pánico." },
      },
      {
        text: "Trust me, I've pulled this off a dozen times — well, almost.",
        tr: { ar: "ثقوا بي، لقد نجحتُ في هذا اثنتي عشرة مرة… حسنًا، تقريبًا.", es: "Confiad en mí, lo he conseguido una docena de veces… bueno, casi." },
      },
      {
        text: "By the time they figure it out, we'll be sipping lemonade on a beach.",
        tr: { ar: "حين يكتشفون الأمر، سنكون نحتسي عصير الليمون على الشاطئ.", es: "Para cuando se den cuenta, estaremos tomando limonada en una playa." },
      },
    ],
    simple: [
      { text: "Listen. I will say this one time.", tr: { ar: "اسمعوا. سأقول هذا مرة واحدة.", es: "Escuchad. Lo diré una vez." } },
      { text: "We go in through the kitchen when the guards are resting.", tr: { ar: "ندخل من المطبخ حين يستريح الحرّاس.", es: "Entramos por la cocina cuando los guardias descansan." } },
      { text: "If there is a problem, we follow the plan. Stay calm.", tr: { ar: "إن كانت هناك مشكلة، نتبع الخطة. ابقوا هادئين.", es: "Si hay un problema, seguimos el plan. Mantened la calma." } },
      { text: "I have done this many times. Well, almost.", tr: { ar: "فعلتُ هذا مرات كثيرة. حسنًا، تقريبًا.", es: "Lo he hecho muchas veces. Bueno, casi." } },
      { text: "When they understand, we will be on a beach.", tr: { ar: "حين يفهمون، سنكون على الشاطئ.", es: "Cuando lo entiendan, estaremos en una playa." } },
    ],
    vocab: [
      { term: "listen up", meaning: { ar: "اسمعوا جيدًا", es: "escuchad bien, atención" }, example: "Listen up, class, this is important." },
      { term: "sneak in", meaning: { ar: "يتسلّل إلى الداخل", es: "colarse" }, example: "He sneaked in after midnight." },
      { term: "go wrong", meaning: { ar: "يسوء، يحدث خطأ", es: "salir mal" }, example: "Everything went wrong on my first day." },
      { term: "stick to", meaning: { ar: "يلتزم بـ", es: "ceñirse a, seguir" }, example: "Stick to the recipe and it will taste great." },
      { term: "pull off", meaning: { ar: "ينجح في أمر صعب", es: "lograr (algo difícil)" }, example: "Nobody believed she could pull it off." },
      { term: "figure out", meaning: { ar: "يكتشف، يفهم", es: "darse cuenta, averiguar" }, example: "I can't figure out this puzzle." },
    ],
    grammar: {
      title: { ar: "will be + ‎-ing: ما سنكون منشغلين به", es: "will be + -ing: lo que estaremos haciendo" },
      body: {
        ar: "لتصف ما ستكون في منتصفه في لحظة من المستقبل: will be + الفعل مع ing. هم سيكتشفون الأمر، ونحن سنكون نحتسي العصير. وأنا؟ سأكون نائمًا، كالعادة.",
        es: "Para decir lo que estarás haciendo en un momento del futuro: will be + verbo en -ing. Ellos se darán cuenta y nosotros estaremos tomando limonada. ¿Y yo? Estaré durmiendo, como siempre.",
      },
      example: "By the time they figure it out, we'll be sipping lemonade on a beach.",
    },
    shadow: [
      { text: "Listen up, because I'm only going to say this once.", emotion: { ar: "قُلها كزعيم عصابة واثق", es: "Dilo como un jefe de banda muy seguro" } },
      { text: "Trust me, I've pulled this off a dozen times — well, almost.", emotion: { ar: "قُلها بثقة تنهار في آخرها", es: "Dilo con una seguridad que se derrumba al final" } },
      { text: "By the time they figure it out, we'll be sipping lemonade on a beach.", emotion: { ar: "قُلها بابتسامة ماكرة", es: "Dilo con una sonrisa pícara" } },
    ],
    quote: "Trust me, I've pulled this off a dozen times — well, almost.",
  },
  {
    id: "en-romcom",
    target: "en",
    category: "movie",
    emoji: "💘",
    mood: ROMCOM,
    title: { ar: "لم تكن مصادفة", es: "No fue casualidad" },
    sentences: [
      {
        text: "Okay, I have to get this off my chest before I chicken out.",
        tr: { ar: "حسنًا، عليّ أن أُخرج هذا من صدري قبل أن أجبن وأتراجع.", es: "Vale, tengo que desahogarme antes de acobardarme." },
      },
      {
        text: "I didn't bump into you at the café by accident — I'd been waiting there for an hour.",
        tr: { ar: "لم أصادفك في المقهى بالصدفة، كنتُ أنتظر هناك منذ ساعة.", es: "No me topé contigo en el café por casualidad: llevaba una hora esperando allí." },
      },
      {
        text: "I know it sounds ridiculous, but I can't stop thinking about you.",
        tr: { ar: "أعرف أن الأمر يبدو سخيفًا، لكنني لا أستطيع التوقف عن التفكير فيك.", es: "Sé que suena ridículo, pero no puedo dejar de pensar en ti." },
      },
      {
        text: "You don't have to say anything right now, just please stop laughing.",
        tr: { ar: "ليس عليك أن تقول شيئًا الآن، فقط توقّف عن الضحك من فضلك.", es: "No tienes que decir nada ahora, solo deja de reírte, por favor." },
      },
      {
        text: "Fine, I'll take that as a maybe.",
        tr: { ar: "حسنًا، سأعتبر ذلك «ربما».", es: "Vale, me lo tomaré como un «quizá»." },
      },
    ],
    simple: [
      { text: "Okay, I need to tell you something now.", tr: { ar: "حسنًا، أحتاج أن أخبرك بشيء الآن.", es: "Vale, necesito decirte algo ahora." } },
      { text: "I did not meet you at the café by chance. I waited for you.", tr: { ar: "لم أقابلك في المقهى بالصدفة. انتظرتك.", es: "No te encontré en el café por casualidad. Te esperé." } },
      { text: "It sounds silly, but I think about you all the time.", tr: { ar: "يبدو الأمر سخيفًا، لكنني أفكّر فيك طوال الوقت.", es: "Suena tonto, pero pienso en ti todo el tiempo." } },
      { text: "You can answer later. But please do not laugh.", tr: { ar: "تستطيع أن تجيب لاحقًا. لكن من فضلك لا تضحك.", es: "Puedes contestar luego. Pero, por favor, no te rías." } },
      { text: "Okay. Maybe is a good answer.", tr: { ar: "حسنًا. «ربما» جواب جيد.", es: "Vale. «Quizá» es una buena respuesta." } },
    ],
    vocab: [
      { term: "get it off your chest", meaning: { ar: "يُفضي بما في صدره", es: "desahogarse" }, example: "Thanks for listening; I needed to get it off my chest." },
      { term: "chicken out", meaning: { ar: "يجبن ويتراجع", es: "acobardarse, rajarse" }, example: "He wanted to sing, but he chickened out." },
      { term: "bump into", meaning: { ar: "يصادف (شخصًا)", es: "toparse con" }, example: "I bumped into my teacher at the supermarket." },
      { term: "by accident", meaning: { ar: "بالصدفة، دون قصد", es: "por casualidad, sin querer" }, example: "I deleted the photo by accident." },
      { term: "ridiculous", meaning: { ar: "سخيف", es: "ridículo" }, example: "That hat looks ridiculous on me." },
      { term: "take it as", meaning: { ar: "يعتبره", es: "tomárselo como" }, example: "I'll take that as a compliment." },
    ],
    grammar: {
      title: { ar: "stop + ‎-ing: توقّف عن", es: "stop + -ing: dejar de" },
      body: {
        ar: "حين تتوقف عن فعل شيء، يأتي الفعل بعد stop مع ing: stop laughing، can't stop thinking. أنا مثلًا لا أستطيع التوقف عن التثاؤب.",
        es: "Cuando dejas de hacer algo, el verbo después de stop va en -ing: stop laughing, can't stop thinking. Yo, por ejemplo, no puedo dejar de bostezar.",
      },
      example: "I can't stop thinking about you.",
    },
    shadow: [
      { text: "Okay, I have to get this off my chest before I chicken out.", emotion: { ar: "قُلها بسرعة وتوتر", es: "Dilo rápido y con nervios" } },
      { text: "I know it sounds ridiculous, but I can't stop thinking about you.", emotion: { ar: "قُلها بخجل شديد", es: "Dilo con muchísima vergüenza" } },
      { text: "Fine, I'll take that as a maybe.", emotion: { ar: "قُلها بكرامة مجروحة", es: "Dilo con la dignidad herida" } },
    ],
    quote: "Fine, I'll take that as a maybe.",
  },
  {
    id: "en-villain",
    target: "en",
    category: "movie",
    emoji: "🦹",
    mood: VILLAIN,
    title: { ar: "الزر الأحمر الكبير", es: "El gran botón rojo" },
    sentences: [
      {
        text: "So, we meet again — you really thought you could outsmart me?",
        tr: { ar: "إذن، نلتقي من جديد. هل ظننتَ حقًا أنك تستطيع أن تتغلّب عليّ بذكائك؟", es: "Así que nos volvemos a ver. ¿De verdad creías que podías ser más listo que yo?" },
      },
      {
        text: "I've been plotting this for years while you were busy saving kittens.",
        tr: { ar: "أنا أدبّر هذا منذ سنوات بينما كنتَ مشغولًا بإنقاذ القطط الصغيرة.", es: "Llevo años tramando esto mientras tú estabas ocupado salvando gatitos." },
      },
      {
        text: "Soon the whole city will bow down to me, whether it likes it or not.",
        tr: { ar: "قريبًا ستنحني المدينة كلها أمامي، شاءت أم أبت.", es: "Pronto toda la ciudad se arrodillará ante mí, le guste o no." },
      },
      {
        text: "Any last words before I press this suspiciously large red button?",
        tr: { ar: "هل من كلمات أخيرة قبل أن أضغط هذا الزر الأحمر الكبير المريب؟", es: "¿Unas últimas palabras antes de que pulse este botón rojo sospechosamente grande?" },
      },
      {
        text: "Wait, hold on — who unplugged my machine?",
        tr: { ar: "لحظة، انتظر… من فصل آلتي عن الكهرباء؟", es: "Espera, un momento… ¿quién ha desenchufado mi máquina?" },
      },
    ],
    simple: [
      { text: "We meet again. You are not smarter than me.", tr: { ar: "نلتقي من جديد. أنت لستَ أذكى مني.", es: "Nos vemos otra vez. No eres más listo que yo." } },
      { text: "I planned this for many years. You saved little cats.", tr: { ar: "خطّطتُ لهذا سنوات كثيرة. وأنت كنتَ تنقذ القطط الصغيرة.", es: "Planeé esto durante muchos años. Tú salvabas gatitos." } },
      { text: "Soon everyone in the city will obey me.", tr: { ar: "قريبًا سيطيعني كل من في المدينة.", es: "Pronto todos en la ciudad me obedecerán." } },
      { text: "Do you want to say something before I press the red button?", tr: { ar: "هل تريد أن تقول شيئًا قبل أن أضغط الزر الأحمر؟", es: "¿Quieres decir algo antes de que pulse el botón rojo?" } },
      { text: "Wait. My machine is off. Who did that?", tr: { ar: "انتظر. آلتي مطفأة. من فعل ذلك؟", es: "Espera. Mi máquina está apagada. ¿Quién ha sido?" } },
    ],
    vocab: [
      { term: "outsmart", meaning: { ar: "يتغلّب على أحد بذكائه", es: "ser más listo que" }, example: "The mouse outsmarted the cat." },
      { term: "plot", meaning: { ar: "يدبّر، يتآمر", es: "tramar" }, example: "They are plotting a surprise party." },
      { term: "bow down", meaning: { ar: "ينحني خضوعًا", es: "arrodillarse, inclinarse ante" }, example: "The people bowed down to the king." },
      { term: "whether you like it or not", meaning: { ar: "شئتَ أم أبيت", es: "te guste o no" }, example: "You're coming with us, whether you like it or not." },
      { term: "suspiciously", meaning: { ar: "بشكل مريب", es: "sospechosamente" }, example: "The house was suspiciously quiet." },
      { term: "hold on", meaning: { ar: "انتظر لحظة", es: "espera un momento" }, example: "Hold on, I forgot my keys." },
      { term: "unplug", meaning: { ar: "يفصل عن الكهرباء", es: "desenchufar" }, example: "Unplug the TV before you leave." },
    ],
    grammar: {
      title: { ar: "have been + ‎-ing: منذ زمن وما زلت", es: "have been + -ing: llevar tiempo haciendo algo" },
      body: {
        ar: "لشيء بدأ في الماضي وما زال مستمرًا: have been + الفعل مع ing. الشرير يدبّر منذ سنوات، وأنا أتثاءب منذ بداية هذا الدرس.",
        es: "Para algo que empezó en el pasado y sigue: have been + verbo en -ing. El villano lleva años tramando; yo llevo bostezando desde que empezó esta lección.",
      },
      example: "I've been plotting this for years.",
    },
    shadow: [
      { text: "So, we meet again — you really thought you could outsmart me?", emotion: { ar: "قُلها بضحكة شريرة", es: "Dilo con risa malvada" } },
      { text: "Soon the whole city will bow down to me, whether it likes it or not.", emotion: { ar: "قُلها بعظمة مبالغ فيها", es: "Dilo con grandeza exagerada" } },
      { text: "Wait, hold on — who unplugged my machine?", emotion: { ar: "قُلها بذعر مفاجئ", es: "Dilo con pánico repentino" } },
    ],
    quote: "Any last words before I press this suspiciously large red button?",
  },
  {
    id: "en-novel",
    target: "en",
    category: "novel",
    emoji: "📖",
    mood: NOVEL,
    title: { ar: "الرقص تحت المطر", es: "Bailar bajo la lluvia" },
    sentences: [
      {
        text: "Some people spend their whole lives waiting for the storm to pass.",
        tr: { ar: "بعض الناس يقضون حياتهم كلها في انتظار أن تمرّ العاصفة.", es: "Algunas personas se pasan la vida entera esperando a que pase la tormenta." },
      },
      {
        text: "She, on the other hand, had learned to dance in the rain a long time ago.",
        tr: { ar: "أما هي، فقد تعلّمت الرقص تحت المطر منذ زمن بعيد.", es: "Ella, en cambio, había aprendido a bailar bajo la lluvia hacía mucho tiempo." },
      },
      {
        text: "It wasn't courage, really — she had simply run out of patience.",
        tr: { ar: "لم تكن شجاعة في الحقيقة، بل كان صبرها قد نفد ببساطة.", es: "En realidad no era valentía: simplemente se le había acabado la paciencia." },
      },
      {
        text: "The town kept whispering behind her back, but she no longer cared.",
        tr: { ar: "ظلّت البلدة تتهامس من وراء ظهرها، لكنها لم تعد تهتم.", es: "El pueblo seguía cuchicheando a sus espaldas, pero a ella ya no le importaba." },
      },
      {
        text: "After all, nobody ever got anywhere by standing still.",
        tr: { ar: "ففي النهاية، لم يصل أحد إلى أي مكان وهو واقف في مكانه.", es: "Al fin y al cabo, nadie llegó nunca a ninguna parte quedándose quieto." },
      },
    ],
    simple: [
      { text: "Some people wait all their lives for bad times to end.", tr: { ar: "بعض الناس ينتظرون طوال حياتهم أن تنتهي الأوقات السيئة.", es: "Algunas personas esperan toda la vida a que terminen los malos tiempos." } },
      { text: "But she danced in the rain.", tr: { ar: "لكنها رقصت تحت المطر.", es: "Pero ella bailaba bajo la lluvia." } },
      { text: "She was not brave. She just did not want to wait.", tr: { ar: "لم تكن شجاعة. هي فقط لم تُرِد أن تنتظر.", es: "No era valiente. Simplemente no quería esperar." } },
      { text: "People in the town talked about her. She did not care.", tr: { ar: "تحدّث الناس في البلدة عنها. لم تهتم.", es: "La gente del pueblo hablaba de ella. No le importaba." } },
      { text: "You cannot go far if you do not move.", tr: { ar: "لا تستطيع أن تذهب بعيدًا إن لم تتحرك.", es: "No puedes llegar lejos si no te mueves." } },
    ],
    vocab: [
      { term: "on the other hand", meaning: { ar: "أما… فـ، من ناحية أخرى", es: "en cambio, por otro lado" }, example: "I love coffee. My sister, on the other hand, hates it." },
      { term: "run out of", meaning: { ar: "ينفد منه", es: "quedarse sin" }, example: "We ran out of milk this morning." },
      { term: "whisper", meaning: { ar: "يهمس", es: "susurrar, cuchichear" }, example: "Please whisper; the baby is asleep." },
      { term: "behind someone's back", meaning: { ar: "من وراء ظهره", es: "a espaldas de alguien" }, example: "Don't talk about him behind his back." },
      { term: "no longer", meaning: { ar: "لم يعد", es: "ya no" }, example: "He no longer lives here." },
      { term: "after all", meaning: { ar: "ففي النهاية", es: "al fin y al cabo" }, example: "Let's forgive him. After all, he's only a kid." },
      { term: "stand still", meaning: { ar: "يقف بلا حراك", es: "quedarse quieto" }, example: "Stand still while I take the photo." },
    ],
    grammar: {
      title: { ar: "had + التصريف الثالث: الماضي قبل الماضي", es: "had + participio: el pasado del pasado" },
      body: {
        ar: "حين تحكي عن شيء حدث قبل شيء آخر في الماضي، استعمل had + التصريف الثالث. تعلّمت الرقص أولًا، ثم بدأت القصة. مثلي تمامًا: كنتُ قد نمتُ قبل أن يبدأ الدرس.",
        es: "Para algo que pasó antes de otra cosa en el pasado: had + participio. Primero aprendió a bailar, luego empezó la historia. Como yo: ya me había dormido antes de que empezara la clase.",
      },
      example: "She had learned to dance in the rain a long time ago.",
    },
    shadow: [
      { text: "Some people spend their whole lives waiting for the storm to pass.", emotion: { ar: "قُلها كراوٍ عجوز حكيم", es: "Dilo como un narrador viejo y sabio" } },
      { text: "It wasn't courage, really — she had simply run out of patience.", emotion: { ar: "قُلها بتنهيدة طويلة", es: "Dilo con un suspiro largo" } },
      { text: "After all, nobody ever got anywhere by standing still.", emotion: { ar: "قُلها بعزم هادئ", es: "Dilo con determinación tranquila" } },
    ],
    quote: "Nobody ever got anywhere by standing still.",
  },
  {
    id: "en-novel-2",
    target: "en",
    category: "novel",
    emoji: "☕",
    mood: NOVEL,
    title: { ar: "القهوة الباردة على النافذة", es: "El café frío en la ventana" },
    sentences: [
      {
        text: "The coffee went cold while he stared at the blank page.",
        tr: { ar: "بردت القهوة وهو يحدّق في الصفحة البيضاء.", es: "El café se enfrió mientras miraba la página en blanco." },
      },
      {
        text: "Everyone told him to chase big dreams, yet he only wanted one quiet morning.",
        tr: { ar: "قال له الجميع أن يطارد الأحلام الكبيرة، لكنه كان يريد صباحًا هادئًا واحدًا فقط.", es: "Todos le decían que persiguiera grandes sueños, pero él solo quería una mañana tranquila." },
      },
      {
        text: "In the end, it wasn't the loud moments that changed him.",
        tr: { ar: "في النهاية، لم تكن اللحظات الصاخبة هي التي غيّرته.", es: "Al final, no fueron los momentos ruidosos los que lo cambiaron." },
      },
      {
        text: "It was the small promise he quietly kept to himself.",
        tr: { ar: "بل كان الوعد الصغير الذي وفّى به لنفسه بصمت.", es: "Fue la pequeña promesa que cumplió en silencio consigo mismo." },
      },
    ],
    simple: [
      { text: "His coffee became cold. He looked at an empty page.", tr: { ar: "بردت قهوته. نظر إلى صفحة فارغة.", es: "Su café se enfrió. Miraba una página vacía." } },
      { text: "People wanted him to dream big. He only wanted a quiet morning.", tr: { ar: "أراد الناس منه أن يحلم بأحلام كبيرة. أراد فقط صباحًا هادئًا.", es: "La gente quería grandes sueños. Él solo quería una mañana tranquila." } },
      { text: "Big noisy days did not change him.", tr: { ar: "الأيام الصاخبة الكبيرة لم تغيّره.", es: "Los días ruidosos no lo cambiaron." } },
      { text: "A small quiet promise changed his life.", tr: { ar: "وعد صغير هادئ غيّر حياته.", es: "Una pequeña promesa tranquila cambió su vida." } },
    ],
    vocab: [
      { term: "go cold", meaning: { ar: "يبرد", es: "enfriarse" }, example: "Eat your soup before it goes cold." },
      { term: "stare at", meaning: { ar: "يحدّق في", es: "mirar fijamente" }, example: "Stop staring at your phone." },
      { term: "blank page", meaning: { ar: "صفحة فارغة", es: "página en blanco" }, example: "Writers hate staring at a blank page." },
      { term: "chase", meaning: { ar: "يطارد", es: "perseguir" }, example: "The dog chased the red ball." },
      { term: "in the end", meaning: { ar: "في النهاية", es: "al final" }, example: "In the end, everything turned out fine." },
    ],
    grammar: {
      title: { ar: "while + الماضي المستمر", es: "while + pasado continuo" },
      body: {
        ar: "لما حاجتين بيحصلوا مع بعض في الماضي: القهوة بردت بينما هو كان يحدّق. الفعل القصير past simple، والفعل الطويل was/were + ing.",
        es: "Cuando dos cosas pasan a la vez: el café se enfrió mientras él miraba. Lo corto en pasado simple; lo largo con was/were + -ing.",
      },
      example: "The coffee went cold while he stared at the blank page.",
    },
    shadow: [
      { text: "Everyone told him to chase big dreams, yet he only wanted one quiet morning.", emotion: { ar: "قُلها بهدوء وحنين", es: "Dilo con calma y nostalgia" } },
      { text: "It was the small promise he quietly kept to himself.", emotion: { ar: "قُلها بصوت دافئ وبطيء", es: "Dilo con voz cálida y lenta" } },
    ],
    quote: "It was the small promise he quietly kept to himself.",
  },
  {
    id: "en-song-1",
    target: "en",
    category: "song",
    emoji: "🎵",
    mood: SONG_NIGHT,
    title: { ar: "أضواء الشارع الساعة الثانية", es: "Luces de la calle a las dos" },
    sentences: [
      {
        text: "Streetlights hum at two a.m., painting shadows on the floor.",
        tr: { ar: "تُدندن أضواء الشارع في الثانية فجرًا، وترسم ظلالًا على الأرض.", es: "Las farolas zumban a las dos de la madrugada, pintando sombras en el suelo." },
      },
      {
        text: "I keep replaying yesterday, wishing I had said a little more.",
        tr: { ar: "أظل أُعيد شريط الأمس، متمنيًا لو كنتُ قلتُ أكثر قليلًا.", es: "Sigo repitiendo el ayer en mi cabeza, deseando haber dicho un poco más." },
      },
      {
        text: "Turn the radio up loud enough to drown out all the doubt.",
        tr: { ar: "ارفع صوت الراديو عاليًا بما يكفي ليغرق كل هذا الشك.", es: "Sube la radio bien fuerte para ahogar todas las dudas." },
      },
      {
        text: "Even tired hearts can learn to catch a brighter morning light.",
        tr: { ar: "حتى القلوب المتعبة تستطيع أن تتعلّم كيف تلحق بنور صباح أجمل.", es: "Hasta los corazones cansados pueden aprender a atrapar una luz más clara." },
      },
    ],
    simple: [
      { text: "The lights outside shine late at night.", tr: { ar: "الأضواء في الخارج تلمع في آخر الليل.", es: "Las luces de afuera brillan tarde en la noche." } },
      { text: "I think about yesterday. I wanted to say more.", tr: { ar: "أفكّر في الأمس. أردتُ أن أقول أكثر.", es: "Pienso en ayer. Quería decir más." } },
      { text: "Play the music loud so I stop worrying.", tr: { ar: "شغّل الموسيقى بصوت عالٍ حتى أتوقف عن القلق.", es: "Pon la música alta para dejar de preocuparme." } },
      { text: "Tomorrow morning will feel better.", tr: { ar: "صباح الغد سيكون أجمل.", es: "Mañana por la mañana se sentirá mejor." } },
    ],
    vocab: [
      { term: "replay", meaning: { ar: "يعيد تشغيل / يسترجع", es: "repetir, volver a poner" }, example: "I replayed that chorus ten times." },
      { term: "turn up", meaning: { ar: "يرفع الصوت", es: "subir (el volumen)" }, example: "Turn up the music, this is my favorite part!" },
      { term: "drown out", meaning: { ar: "يُغطّي على صوت / يُغرق", es: "ahogar, tapar (un sonido)" }, example: "The rain drowned out their voices." },
      { term: "doubt", meaning: { ar: "شك", es: "duda" }, example: "I have no doubt you can do it." },
      { term: "catch", meaning: { ar: "يلحق بـ / يمسك", es: "atrapar, alcanzar" }, example: "Let's wake up early to catch the sunrise." },
    ],
    grammar: {
      title: { ar: "keep + ‎-ing: مستمر في عمل الشيء", es: "keep + -ing: seguir haciendo algo" },
      body: {
        ar: "لو عايز تقول «مستمر / بيفضل يعمل كده»: keep + الفعل + ing. مثلًا I keep replaying… وأنا بفضل أقول I keep sleeping.",
        es: "Si haces algo una y otra vez: keep + verbo en -ing. Como «I keep replaying»… o en mi caso, «I keep sleeping».",
      },
      example: "I keep replaying yesterday.",
    },
    shadow: [
      { text: "I keep replaying yesterday, wishing I had said a little more.", emotion: { ar: "قُلها بهمس وكأنك تغنّي لنفسك", es: "Dilo en voz baja como si te lo cantaras a ti" } },
      { text: "Turn the radio up loud enough to drown out all the doubt.", emotion: { ar: "قُلها بطاقة كأنك في سيارة بالليل", es: "Dilo con energía como en un coche de noche" } },
    ],
    quote: "Turn the radio up loud enough to drown out all the doubt.",
  },
  {
    id: "en-song-2",
    target: "en",
    category: "song",
    emoji: "🎧",
    mood: SONG_HEART,
    title: { ar: "رسائل لم أرسلها", es: "Mensajes que nunca envié" },
    sentences: [
      {
        text: "I wrote your name in half a dozen drafts I never sent.",
        tr: { ar: "كتبتُ اسمك في ست مسودات لم أرسلها أبدًا.", es: "Escribí tu nombre en media docena de borradores que nunca envié." },
      },
      {
        text: "We used to talk until the battery died and neither noticed.",
        tr: { ar: "كنا نتحدث حتى تنفد البطارية ولا يلاحظ أيٌّ منّا.", es: "Solíamos hablar hasta que moría la batería y ninguno lo notaba." },
      },
      {
        text: "Now I save the funny memes for a chat that stays on read.",
        tr: { ar: "الآن أحفظ الميمز المضحكة لمحادثة تبقى على «تمت القراءة».", es: "Ahora guardo los memes graciosos para un chat que se queda en visto." },
      },
      {
        text: "Still, I smile whenever that old song comes back on.",
        tr: { ar: "ومع ذلك، أبتسم كلما عادت تلك الأغنية القديمة للعمل.", es: "Aun así, sonrío cada vez que vuelve a sonar esa vieja canción." },
      },
    ],
    simple: [
      { text: "I wrote many messages to you, but I did not send them.", tr: { ar: "كتبتُ لك رسائل كثيرة، لكنني لم أرسلها.", es: "Te escribí muchos mensajes, pero no los envié." } },
      { text: "We talked for hours before.", tr: { ar: "تحدثنا لساعات من قبل.", es: "Antes hablábamos durante horas." } },
      { text: "Now you read my messages and do not answer.", tr: { ar: "الآن تقرأ رسائلي ولا ترد.", es: "Ahora lees mis mensajes y no respondes." } },
      { text: "I still smile when I hear our song.", tr: { ar: "ما زلتُ أبتسم عندما أسمع أغنيتنا.", es: "Todavía sonrío cuando oigo nuestra canción." } },
    ],
    vocab: [
      { term: "draft", meaning: { ar: "مسودة رسالة", es: "borrador" }, example: "Check your drafts before sending." },
      { term: "used to", meaning: { ar: "اعتاد أن (في الماضي وتوقف)", es: "solía" }, example: "We used to meet every Friday." },
      { term: "notice", meaning: { ar: "يلاحظ", es: "notar, darse cuenta" }, example: "Did you notice her new haircut?" },
      { term: "leave on read", meaning: { ar: "يشوف الرسالة ولا يرد", es: "dejar en visto" }, example: "He read my text and left me on read." },
      { term: "come back on", meaning: { ar: "يعود للعمل / يُشغَّل مجددًا", es: "volver a sonar / encenderse" }, example: "The lights finally came back on." },
    ],
    grammar: {
      title: { ar: "used to: حاجة كنت بتعملها زمان", es: "used to: algo que hacías antes" },
      body: {
        ar: "لما تحن لعادة من الماضي ومبقتش تحصل: used to + الفعل الأصلي. We used to talk. أنا؟ I used to hate studying — ولسه بكرهه.",
        es: "Para una costumbre del pasado que ya no pasa: used to + verbo base. «We used to talk». ¿Y yo? «I used to hate studying»… y aún lo odio.",
      },
      example: "We used to talk until the battery died.",
    },
    shadow: [
      { text: "We used to talk until the battery died and neither noticed.", emotion: { ar: "قُلها بابتسامة حزينة", es: "Dilo con una sonrisa triste" } },
      { text: "Now I save the funny memes for a chat that stays on read.", emotion: { ar: "قُلها بسخرية خفيفة ووجع قلب", es: "Dilo con ironía suave y un toque de drama" } },
    ],
    quote: "I wrote your name in half a dozen drafts I never sent.",
  },
  {
    id: "en-comedy-1",
    target: "en",
    category: "comedy",
    emoji: "😂",
    mood: COMEDY_BITE,
    title: { ar: "اشتراك الجيم الأبدي", es: "El gimnasio fantasma" },
    sentences: [
      {
        text: "I signed up for a gym membership in January to prove I'm an adult.",
        tr: { ar: "اشتركت في الجيم في يناير عشان أثبت إني شخص ناضج.", es: "Me apunté al gimnasio en enero para demostrar que soy adulto." },
      },
      {
        text: "I've been paying forty dollars a month just to feel guilty from my couch.",
        tr: { ar: "بدفع أربعين دولار كل شهر بس عشان أحس بالذنب وأنا نايم على الكنبة.", es: "Pago cuarenta dólares al mes solo para sentirme culpable desde el sofá." },
      },
      {
        text: "Yesterday I drove past the building, so I basically did cardio.",
        tr: { ar: "امبارح عدّيت بالعربية من قدام الجيم، يعني كده لعبت كارديو تقريبًا.", es: "Ayer pasé en coche por delante, así que básicamente hice cardio." },
      },
      {
        text: "The hardest workout is canceling the membership without crying.",
        tr: { ar: "أصعب تمرين في العالم هو إلغاء الاشتراك من غير ما تعيّط.", es: "El ejercicio más duro es cancelar la cuota sin llorar." },
      },
    ],
    simple: [
      { text: "I joined a gym in January.", tr: { ar: "اشتركت في جيم في يناير.", es: "Me uní a un gimnasio en enero." } },
      { text: "I pay every month, but I stay on the sofa.", tr: { ar: "بدفع كل شهر بس بقعد على الكنبة.", es: "Pago cada mes, pero me quedo en el sofá." } },
      { text: "I drove near the gym yesterday. That counts as sports!", tr: { ar: "سقت جنب الجيم امبارح. ده يتحسب رياضة!", es: "Pasé cerca ayer. ¡Eso cuenta como deporte!" } },
      { text: "Stopping the membership is very hard.", tr: { ar: "إلغاء الاشتراك صعب جدًا.", es: "Cancelar la membresía es muy difícil." } },
    ],
    vocab: [
      { term: "sign up for", meaning: { ar: "يشترك في", es: "apuntarse a, inscribirse" }, example: "I signed up for a cooking class." },
      { term: "feel guilty", meaning: { ar: "يشعر بالذنب", es: "sentirse culpable" }, example: "I feel guilty when I skip breakfast." },
      { term: "drive past", meaning: { ar: "يمر بالسيارة أمام", es: "pasar en coche por delante" }, example: "We drove past your old school." },
      { term: "workout", meaning: { ar: "تمرين رياضي", es: "entrenamiento" }, example: "That 20-minute workout tired me out." },
    ],
    grammar: {
      title: { ar: "basically: يعني بالمختصر", es: "basically: básicamente" },
      body: {
        ar: "كلمة إنقاذ يومية لما تحب تبالغ بسخرية أو تلخص الموقف بكلمة واحدة. تحطها قبل الفعل: I basically slept all day.",
        es: "Palabra mágica para exagerar con humor o resumir todo: «I basically slept all day».",
      },
      example: "I drove past the building, so I basically did cardio.",
    },
    shadow: [
      { text: "I've been paying forty dollars a month just to feel guilty from my couch.", emotion: { ar: "قُلها بنبرة كوميدي على مسرح", es: "Dilo como cómico en un escenario" } },
      { text: "Yesterday I drove past the building, so I basically did cardio.", emotion: { ar: "قُلها بفخر كاذب جدًا", es: "Dilo con orgullo totalmente falso" } },
    ],
    quote: "Yesterday I drove past the building, so I basically did cardio.",
  },
  {
    id: "en-comedy-2",
    target: "en",
    category: "comedy",
    emoji: "😴",
    mood: COMEDY_BITE,
    title: { ar: "معركة المنبّه الساعة سبعة", es: "La batalla del despertador" },
    sentences: [
      {
        text: "I set five alarms every night like I'm preparing for a hostage rescue.",
        tr: { ar: "بظبط خمس منبّهات كل ليلة كأني رايح عملية إنقاذ رهائن.", es: "Pongo cinco alarmas cada noche como si fuera a rescatar rehenes." },
      },
      {
        text: "My brain treats the snooze button like a magical time machine.",
        tr: { ar: "عقلي بيتعامل مع زر الغفوة كأنه آلة زمن سحرية.", es: "Mi cerebro trata el botón de posponer como una máquina del tiempo." },
      },
      {
        text: "I close my eyes for nine minutes and somehow wake up in next Tuesday.",
        tr: { ar: "بغمّض عيني تسع دقايق وبصحى فجأة يوم التلات الجاي.", es: "Cierro los ojos nueve minutos y despierto el martes que viene." },
      },
      {
        text: "At this point, I'm not even late — I'm just fashionably defeated.",
        tr: { ar: "عند المرحلة دي أنا مش متأخر… أنا منهزم بشياكة.", es: "A estas alturas no llego tarde: estoy elegantemente derrotado." },
      },
    ],
    simple: [
      { text: "I set five alarms every night.", tr: { ar: "بظبط خمس منبّهات كل ليلة.", es: "Pongo cinco alarmas cada noche." } },
      { text: "I always press the snooze button.", tr: { ar: "دايمًا بضغط زر الغفوة.", es: "Siempre pulso posponer." } },
      { text: "Nine minutes feel like one second.", tr: { ar: "تسع دقايق بتحس كأنها ثانية واحدة.", es: "Nueve minutos parecen un segundo." } },
      { text: "I am late again, but I stay calm.", tr: { ar: "أنا متأخر تاني بس هادي.", es: "Llego tarde otra vez, pero tranquilo." } },
    ],
    vocab: [
      { term: "set an alarm", meaning: { ar: "يضبط منبّهًا", es: "poner una alarma" }, example: "Set an alarm so you don't miss the bus." },
      { term: "snooze", meaning: { ar: "يأخذ غفوة إضافية", es: "posponer (la alarma)" }, example: "He hit snooze three times." },
      { term: "somehow", meaning: { ar: "بطريقة ما", es: "de algún modo" }, example: "I somehow lost my keys inside my own room." },
      { term: "at this point", meaning: { ar: "في هذه المرحلة", es: "a estas alturas" }, example: "At this point, we might as well walk." },
    ],
    grammar: {
      title: { ar: "like + جملة: كأني…", es: "like + frase: como si…" },
      body: {
        ar: "في الإنجليزي اليومي بتشبه أي حاجة بأسلوب مضحك باستخدام like قبل جملة كاملة: like I'm preparing for a movie!",
        es: "En inglés cotidiano puedes exagerar usando «like» antes de una frase entera: «like I'm preparing for a movie!».",
      },
      example: "I set five alarms every night like I'm preparing for a hostage rescue.",
    },
    shadow: [
      { text: "My brain treats the snooze button like a magical time machine.", emotion: { ar: "قُلها وأنت بتتثاءب وتمثّل الذكاء", es: "Dilo bostezando con aire filosófico" } },
      { text: "I close my eyes for nine minutes and somehow wake up in next Tuesday.", emotion: { ar: "قُلها بصدمة مضحكة", es: "Dilo con cara de susto gracioso" } },
    ],
    quote: "I close my eyes for nine minutes and somehow wake up in next Tuesday.",
  },
  {
    id: "en-comedy-3",
    target: "en",
    category: "comedy",
    emoji: "🛒",
    mood: COMEDY_BITE,
    title: { ar: "كذبة «حاجة واحدة بس»", es: "La mentira de «solo una cosa»" },
    sentences: [
      {
        text: "I walked into the supermarket strictly for one carton of milk.",
        tr: { ar: "دخلت السوبرماركت مخصوص عشان علبة لبن واحدة بس.", es: "Entré al supermercado únicamente por un cartón de leche." },
      },
      {
        text: "Twenty minutes later, I'm holding a scented candle and two giant watermelons.",
        tr: { ar: "بعد عشرين دقيقة، لقيت نفسي ماسك شمعة معطّرة وبطيختين عملاقتين.", es: "Veinte minutos después llevo una vela aromática y dos sandías gigantes." },
      },
      {
        text: "The cashier looked at me like I was preparing for the apocalypse.",
        tr: { ar: "الكاشير بصّلي كأني بستعد لنهاية العالم.", es: "El cajero me miró como si me preparara para el fin del mundo." },
      },
      {
        text: "And yes, I completely forgot the milk.",
        tr: { ar: "وطبعًا، نسيت اللبن تمامًا.", es: "Y sí, olvidé por completo la leche." },
      },
    ],
    simple: [
      { text: "I went to the store to buy only milk.", tr: { ar: "رحت المحل عشان أشتري لبن بس.", es: "Fui a la tienda solo por leche." } },
      { text: "I bought a candle and two big fruits.", tr: { ar: "اشتريت شمعة واتنين بطيخ كبار.", es: "Compré una vela y dos sandías grandes." } },
      { text: "The worker looked very surprised.", tr: { ar: "الموظف كان شكله مستغرب جدًا.", es: "El empleado parecía muy sorprendido." } },
      { text: "Then I forgot the milk.", tr: { ar: "وبعدين نسيت اللبن.", es: "Y luego olvidé la leche." } },
    ],
    vocab: [
      { term: "strictly", meaning: { ar: "حصرًا / بالضبط بس", es: "únicamente, estrictamente" }, example: "I came strictly for the free coffee." },
      { term: "scented candle", meaning: { ar: "شمعة معطّرة", es: "vela aromática" }, example: "She bought a vanilla scented candle." },
      { term: "apocalypse", meaning: { ar: "نهاية العالم", es: "apocalipsis, fin del mundo" }, example: "The empty bread shelf looked like an apocalypse." },
      { term: "completely forgot", meaning: { ar: "نسي تمامًا", es: "olvidó por completo" }, example: "Oops, I completely forgot your birthday." },
    ],
    grammar: {
      title: { ar: "I'm holding… (مضارع للحكي الحي)", es: "Presente para contar algo gracioso" },
      body: {
        ar: "لما تحكي نكتة أو موقف باللغة المحكية، تقدر تستخدم المضارع عشان القصة تحس إنها بتحصل دلوقتي وتضحّك أكتر!",
        es: "Al contar una anécdota graciosa, usar presente hace que parezca que ocurre ahora mismo.",
      },
      example: "Twenty minutes later, I'm holding a scented candle.",
    },
    shadow: [
      { text: "Twenty minutes later, I'm holding a scented candle and two giant watermelons.", emotion: { ar: "قُلها باستغراب وكأنك مش مصدّق نفسك", es: "Dilo alucinando contigo mismo" } },
      { text: "And yes, I completely forgot the milk.", emotion: { ar: "قُلها بتنهيدة استسلام مضحكة", es: "Dilo con resignación cómica" } },
    ],
    quote: "And yes, I completely forgot the milk.",
  },
];

/** Flat pool of built-in vocab items used as quiz distractors for the 30-Second Memory Check. */
export const ALL_BUILT_IN_VOCAB: VocabItem[] = SCENES.flatMap((s) => s.vocab);
