/** Textes du bloc Réalisations (Déclics, La Voix du Perroquet, Ado), par langue. */
import type { Locale } from "../config";

interface PairCopy {
  label: string;
  after: string;
  caption: string;
  boardAlt: string;
  afterAlt: string;
}

export interface RealisationsCopy {
  kicker: string;
  title: string;
  titleEm: string;
  lede: string;
  filterAria: string;
  filters: { all: string; serie: string; previs: string; court: string };
  show: (label: string) => string;
  declics: {
    meta: string;
    tag: string;
    stats: [string, string][];
    body: string;
    talk: string;
    talkLink: string;
    chain: string;
    before: string;
    compare: string;
    pairs: PairCopy[];
    episodesMeta: string;
    episodes: { alt: string; label: string }[];
  };
  perroquet: {
    meta: string;
    tag: string;
    beforeText: string;
    slug: string;
    lines: string[];
    sequencer: string;
    beforeBoard: string;
    afterShot: string;
    compare: string;
    boardAlt: string;
    afterAlt: string;
    takesTitle: string;
    takes: string[];
    ctaSame: string;
    ctaSelf: string;
    tools: string;
  };
  ado: {
    meta: string;
    tag: string;
    stats: [string, string][];
    beforeScript: string;
    slug: string;
    text: string;
    breakdown: string;
    after: string;
    alt: string;
    takes: string[];
  };
}

export const REALISATIONS_COPY: Record<Locale, RealisationsCopy> = {
  fr: {
    kicker: "↳ Réalisations · du texte au plan",
    title: "Des films,",
    titleEm: "pas des démos.",
    lede: "Trois projets réels. Chaque fiche montre le point de départ, le plan obtenu et les versions écartées.",
    filterAria: "Filtrer les projets",
    filters: { all: "Tout", serie: "Série", previs: "Prévisualisation", court: "Court métrage" },
    show: (l) => `Afficher ${l}`,
    declics: {
      meta: "Série · ARTE · 13 × 24 min · mai à décembre 2025",
      tag: "Là où est né Jenial",
      stats: [
        ["plans IA produits", "400+"],
        ["des plans de la série", "70 %"],
        ["du budget des premières saisons", "< 50 %"],
        ["pour 13 × 24 min", "6 mois"],
      ],
      body:
        "Saison 2 de la série de vulgarisation scientifique d’ARTE, en théâtre d’ombres. Le plus dur : des silhouettes qui doivent rester lisibles et identiques d’un plan à l’autre. Nous avons construit nos propres workflows pour y arriver, puis livré la série pour la diffusion.",
      talk: "Retour d’expérience présenté au SATIS 2025.",
      talkLink: "Voir la table ronde « Agents IA et métiers audiovisuels »",
      chain:
        "Storyboard → tri des plans → style par lumière et décor → composition → génération par lots → reprises, contrôle et livraison",
      before: "Avant · la planche storyboard",
      compare: "Glisser pour comparer la planche et l’image finale",
      pairs: [
        {
          label: "Planche 3C · Kenya",
          after: "Après · le plan animé",
          caption: "Il y a 3,3 millions d’années, au bord du lac Turkana : des chasseurs taillent la pierre. Planche 3C → plan animé SQ0020-0030.",
          boardAlt: "Planche storyboard noir et blanc : quatre hommes taillent des pierres dans la savane",
          afterAlt: "Plan animé : les mêmes silhouettes au coucher du soleil",
        },
        {
          label: "Planche 1D · le salon",
          after: "Après · le plan animé",
          caption: "Le fils travaille son exposé, Sofia entre dans la pièce. Planche 1D → plan animé SQ0010-0040.",
          boardAlt: "Planche storyboard : le fils à son bureau, Sofia debout à côté",
          afterAlt: "Plan animé : les deux silhouettes dans un salon bleu nuit",
        },
        {
          label: "Planche 3B · le doigt",
          after: "Après · le concept IA",
          caption: "Le fils pointe l’extérieur au hasard, crash zoom. Planche 3B → concept IA SQ0020-0020.",
          boardAlt: "Planche storyboard : silhouette du fils qui pointe du doigt",
          afterAlt: "Concept IA : la même silhouette, lumières de la ville en bokeh",
        },
      ],
      episodesMeta: "Déclics · une même direction d’un épisode à l’autre",
      episodes: [
        { alt: "Silhouettes d’un couple à une table de café, lumière ambrée", label: "E202 · terrasse de café" },
        { alt: "Silhouette d’une usine à contre-jour", label: "E204 · usine au crépuscule" },
        { alt: "Silhouette d’un homme au chapeau conique, montagnes dans la brume", label: "E205 · Asie, premières poteries" },
        { alt: "Silhouette du fils dans un salon éclairé par un écran", label: "E205 · le salon, la nuit" },
      ],
    },
    perroquet: {
      meta: "Prévisualisation · long métrage en préparation",
      tag: "Storyboard réaliste · fait dans Cinem-IA",
      beforeText: "Avant · le texte",
      slug: "INT. Maison d’UGI",
      lines: [
        "UGI, 10 ans, et PACO, le perroquet vert et bleu — mémoire vivante de la maison, miroir sonore d’UGI.",
        "Couleurs chaudes. Objets marocains, cubains, manouches.",
      ],
      sequencer: "Extrait du séquencier · 34 séquences",
      beforeBoard: "Avant · le storyboard",
      afterShot: "Après · le plan réaliste",
      compare: "Glisser pour comparer le storyboard et le plan",
      boardAlt: "Storyboard au crayon : UGI assis face à Paco sur son perchoir",
      afterAlt: "UGI assis face à Paco dans le salon, lumière de fin d’après-midi",
      takesTitle: "Les prises · régénérer ajoute une version, rien n’est écrasé",
      takes: ["Prise 1 · retenue", "Prise 2", "Prise 3", "Prise 4", "Prise 5 · écartée (point)"],
      ctaSame: "Le même pour mon film",
      ctaSelf: "Le faire moi-même",
      tools: "Outils : Storyboard · Personnages cohérents · Versions",
    },
    ado: {
      meta: "Court métrage IA · en préparation",
      tag: "Fait avec Jenial Studio",
      stats: [
        ["pages de scénario", "19"],
        ["plans découpés", "245"],
        ["durée du film", "18:01"],
        ["trou ni doublon", "0"],
      ],
      beforeScript: "Avant · le scénario",
      slug: "Séq. 1 — Ext. Parc — Jour · Flash-back",
      text:
        "Dans un parc, deux jeunes enfants jouent. L’un, Franck, est sur un camion qu’il fait avancer avec ses pieds. L’autre, Alex, convoite le camion.",
      breakdown: "Découpage : plan p001 · plan d’ensemble · 24 mm",
      after: "Après · plan p001",
      alt: "Plan d’ensemble d’un parc martiniquais sous un flamboyant en fleur, deux enfants et un camion jouet",
      takes: ["Version 1", "Version 2", "Version 3", "Version 4", "Plaque de lumière du film"],
    },
  },
  en: {
    kicker: "↳ Our work · from page to shot",
    title: "Films,",
    titleEm: "not demos.",
    lede: "Three real projects. Each one shows the starting point, the final shot and the versions we discarded.",
    filterAria: "Filter projects",
    filters: { all: "All", serie: "Series", previs: "Previz", court: "Short film" },
    show: (l) => `Show ${l}`,
    declics: {
      meta: "Series · ARTE · 13 × 24 min · May to December 2025",
      tag: "Where Jenial was born",
      stats: [
        ["AI shots produced", "400+"],
        ["of the series' shots", "70%"],
        ["of earlier seasons' budget", "< 50%"],
        ["for 13 × 24 min", "6 months"],
      ],
      body:
        "Season 2 of ARTE's popular-science series, told in shadow theater. The hardest part: silhouettes that had to stay readable and identical from shot to shot. We built our own workflows to get there, then delivered the series for broadcast.",
      talk: "Case study presented at SATIS 2025.",
      talkLink: "Watch the panel “AI agents and audiovisual crafts” (in French)",
      chain:
        "Storyboard → shot sorting → look by light and set → composition → batch generation → retakes, QC and delivery",
      before: "Before · the storyboard frame",
      compare: "Drag to compare the board and the final image",
      pairs: [
        {
          label: "Board 3C · Kenya",
          after: "After · the animated shot",
          caption: "3.3 million years ago, on the shore of Lake Turkana: hunters knapping stone. Board 3C → animated shot SQ0020-0030.",
          boardAlt: "Black-and-white storyboard frame: four men knapping stones in the savanna",
          afterAlt: "Animated shot: the same silhouettes at sunset",
        },
        {
          label: "Board 1D · the living room",
          after: "After · the animated shot",
          caption: "The son works on his school talk, Sofia walks in. Board 1D → animated shot SQ0010-0040.",
          boardAlt: "Storyboard frame: the son at his desk, Sofia standing beside him",
          afterAlt: "Animated shot: the two silhouettes in a midnight-blue living room",
        },
        {
          label: "Board 3B · the finger",
          after: "After · the AI concept",
          caption: "The son points outside at random, crash zoom. Board 3B → AI concept SQ0020-0020.",
          boardAlt: "Storyboard frame: the son's silhouette pointing",
          afterAlt: "AI concept: the same silhouette, city lights in bokeh",
        },
      ],
      episodesMeta: "Déclics · one consistent direction across episodes",
      episodes: [
        { alt: "Silhouettes of a couple at a café table, amber light", label: "E202 · café terrace" },
        { alt: "Silhouette of a backlit factory", label: "E204 · factory at dusk" },
        { alt: "Silhouette of a man in a conical hat, misty mountains", label: "E205 · Asia, first pottery" },
        { alt: "Silhouette of the son in a living room lit by a screen", label: "E205 · the living room, at night" },
      ],
    },
    perroquet: {
      meta: "Previz · feature film in development",
      tag: "Realistic storyboard · made in Cinem-IA",
      beforeText: "Before · the text",
      slug: "INT. UGI'S HOUSE",
      lines: [
        "UGI, 10, and PACO, the green and blue parrot — the living memory of the house, UGI's echo.",
        "Warm colors. Moroccan, Cuban and Manouche objects.",
      ],
      sequencer: "From the step outline · 34 sequences",
      beforeBoard: "Before · the storyboard",
      afterShot: "After · the realistic shot",
      compare: "Drag to compare the storyboard and the shot",
      boardAlt: "Pencil storyboard: UGI sitting facing Paco on his perch",
      afterAlt: "UGI sitting facing Paco in the living room, late-afternoon light",
      takesTitle: "The takes · regenerating adds a version, nothing is overwritten",
      takes: ["Take 1 · selected", "Take 2", "Take 3", "Take 4", "Take 5 · rejected (focus)"],
      ctaSame: "The same for my film",
      ctaSelf: "Do it myself",
      tools: "Tools: Storyboard · Consistent characters · Versions",
    },
    ado: {
      meta: "AI short film · in development",
      tag: "Made with Jenial Studio",
      stats: [
        ["script pages", "19"],
        ["shots broken down", "245"],
        ["running time", "18:01"],
        ["gaps or duplicates", "0"],
      ],
      beforeScript: "Before · the script",
      slug: "Sc. 1 — Ext. Park — Day · Flashback",
      text:
        "In a park, two young children are playing. One, Franck, sits on a toy truck he pushes along with his feet. The other, Alex, wants the truck.",
      breakdown: "Shot list: shot p001 · wide shot · 24 mm",
      after: "After · shot p001",
      alt: "Wide shot of a Martinique park under a flowering flame tree, two children and a toy truck",
      takes: ["Version 1", "Version 2", "Version 3", "Version 4", "The film's lighting plate"],
    },
  },
  es: {
    kicker: "↳ Trabajos · del texto al plano",
    title: "Películas,",
    titleEm: "no demos.",
    lede: "Tres proyectos reales. Cada ficha muestra el punto de partida, el plano obtenido y las versiones descartadas.",
    filterAria: "Filtrar los proyectos",
    filters: { all: "Todo", serie: "Serie", previs: "Previsualización", court: "Cortometraje" },
    show: (l) => `Mostrar ${l}`,
    declics: {
      meta: "Serie · ARTE · 13 × 24 min · de mayo a diciembre de 2025",
      tag: "Donde nació Jenial",
      stats: [
        ["planos IA producidos", "400+"],
        ["de los planos de la serie", "70 %"],
        ["del presupuesto de las primeras temporadas", "< 50 %"],
        ["para 13 × 24 min", "6 meses"],
      ],
      body:
        "Temporada 2 de la serie de divulgación científica de ARTE, en teatro de sombras. Lo más difícil: siluetas que debían seguir siendo legibles e idénticas de un plano a otro. Construimos nuestros propios workflows para lograrlo y luego entregamos la serie para su emisión.",
      talk: "Experiencia presentada en el SATIS 2025.",
      talkLink: "Ver la mesa redonda «Agentes IA y oficios audiovisuales» (en francés)",
      chain:
        "Storyboard → selección de planos → estilo por luz y decorado → composición → generación por lotes → retomas, control y entrega",
      before: "Antes · la lámina de storyboard",
      compare: "Deslice para comparar la lámina y la imagen final",
      pairs: [
        {
          label: "Lámina 3C · Kenia",
          after: "Después · el plano animado",
          caption: "Hace 3,3 millones de años, a orillas del lago Turkana: unos cazadores tallan la piedra. Lámina 3C → plano animado SQ0020-0030.",
          boardAlt: "Lámina de storyboard en blanco y negro: cuatro hombres tallan piedras en la sabana",
          afterAlt: "Plano animado: las mismas siluetas al atardecer",
        },
        {
          label: "Lámina 1D · el salón",
          after: "Después · el plano animado",
          caption: "El hijo prepara su exposición, Sofía entra en la habitación. Lámina 1D → plano animado SQ0010-0040.",
          boardAlt: "Lámina de storyboard: el hijo en su escritorio, Sofía de pie a su lado",
          afterAlt: "Plano animado: las dos siluetas en un salón azul noche",
        },
        {
          label: "Lámina 3B · el dedo",
          after: "Después · el concepto IA",
          caption: "El hijo señala al exterior al azar, crash zoom. Lámina 3B → concepto IA SQ0020-0020.",
          boardAlt: "Lámina de storyboard: silueta del hijo señalando con el dedo",
          afterAlt: "Concepto IA: la misma silueta, luces de la ciudad en bokeh",
        },
      ],
      episodesMeta: "Déclics · una misma dirección de un episodio a otro",
      episodes: [
        { alt: "Siluetas de una pareja en la mesa de un café, luz ámbar", label: "E202 · terraza de café" },
        { alt: "Silueta de una fábrica a contraluz", label: "E204 · fábrica al anochecer" },
        { alt: "Silueta de un hombre con sombrero cónico, montañas en la niebla", label: "E205 · Asia, primeras cerámicas" },
        { alt: "Silueta del hijo en un salón iluminado por una pantalla", label: "E205 · el salón, de noche" },
      ],
    },
    perroquet: {
      meta: "Previsualización · largometraje en preparación",
      tag: "Storyboard realista · hecho en Cinem-IA",
      beforeText: "Antes · el texto",
      slug: "INT. CASA DE UGI",
      lines: [
        "UGI, 10 años, y PACO, el loro verde y azul — memoria viva de la casa, espejo sonoro de UGI.",
        "Colores cálidos. Objetos marroquíes, cubanos, manouches.",
      ],
      sequencer: "Extracto de la escaleta · 34 secuencias",
      beforeBoard: "Antes · el storyboard",
      afterShot: "Después · el plano realista",
      compare: "Deslice para comparar el storyboard y el plano",
      boardAlt: "Storyboard a lápiz: UGI sentado frente a Paco en su percha",
      afterAlt: "UGI sentado frente a Paco en el salón, luz de última hora de la tarde",
      takesTitle: "Las tomas · regenerar añade una versión, nada se sobrescribe",
      takes: ["Toma 1 · elegida", "Toma 2", "Toma 3", "Toma 4", "Toma 5 · descartada (foco)"],
      ctaSame: "Lo mismo para mi película",
      ctaSelf: "Hacerlo yo mismo",
      tools: "Herramientas: Storyboard · Personajes coherentes · Versiones",
    },
    ado: {
      meta: "Cortometraje IA · en preparación",
      tag: "Hecho con Jenial Studio",
      stats: [
        ["páginas de guion", "19"],
        ["planos desglosados", "245"],
        ["duración de la película", "18:01"],
        ["huecos o duplicados", "0"],
      ],
      beforeScript: "Antes · el guion",
      slug: "Sec. 1 — Ext. Parque — Día · Flashback",
      text:
        "En un parque, dos niños pequeños juegan. Uno, Franck, va sobre un camión que hace avanzar con los pies. El otro, Alex, quiere el camión.",
      breakdown: "Planificación: plano p001 · plano general · 24 mm",
      after: "Después · plano p001",
      alt: "Plano general de un parque de Martinica bajo un flamboyán en flor, dos niños y un camión de juguete",
      takes: ["Versión 1", "Versión 2", "Versión 3", "Versión 4", "Placa de luz de la película"],
    },
  },
  ar: {
    kicker: "↳ أعمالنا · من النص إلى اللقطة",
    title: "أفلام،",
    titleEm: "لا عروض تجريبية.",
    lede: "ثلاثة مشاريع حقيقية. كل بطاقة تُظهر نقطة الانطلاق، واللقطة النهائية، والنسخ المستبعدة.",
    filterAria: "تصفية المشاريع",
    filters: { all: "الكل", serie: "مسلسل", previs: "تصوّر مسبق", court: "فيلم قصير" },
    show: (l) => `عرض ${l}`,
    declics: {
      meta: "مسلسل · ARTE · ‏13 × 24 دقيقة · من مايو إلى ديسمبر 2025",
      tag: "حيث وُلدت Jenial",
      stats: [
        ["لقطة منتَجة بالذكاء الاصطناعي", "+400"],
        ["من لقطات المسلسل", "70%"],
        ["من ميزانية المواسم الأولى", "< 50%"],
        ["لـ 13 حلقة × 24 دقيقة", "6 أشهر"],
      ],
      body:
        "الموسم الثاني من مسلسل التبسيط العلمي على قناة ARTE، بأسلوب مسرح الظل. الأصعب: ظلال يجب أن تبقى مقروءة ومتطابقة من لقطة إلى أخرى. بنينا سير عمل خاصًا بنا لتحقيق ذلك، ثم سلّمنا المسلسل للبث.",
      talk: "عُرضت التجربة في معرض SATIS 2025.",
      talkLink: "شاهدوا الطاولة المستديرة «وكلاء الذكاء الاصطناعي ومهن السمعي البصري» (بالفرنسية)",
      chain:
        "ستوري بورد ← فرز اللقطات ← الأسلوب حسب الإضاءة والديكور ← التكوين ← التوليد على دفعات ← الإعادات، المراقبة والتسليم",
      before: "قبل · لوحة الستوري بورد",
      compare: "اسحبوا للمقارنة بين اللوحة والصورة النهائية",
      pairs: [
        {
          label: "اللوحة 3C · كينيا",
          after: "بعد · اللقطة المتحرّكة",
          caption: "قبل 3,3 ملايين سنة، على ضفاف بحيرة توركانا: صيّادون ينحتون الحجر. اللوحة 3C ← اللقطة المتحرّكة SQ0020-0030.",
          boardAlt: "لوحة ستوري بورد بالأبيض والأسود: أربعة رجال ينحتون الحجارة في السافانا",
          afterAlt: "لقطة متحرّكة: الظلال نفسها عند الغروب",
        },
        {
          label: "اللوحة 1D · الصالون",
          after: "بعد · اللقطة المتحرّكة",
          caption: "الابن يحضّر عرضه المدرسي، وصوفيا تدخل الغرفة. اللوحة 1D ← اللقطة المتحرّكة SQ0010-0040.",
          boardAlt: "لوحة ستوري بورد: الابن إلى مكتبه، وصوفيا واقفة بجانبه",
          afterAlt: "لقطة متحرّكة: الظلّان في صالون بلون أزرق ليلي",
        },
        {
          label: "اللوحة 3B · الإصبع",
          after: "بعد · التصوّر بالذكاء الاصطناعي",
          caption: "الابن يشير إلى الخارج عشوائيًا، تقريب سريع (crash zoom). اللوحة 3B ← تصوّر بالذكاء الاصطناعي SQ0020-0020.",
          boardAlt: "لوحة ستوري بورد: ظلّ الابن يشير بإصبعه",
          afterAlt: "تصوّر بالذكاء الاصطناعي: الظلّ نفسه، وأضواء المدينة ضبابية",
        },
      ],
      episodesMeta: "Déclics · رؤية واحدة من حلقة إلى أخرى",
      episodes: [
        { alt: "ظلّا زوجين إلى طاولة مقهى، في ضوء كهرماني", label: "E202 · شرفة مقهى" },
        { alt: "ظلّ مصنع في إضاءة خلفية", label: "E204 · مصنع عند الغسق" },
        { alt: "ظلّ رجل بقبّعة مخروطية، وجبال في الضباب", label: "E205 · آسيا، أولى الأواني الفخارية" },
        { alt: "ظلّ الابن في صالون تضيئه شاشة", label: "E205 · الصالون ليلًا" },
      ],
    },
    perroquet: {
      meta: "تصوّر مسبق · فيلم طويل قيد التحضير",
      tag: "ستوري بورد واقعي · أُنجز في Cinem-IA",
      beforeText: "قبل · النص",
      slug: "داخلي. منزل أوجي",
      lines: [
        "أوجي، 10 سنوات، وباكو، الببغاء الأخضر والأزرق — الذاكرة الحيّة للبيت، وصدى صوت أوجي.",
        "ألوان دافئة. أغراض مغربية وكوبية وغجرية.",
      ],
      sequencer: "مقتطف من تسلسل المشاهد · 34 مشهدًا",
      beforeBoard: "قبل · الستوري بورد",
      afterShot: "بعد · اللقطة الواقعية",
      compare: "اسحبوا للمقارنة بين الستوري بورد واللقطة",
      boardAlt: "ستوري بورد بالقلم الرصاص: أوجي جالس قبالة باكو على مجثمه",
      afterAlt: "أوجي جالس قبالة باكو في الصالون، في ضوء آخر النهار",
      takesTitle: "اللقطات · إعادة التوليد تضيف نسخة، ولا شيء يُمحى",
      takes: ["اللقطة 1 · معتمدة", "اللقطة 2", "اللقطة 3", "اللقطة 4", "اللقطة 5 · مستبعدة (التركيز)"],
      ctaSame: "الشيء نفسه لفيلمي",
      ctaSelf: "أنجزه بنفسي",
      tools: "الأدوات: ستوري بورد · شخصيات متّسقة · نسخ",
    },
    ado: {
      meta: "فيلم قصير بالذكاء الاصطناعي · قيد التحضير",
      tag: "أُنجز مع Jenial Studio",
      stats: [
        ["صفحة سيناريو", "19"],
        ["لقطة في التقطيع", "245"],
        ["مدة الفيلم", "18:01"],
        ["نقص أو تكرار", "0"],
      ],
      beforeScript: "قبل · السيناريو",
      slug: "مشهد 1 — خارجي. حديقة — نهار · استرجاع",
      text:
        "في حديقة، يلعب طفلان صغيران. أحدهما، فرانك، يجلس على شاحنة لعبة يدفعها بقدميه. والآخر، أليكس، يريد الشاحنة.",
      breakdown: "التقطيع: اللقطة p001 · لقطة عامة · 24 مم",
      after: "بعد · اللقطة p001",
      alt: "لقطة عامة لحديقة في المارتينيك تحت شجرة بونسيانا مزهرة، وطفلان وشاحنة لعبة",
      takes: ["النسخة 1", "النسخة 2", "النسخة 3", "النسخة 4", "لوحة إضاءة الفيلم"],
    },
  },
};
