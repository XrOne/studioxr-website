/**
 * Textes de /manifeste, par langue. Le français est la source.
 * Un paragraphe = suite de segments ; { b } = passage en exergue.
 * Les lignes rouges viennent de Sanity en français ; dans les autres
 * langues, on affiche leur traduction ci-dessous (engagements).
 */
import type { Locale } from "../config";
import type { EngagementFallback } from "@/lib/content-fallback";

export type Segment = string | { b: string };
export type Para = { quote?: boolean; parts: Segment[] };

export interface ManifesteCopy {
  metaTitle: string;
  metaDescription: string;
  homeAria: string;
  back: string;
  h1: string;
  baselineLeft: string;
  baselineRight: string;
  statement: { l1: string; l2: string; accent: string; l3: string; l4: string };
  /** Texte alternatif de l'image du manifeste (reconstitution fictive, aucun texte sur l'image). */
  imageAlt: string;
  believeA: string;
  believeB: string;
  body: Para[];
  positionEyebrow: string;
  positionA: string;
  positionB: string;
  changes: { pre: string; accent: string; post: string; items: string[] };
  commits: { pre: string; accent: string; post: string; items: string[] };
  redEyebrow: string;
  redA: string;
  redB: string;
  /** Traduction des lignes rouges (absent en français : Sanity fait foi). */
  engagements?: EngagementFallback[];
  marquee: string[];
}

export const MANIFESTE_COPY: Record<Locale, ManifesteCopy> = {
  fr: {
    metaTitle: "Manifeste",
    metaDescription:
      "Tourner à l'ère de l'IA. Sans la subir. Sans la fétichiser. Onze ans à manipuler les outils — Studio Jenial.",
    homeAria: "Studio Jenial — Accueil",
    back: "← Retour à l'accueil",
    h1: "MANIFESTE.",
    baselineLeft: "Studio Jenial · Manifeste",
    baselineRight: "Du script au pixel · 2026",
    statement: {
      l1: "L'IA NE REMPLACE",
      l2: "PAS LE",
      accent: "RÉALISATEUR.",
      l3: "ELLE ÉLARGIT",
      l4: "SON CHAMP.",
    },
    imageAlt: "Reconstitution fictive, façon film Super 8 de Mai 68 : des manifestants brandissent des pancartes « Cinéma, pas Cinémia ! », « L'IA ne fait pas le moine », « Hasta la vista, baby ! », « Si vous ne m'aimez pas… », « IA-t-il un réal pour sauver le monde ? », et une banderole « Manifeste », filmés par un opérateur caméra à l'épaule.",
    believeA: "CE QUE NOUS",
    believeB: "CROYONS.",
    body: [
      { parts: ["Depuis ", { b: "2014, de Cannes à Paris" }, ", nous fabriquons des images là où la frontière du réel devient floue. VR. AR. Plans IA. Production hybride."] },
      { parts: ["L'IA générative, c'est ", { b: "une nouvelle approche de la chaîne de production" }, " : rapide, exigeante, parfois trompeuse. Elle traverse l'écriture, la préparation, le tournage et la postproduction."] },
      { quote: true, parts: ["L'IA ne crée pas du sens. Elle amplifie ce qu'on lui confie."] },
      { parts: ["Notre métier n'a pas changé. ", { b: "Nous racontons des histoires." }, " Nous lisons des scénarios. Nous éclairons des décors. Nous cadrons des regards. Nous étalonnons des images. La technologie sert. Elle ne décide pas."] },
      { parts: ["Mais l'IA change ", { b: "les règles du temps" }, ". Avant d'écrire une scène, on peut tester sa structure. Avant de poser un rideau, on peut voir le décor finalisé. Avant de tourner une séquence, on peut la prévisualiser. Avant la post-prod, on peut tester l'étalonnage. C'est ça, la production hybride."] },
      { quote: true, parts: ["Plus vite. Plus juste. Plus humain."] },
      { parts: ["Nous travaillons pour les productions qui veulent ", { b: "élever le standard" }, ". Pas pour celles qui cherchent un raccourci. L'IA élargit les possibilités de réalisation."] },
      { parts: ["Et nous le disons clairement : ", { b: "il y a des choses que l'IA ne fera jamais à votre place." }, " Diriger des comédiens. Sentir une lumière. Trouver le bon raccord. Ces choses-là restent à vous. Nous, on s'occupe du reste."] },
    ],
    positionEyebrow: "NOTRE POSITION",
    positionA: "CE QUI CHANGE.",
    positionB: "CE QU'ON ENGAGE.",
    changes: {
      pre: "Ce que",
      accent: "l'IA change",
      post: "vraiment.",
      items: [
        "Les décors deviennent visualisables avant tournage. Plus de mauvaises surprises sur site.",
        "Le découpage technique se construit en heures, plus en jours.",
        "Les plans IA s'intègrent aux rushes — quand le scénario les justifie.",
        "L'étalonnage HDR / 32-bit float devient accessible à des projets moyens.",
        "Chaque corps de métier peut tester avant que l'équipe technique ne soit mobilisée.",
        "Le standard cinéma monte. Le médiocre devient instantanément visible.",
      ],
    },
    commits: {
      pre: "Ce que",
      accent: "nous",
      post: "engageons.",
      items: [
        "Onze ans d'images. Avant que l'IA générative ne devienne un argument commercial.",
        "Maîtrise complète : développement, pré-prod, tournage, post-prod, formation des équipes.",
        "Direction artistique avant outil. La machine ne propose jamais en premier.",
        "Vos données restent vôtres. Aucun modèle entraîné sur vos rushes sans votre accord écrit, et seulement pour votre film.",
        "Transparence sur ce que l'IA fait — et sur ce qu'elle ne fait pas.",
        "Conseil indépendant : on vous dit ce qu'il vaut mieux ne pas automatiser.",
      ],
    },
    redEyebrow: "LIGNES ROUGES",
    redA: "CE QU'ON NE",
    redB: "FERA PAS.",
    marquee: ["Pionniers depuis 2014", "L'IA n'écrit pas l'histoire", "Le récit reste roi", "Plus vite. Plus juste. Plus humain."],
  },
  en: {
    metaTitle: "Manifesto",
    metaDescription:
      "Filmmaking in the age of AI. Without being ruled by it. Without fetishizing it. Eleven years of hands-on work with the tools — Studio Jenial.",
    homeAria: "Studio Jenial — Home",
    back: "← Back to home",
    h1: "MANIFESTO.",
    baselineLeft: "Studio Jenial · Manifesto",
    baselineRight: "From script to pixel · 2026",
    statement: {
      l1: "AI DOESN'T REPLACE",
      l2: "THE",
      accent: "DIRECTOR.",
      l3: "IT WIDENS",
      l4: "THE FRAME.",
    },
    imageAlt: "Fictional reconstruction, in the style of a May 1968 Super 8 film: protesters hold up French placards reading “Cinema, not Cinémia!”, “AI doesn't make the monk”, “Hasta la vista, baby!”, “If you don't love me…”, “Is there a director to save the world?”, and a “Manifeste” banner, filmed by a camera operator.",
    believeA: "WHAT WE",
    believeB: "BELIEVE.",
    body: [
      { parts: ["Since ", { b: "2014, from Cannes to Paris" }, ", we've been making images where the line between real and unreal blurs. VR. AR. AI shots. Hybrid production."] },
      { parts: ["Generative AI is ", { b: "a new approach to the production chain" }, ": fast, demanding, sometimes deceptive. It runs through writing, prep, the shoot and post-production."] },
      { quote: true, parts: ["AI doesn't create meaning. It amplifies what you give it."] },
      { parts: ["Our craft hasn't changed. ", { b: "We tell stories." }, " We read scripts. We light sets. We frame looks. We grade images. Technology serves. It doesn't decide."] },
      { parts: ["But AI changes ", { b: "the rules of time" }, ". Before writing a scene, you can test its structure. Before hanging a curtain, you can see the finished set. Before shooting a sequence, you can previz it. Before post, you can test the grade. That's hybrid production."] },
      { quote: true, parts: ["Faster. Truer. More human."] },
      { parts: ["We work for productions that want to ", { b: "raise the bar" }, ". Not for those looking for a shortcut. AI widens what directing can achieve."] },
      { parts: ["And we say it plainly: ", { b: "there are things AI will never do for you." }, " Directing actors. Feeling the light. Finding the right match cut. Those stay yours. We take care of the rest."] },
    ],
    positionEyebrow: "OUR STANCE",
    positionA: "WHAT CHANGES.",
    positionB: "WHAT WE COMMIT TO.",
    changes: {
      pre: "What",
      accent: "AI really",
      post: "changes.",
      items: [
        "Sets can be visualized before the shoot. No more bad surprises on location.",
        "A technical shot list takes hours, not days.",
        "AI shots blend into the rushes — when the script calls for them.",
        "HDR / 32-bit float grading becomes affordable for mid-budget projects.",
        "Every department can test before the crew is mobilized.",
        "The cinema standard rises. Mediocrity shows instantly.",
      ],
    },
    commits: {
      pre: "What",
      accent: "we",
      post: "commit to.",
      items: [
        "Eleven years of images. Before generative AI became a sales pitch.",
        "End-to-end mastery: development, pre-production, shoot, post, team training.",
        "Art direction before tools. The machine never makes the first proposal.",
        "Your data stays yours. No model trained on your rushes without your written consent, and only for your film.",
        "Transparency about what AI does — and what it doesn't.",
        "Independent advice: we tell you what's better left un-automated.",
      ],
    },
    redEyebrow: "RED LINES",
    redA: "WHAT WE",
    redB: "WON'T DO.",
    engagements: [
      { number: "01", title: "No deepfakes.", description: "No generated face standing in for a real person without written consent." },
      { number: "02", title: "No stolen style.", description: "No prompts imitating an identifiable living artist. A style is built, not copied." },
      { number: "03", title: "No black box.", description: "We document which models, which prompts, which iterations. You know where every pixel comes from." },
      { number: "04", title: "No passing off.", description: "If a shot is AI, we say so. Your credits stay honest." },
      { number: "05", title: "No all-AI.", description: "Reality remains the raw material. AI augments. It doesn't replace." },
      { number: "06", title: "No rushing.", description: "If we tell you a shot needs a real shoot, it's a real shoot." },
    ],
    marquee: ["Pioneers since 2014", "AI doesn't write the story", "Story is still king", "Truer. More human."],
  },
  es: {
    metaTitle: "Manifiesto",
    metaDescription:
      "Rodar en la era de la IA. Sin padecerla. Sin fetichizarla. Once años trabajando con las herramientas — Studio Jenial.",
    homeAria: "Studio Jenial — Inicio",
    back: "← Volver al inicio",
    h1: "MANIFIESTO.",
    baselineLeft: "Studio Jenial · Manifiesto",
    baselineRight: "Del guion al píxel · 2026",
    statement: {
      l1: "LA IA NO SUSTITUYE",
      l2: "AL",
      accent: "DIRECTOR.",
      l3: "AMPLÍA",
      l4: "SU CAMPO.",
    },
    imageAlt: "Reconstrucción ficticia, al estilo de una película Super 8 de Mayo del 68: manifestantes con pancartas en francés «¡Cine, no Cinémia!», «La IA no hace al monje», «¡Hasta la vista, baby!», «Si no me quieren…», «¿Hay un director para salvar el mundo?», y una pancarta «Manifeste», filmados por un operador de cámara.",
    believeA: "LO QUE",
    believeB: "CREEMOS.",
    body: [
      { parts: ["Desde ", { b: "2014, de Cannes a París" }, ", fabricamos imágenes allí donde la frontera de lo real se vuelve difusa. VR. AR. Planos IA. Producción híbrida."] },
      { parts: ["La IA generativa es ", { b: "un nuevo enfoque de la cadena de producción" }, ": rápida, exigente, a veces engañosa. Atraviesa la escritura, la preparación, el rodaje y la postproducción."] },
      { quote: true, parts: ["La IA no crea sentido. Amplifica lo que se le confía."] },
      { parts: ["Nuestro oficio no ha cambiado. ", { b: "Contamos historias." }, " Leemos guiones. Iluminamos decorados. Encuadramos miradas. Etalonamos imágenes. La tecnología sirve. No decide."] },
      { parts: ["Pero la IA cambia ", { b: "las reglas del tiempo" }, ". Antes de escribir una escena, se puede probar su estructura. Antes de colgar una cortina, se puede ver el decorado terminado. Antes de rodar una secuencia, se puede previsualizar. Antes de la postproducción, se puede probar el etalonaje. Eso es la producción híbrida."] },
      { quote: true, parts: ["Más rápido. Más justo. Más humano."] },
      { parts: ["Trabajamos para las producciones que quieren ", { b: "elevar el estándar" }, ". No para las que buscan un atajo. La IA amplía las posibilidades de la realización."] },
      { parts: ["Y lo decimos claramente: ", { b: "hay cosas que la IA nunca hará por usted." }, " Dirigir actores. Sentir una luz. Encontrar el raccord justo. Eso sigue siendo suyo. Nosotros nos ocupamos del resto."] },
    ],
    positionEyebrow: "NUESTRA POSICIÓN",
    positionA: "LO QUE CAMBIA.",
    positionB: "LO QUE NOS COMPROMETE.",
    changes: {
      pre: "Lo que",
      accent: "la IA cambia",
      post: "de verdad.",
      items: [
        "Los decorados se pueden visualizar antes del rodaje. Se acabaron las malas sorpresas en localización.",
        "La planificación técnica se construye en horas, no en días.",
        "Los planos IA se integran en los copiones — cuando el guion lo justifica.",
        "El etalonaje HDR / 32-bit float se vuelve accesible para proyectos medianos.",
        "Cada departamento puede probar antes de movilizar al equipo técnico.",
        "El estándar cine sube. Lo mediocre se ve al instante.",
      ],
    },
    commits: {
      pre: "Lo que",
      accent: "nosotros",
      post: "garantizamos.",
      items: [
        "Once años de imágenes. Antes de que la IA generativa se convirtiera en argumento comercial.",
        "Dominio completo: desarrollo, preproducción, rodaje, postproducción, formación de equipos.",
        "Dirección de arte antes que herramienta. La máquina nunca propone primero.",
        "Sus datos siguen siendo suyos. Ningún modelo entrenado con sus copiones sin su consentimiento por escrito, y solo para su película.",
        "Transparencia sobre lo que hace la IA — y lo que no hace.",
        "Asesoría independiente: le decimos lo que es mejor no automatizar.",
      ],
    },
    redEyebrow: "LÍNEAS ROJAS",
    redA: "LO QUE NO",
    redB: "HAREMOS.",
    engagements: [
      { number: "01", title: "Nada de deepfakes.", description: "Ningún rostro generado para encarnar a una persona real sin consentimiento por escrito." },
      { number: "02", title: "Nada de estilo robado.", description: "Ningún prompt que imite a un artista vivo identificable. El estilo se construye, no se copia." },
      { number: "03", title: "Nada de caja negra.", description: "Documentamos qué modelos, qué prompts, qué iteraciones. Usted sabe de dónde viene cada píxel." },
      { number: "04", title: "Nada de suplantación.", description: "Si un plano es IA, lo indicamos. Sus créditos siguen siendo honestos." },
      { number: "05", title: "Nada de todo-IA.", description: "Lo real sigue siendo la materia prima. La IA aumenta. No sustituye." },
      { number: "06", title: "Nada de prisas.", description: "Si le decimos que un plano exige un rodaje real, es un rodaje real." },
    ],
    marquee: ["Pioneros desde 2014", "La IA no escribe la historia", "El relato sigue siendo el rey", "Más rápido. Más justo. Más humano."],
  },
  ar: {
    metaTitle: "البيان",
    metaDescription:
      "التصوير في عصر الذكاء الاصطناعي. دون الخضوع له. ودون تقديسه. أحد عشر عامًا من العمل بهذه الأدوات — Studio Jenial.",
    homeAria: "Studio Jenial — الصفحة الرئيسية",
    back: "→ العودة إلى الصفحة الرئيسية",
    h1: "البيان.",
    baselineLeft: "Studio Jenial · البيان",
    baselineRight: "من السيناريو إلى البكسل · 2026",
    statement: {
      l1: "الذكاء الاصطناعي",
      l2: "لا يحلّ محلّ",
      accent: "المخرج.",
      l3: "بل يوسّع",
      l4: "مجال رؤيته.",
    },
    imageAlt: "إعادة تمثيل خيالية بأسلوب فيلم Super 8 من أحداث مايو 1968: متظاهرون يرفعون لافتات بالفرنسية «سينما، لا Cinémia!»، «الذكاء الاصطناعي لا يصنع الراهب»، «Hasta la vista, baby!»، «إن لم تحبّوني…»، «هل من مخرج لينقذ العالم؟»، ولافتة «Manifeste»، يصوّرهم مصوّر بكاميرا.",
    believeA: "ما",
    believeB: "نؤمن به.",
    body: [
      { parts: ["منذ ", { b: "2014، من كان إلى باريس" }, "، نصنع الصور حيث تصبح حدود الواقع ضبابية. الواقع الافتراضي. الواقع المعزّز. لقطات بالذكاء الاصطناعي. إنتاج هجين."] },
      { parts: ["الذكاء الاصطناعي التوليدي ", { b: "مقاربة جديدة لسلسلة الإنتاج" }, ": سريعة، متطلّبة، ومضلِّلة أحيانًا. تمرّ بالكتابة، والتحضير، والتصوير، وما بعد الإنتاج."] },
      { quote: true, parts: ["الذكاء الاصطناعي لا يصنع المعنى. بل يضخّم ما نعهد به إليه."] },
      { parts: ["مهنتنا لم تتغيّر. ", { b: "نحن نروي القصص." }, " نقرأ السيناريوهات. نضيء الديكورات. نؤطّر النظرات. نصحّح ألوان الصور. التكنولوجيا تخدم. ولا تقرّر."] },
      { parts: ["لكن الذكاء الاصطناعي يغيّر ", { b: "قواعد الزمن" }, ". قبل كتابة مشهد، يمكن اختبار بنيته. قبل تعليق ستارة، يمكن رؤية الديكور مكتملًا. قبل تصوير مشهد، يمكن تصوّره مسبقًا. قبل ما بعد الإنتاج، يمكن اختبار تصحيح الألوان. هذا هو الإنتاج الهجين."] },
      { quote: true, parts: ["أسرع. أدقّ. أكثر إنسانية."] },
      { parts: ["نعمل مع الإنتاجات التي تريد ", { b: "رفع المعايير" }, ". لا مع تلك التي تبحث عن طريق مختصر. الذكاء الاصطناعي يوسّع إمكانيات الإخراج."] },
      { parts: ["ونقولها بوضوح: ", { b: "هناك أشياء لن يقوم بها الذكاء الاصطناعي مكانكم أبدًا." }, " إدارة الممثلين. الإحساس بالضوء. إيجاد الربط الصحيح بين اللقطات. هذه تبقى لكم. ونحن نتولّى الباقي."] },
    ],
    positionEyebrow: "موقفنا",
    positionA: "ما الذي يتغيّر.",
    positionB: "وبماذا نلتزم.",
    changes: {
      pre: "ما يغيّره",
      accent: "الذكاء الاصطناعي",
      post: "فعلًا.",
      items: [
        "يمكن تصوّر الديكورات قبل التصوير. لا مفاجآت سيئة في الموقع بعد الآن.",
        "التقطيع الفني يُنجز في ساعات، لا في أيام.",
        "لقطات الذكاء الاصطناعي تندمج في المواد المصوّرة — حين يبرّرها السيناريو.",
        "تصحيح الألوان بتقنية HDR وبدقة 32 بت عائمة يصبح في متناول المشاريع المتوسطة.",
        "كل قسم يمكنه الاختبار قبل حشد الفريق التقني.",
        "المعيار السينمائي يرتفع. والرديء يظهر فورًا.",
      ],
    },
    commits: {
      pre: "ما",
      accent: "نلتزم",
      post: "به.",
      items: [
        "أحد عشر عامًا من الصور. قبل أن يصبح الذكاء الاصطناعي التوليدي حجّة تسويقية.",
        "إتقان كامل: التطوير، ما قبل الإنتاج، التصوير، ما بعد الإنتاج، تدريب الفرق.",
        "الإدارة الفنية قبل الأداة. الآلة لا تقترح أولًا أبدًا.",
        "بياناتكم تبقى ملككم. لا نموذج يُدرَّب على موادكم المصوّرة دون موافقتكم الخطية، ولفيلمكم وحده.",
        "الشفافية بشأن ما يفعله الذكاء الاصطناعي — وما لا يفعله.",
        "استشارة مستقلّة: نقول لكم ما يُستحسن عدم أتمتته.",
      ],
    },
    redEyebrow: "خطوط حمراء",
    redA: "ما لن",
    redB: "نفعله.",
    engagements: [
      { number: "01", title: "لا للتزييف العميق.", description: "لا وجه مولَّد يجسّد شخصًا حقيقيًا دون موافقة خطية." },
      { number: "02", title: "لا لسرقة الأسلوب.", description: "لا أوامر تحاكي فنانًا حيًّا يمكن التعرّف عليه. الأسلوب يُبنى، ولا يُنسخ." },
      { number: "03", title: "لا للصندوق الأسود.", description: "نوثّق النماذج والأوامر والمحاولات. تعرفون مصدر كل بكسل." },
      { number: "04", title: "لا للانتحال.", description: "إذا كانت اللقطة مولَّدة بالذكاء الاصطناعي، نقول ذلك. وتبقى شارة الفيلم صادقة." },
      { number: "05", title: "لا للذكاء الاصطناعي الكامل.", description: "الواقع يبقى المادة الأولى. الذكاء الاصطناعي يعزّز. ولا يحلّ محلّه." },
      { number: "06", title: "لا للتسرّع.", description: "إذا قلنا لكم إن لقطة ما تتطلّب تصويرًا حقيقيًا، فهي تتطلّب تصويرًا حقيقيًا." },
    ],
    marquee: ["روّاد منذ 2014", "الذكاء الاصطناعي لا يكتب القصة", "السرد يبقى سيّد الموقف", "أسرع. أدقّ. أكثر إنسانية."],
  },
};
