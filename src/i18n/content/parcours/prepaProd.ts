/** Textes de /parcours/prepa-prod, par langue. Le français est la source. */
import type { Locale } from "../../config";
import type { Offer } from "@/components/Offers";

export interface PrepaProdCopy {
  metaTitle: string;
  metaDescription: string;
  context: string;
  h1: string;
  intro: string;
  ctaPrimary: string;
  ctaRealisations: string;
  offersTitle: string;
  offersIntro: string;
  offers: Offer[];
  confTitle: string;
  confText: string;
  confLink: string;
  /** Paramètre de langue de la page EUR-Lex. */
  eurLexLocale: string;
  confCta: string;
  otherSteps: string;
  tournage: string;
  postProd: string;
}

export const PREPA_PROD_COPY: Record<Locale, PrepaProdCopy> = {
  fr: {
    metaTitle: "Prépa prod",
    metaDescription:
      "Découpage technique, dépouillement, storyboard, animatique, tests sur vos repérages et dossier de présentation, à partir de votre scénario.",
    context: "Prépa prod",
    h1: "Voir votre film avant de le tourner.",
    intro:
      "À partir du scénario et de vos photos de repérage : découpage, dépouillement, storyboard, animatique, tests de décors et dossier de présentation.",
    ctaPrimary: "Parler de mon projet",
    ctaRealisations: "Voir les réalisations",
    offersTitle: "Ce qu’on prépare avec vous",
    offersIntro: "Une fiche par livrable. Vous ne prenez que ce dont la production a besoin.",
    offers: [
      {
        name: "Découper et storyboarder",
        problem: "Le scénario est prêt, mais personne ne voit encore les plans. Le tournage ne peut pas se préparer.",
        work: "Découpage technique séquence par séquence : valeur de plan, axe, mouvement, optique. Puis une image par plan. Sur Ado, 19 pages de scénario ont donné 245 plans.",
        deliverable: "Le découpage en tableur et le storyboard en PDF, numérotés comme votre scénario.",
      },
      {
        name: "Monter une animatique",
        problem: "Vérifier le rythme et la durée d’une séquence avant de la tourner.",
        work: "Les plans du storyboard montés à leur durée réelle, avec voix témoin et son temporaire. Mouvements de caméra simulés si besoin.",
        deliverable: "L’animatique en MP4, et l’EDL pour la reprendre dans votre montage.",
      },
      {
        name: "Tester vos repérages",
        problem: "Un décor trouvé, mais impossible de savoir s’il marche à l’heure, dans la lumière et la saison du scénario.",
        work: "Tests de cadre, de lumière, d’heure et de saison sur vos photos de repérage. Premières pistes de décor à construire ou de VFX.",
        deliverable: "Des planches par décor, avec les options à valider par la réalisation et l’image.",
      },
      {
        name: "Convaincre les financeurs",
        problem: "Un dossier CNC, un diffuseur ou un coproducteur à convaincre, avant d’avoir tourné une image.",
        work: "Images clés, bible visuelle des personnages et des décors, teaser ou séquence test.",
        deliverable: "Les images en haute définition, la bible en PDF, le teaser en ProRes et MP4.",
      },
      {
        name: "Dépouiller et chiffrer",
        problem: "Estimer les journées et le coût des SFX dès la première version du scénario.",
        work: "Dépouillement par séquence : rôles, décors, accessoires, figuration, SFX. Hypothèses de journées et chiffrage des variantes, validés par la production.",
        deliverable: "Le dépouillement en tableur et les éléments pour le devis prévisionnel du dossier CNC.",
      },
      {
        name: "Analyser le scénario",
        problem: "Des incohérences de continuité ou de personnages repérées trop tard, en tournage.",
        work: "Lecture de structure et de continuité, fiches de personnages, pistes de casting à valider avec la direction de casting.",
        deliverable: "Une note d’analyse et une bible des personnages. Le scénario peut être traité en local, sans sortir de nos machines.",
      },
    ],
    confTitle: "Vos documents restent confidentiels",
    confText:
      "Selon les exigences de confidentialité, un LLM peut traiter localement le scénario et les documents de production. Les obligations de transparence applicables au contenu livré sont examinées séparément avec la production.",
    confLink: "Règlement européen sur l’IA, article 50",
    eurLexLocale: "fr",
    confCta: "Lire les engagements du studio",
    otherSteps: "Autres étapes",
    tournage: "Tournage",
    postProd: "Post-prod",
  },
  en: {
    metaTitle: "Pre-production",
    metaDescription:
      "Shot list, script breakdown, storyboard, animatic, tests on your location scouts and pitch deck, from your script.",
    context: "Pre-production",
    h1: "See your film before you shoot it.",
    intro:
      "From the script and your location photos: shot list, script breakdown, storyboard, animatic, set tests and pitch deck.",
    ctaPrimary: "Discuss my project",
    ctaRealisations: "See our work",
    offersTitle: "What we prepare with you",
    offersIntro: "One sheet per deliverable. You only take what the production needs.",
    offers: [
      {
        name: "Shot list and storyboard",
        problem: "The script is ready, but nobody can see the shots yet. The shoot can't be prepared.",
        work: "Technical shot list scene by scene: shot size, axis, movement, lens. Then one frame per shot. On Ado, 19 script pages became 245 shots.",
        deliverable: "The shot list as a spreadsheet and the storyboard as a PDF, numbered like your script.",
      },
      {
        name: "Cut an animatic",
        problem: "Check the pace and length of a sequence before shooting it.",
        work: "Storyboard frames cut at their real duration, with guide voice and temp sound. Simulated camera moves if needed.",
        deliverable: "The animatic as MP4, plus the EDL to bring it into your cut.",
      },
      {
        name: "Test your locations",
        problem: "You've found a location, but can't tell if it works at the time of day, light and season of the script.",
        work: "Framing, lighting, time-of-day and season tests on your scouting photos. First ideas for set builds or VFX.",
        deliverable: "Boards per location, with options for the director and DP to sign off.",
      },
      {
        name: "Win over financiers",
        problem: "A film fund, broadcaster or co-producer to convince before a single frame is shot.",
        work: "Key art, visual bible for characters and sets, teaser or test sequence.",
        deliverable: "High-resolution images, the bible as a PDF, the teaser in ProRes and MP4.",
      },
      {
        name: "Break down and budget",
        problem: "Estimate shooting days and SFX costs from the first draft of the script.",
        work: "Scene-by-scene breakdown: cast, sets, props, extras, SFX. Shooting-day assumptions and costed options, approved by the production.",
        deliverable: "The breakdown as a spreadsheet and the inputs for the provisional budget of your funding application.",
      },
      {
        name: "Analyze the script",
        problem: "Continuity or character inconsistencies spotted too late, on set.",
        work: "Structure and continuity read, character sheets, casting leads to review with the casting director.",
        deliverable: "An analysis memo and a character bible. The script can be processed locally, without leaving our machines.",
      },
    ],
    confTitle: "Your documents stay confidential",
    confText:
      "Depending on confidentiality requirements, an LLM can process the script and production documents locally. Transparency obligations for the delivered content are reviewed separately with the production.",
    confLink: "EU AI Act, Article 50",
    eurLexLocale: "en",
    confCta: "Read the studio's commitments",
    otherSteps: "Other stages",
    tournage: "Shoot",
    postProd: "Post-production",
  },
  es: {
    metaTitle: "Preproducción",
    metaDescription:
      "Planificación técnica, desglose, storyboard, animática, pruebas sobre sus localizaciones y dossier de presentación, a partir de su guion.",
    context: "Preproducción",
    h1: "Ver su película antes de rodarla.",
    intro:
      "A partir del guion y de sus fotos de localización: planificación técnica, desglose, storyboard, animática, pruebas de decorados y dossier de presentación.",
    ctaPrimary: "Hablar de mi proyecto",
    ctaRealisations: "Ver los trabajos",
    offersTitle: "Lo que preparamos con usted",
    offersIntro: "Una ficha por entregable. Solo toma lo que la producción necesita.",
    offers: [
      {
        name: "Planificar y storyboardear",
        problem: "El guion está listo, pero nadie ve todavía los planos. El rodaje no se puede preparar.",
        work: "Planificación técnica secuencia por secuencia: tamaño de plano, eje, movimiento, óptica. Luego una imagen por plano. En Ado, 19 páginas de guion dieron 245 planos.",
        deliverable: "La planificación en hoja de cálculo y el storyboard en PDF, numerados como su guion.",
      },
      {
        name: "Montar una animática",
        problem: "Comprobar el ritmo y la duración de una secuencia antes de rodarla.",
        work: "Los planos del storyboard montados a su duración real, con voz guía y sonido provisional. Movimientos de cámara simulados si hace falta.",
        deliverable: "La animática en MP4 y la EDL para retomarla en su montaje.",
      },
      {
        name: "Probar sus localizaciones",
        problem: "Una localización encontrada, pero imposible saber si funciona a la hora, con la luz y en la estación del guion.",
        work: "Pruebas de encuadre, luz, hora y estación sobre sus fotos de localización. Primeras pistas de decorado que construir o de VFX.",
        deliverable: "Láminas por decorado, con las opciones que deben validar la dirección y la fotografía.",
      },
      {
        name: "Convencer a los financiadores",
        problem: "Un fondo, una cadena o un coproductor que convencer antes de haber rodado una imagen.",
        work: "Imágenes clave, biblia visual de personajes y decorados, teaser o secuencia de prueba.",
        deliverable: "Las imágenes en alta definición, la biblia en PDF, el teaser en ProRes y MP4.",
      },
      {
        name: "Desglosar y presupuestar",
        problem: "Estimar las jornadas y el coste de los SFX desde la primera versión del guion.",
        work: "Desglose por secuencia: personajes, decorados, atrezo, figuración, SFX. Hipótesis de jornadas y presupuesto de variantes, validados por la producción.",
        deliverable: "El desglose en hoja de cálculo y los elementos para el presupuesto previsional de su solicitud de ayudas.",
      },
      {
        name: "Analizar el guion",
        problem: "Incoherencias de continuidad o de personajes detectadas demasiado tarde, en rodaje.",
        work: "Lectura de estructura y continuidad, fichas de personajes, pistas de casting que validar con la dirección de casting.",
        deliverable: "Una nota de análisis y una biblia de personajes. El guion puede tratarse en local, sin salir de nuestras máquinas.",
      },
    ],
    confTitle: "Sus documentos siguen siendo confidenciales",
    confText:
      "Según las exigencias de confidencialidad, un LLM puede tratar en local el guion y los documentos de producción. Las obligaciones de transparencia aplicables al contenido entregado se examinan por separado con la producción.",
    confLink: "Reglamento europeo de IA, artículo 50",
    eurLexLocale: "es",
    confCta: "Leer los compromisos del estudio",
    otherSteps: "Otras etapas",
    tournage: "Rodaje",
    postProd: "Postproducción",
  },
  ar: {
    metaTitle: "ما قبل الإنتاج",
    metaDescription:
      "التقطيع الفني، تفريغ السيناريو، الستوري بورد، الأنيماتيك، اختبارات على مواقع التصوير، وملف العرض، انطلاقًا من السيناريو.",
    context: "ما قبل الإنتاج",
    h1: "شاهدوا فيلمكم قبل تصويره.",
    intro:
      "انطلاقًا من السيناريو وصور مواقع التصوير لديكم: التقطيع الفني، تفريغ السيناريو، الستوري بورد، الأنيماتيك، اختبارات الديكور، وملف العرض.",
    ctaPrimary: "الحديث عن مشروعي",
    ctaRealisations: "شاهدوا أعمالنا",
    offersTitle: "ما نحضّره معكم",
    offersIntro: "بطاقة لكل مُخرَج. تأخذون فقط ما يحتاجه الإنتاج.",
    offers: [
      {
        name: "التقطيع والستوري بورد",
        problem: "السيناريو جاهز، لكن لا أحد يرى اللقطات بعد. لا يمكن التحضير للتصوير.",
        work: "تقطيع فني مشهدًا بمشهد: حجم اللقطة، المحور، الحركة، العدسة. ثم صورة لكل لقطة. في فيلم Ado، تحوّلت 19 صفحة من السيناريو إلى 245 لقطة.",
        deliverable: "التقطيع في جدول بيانات والستوري بورد بصيغة PDF، بترقيم السيناريو نفسه.",
      },
      {
        name: "مونتاج أنيماتيك",
        problem: "التحقق من إيقاع المشهد ومدته قبل تصويره.",
        work: "لقطات الستوري بورد مُركّبة بمدتها الحقيقية، مع صوت إرشادي وصوت مؤقت. ومحاكاة حركات الكاميرا عند الحاجة.",
        deliverable: "الأنيماتيك بصيغة MP4، وملف EDL لاستخدامه في مونتاجكم.",
      },
      {
        name: "اختبار مواقع التصوير",
        problem: "وجدتم موقعًا، لكن لا يمكن معرفة إن كان يناسب الساعة والإضاءة وفصل السنة في السيناريو.",
        work: "اختبارات للكادر والإضاءة والساعة وفصل السنة على صور المعاينة لديكم. أولى الأفكار لديكورات تُبنى أو لمؤثرات بصرية.",
        deliverable: "لوحات لكل موقع، مع الخيارات التي يعتمدها المخرج ومدير التصوير.",
      },
      {
        name: "إقناع الممولين",
        problem: "صندوق دعم أو قناة أو منتج مشارك يجب إقناعه قبل تصوير أي لقطة.",
        work: "صور رئيسية، دليل بصري للشخصيات والديكورات، تيزر أو مشهد تجريبي.",
        deliverable: "الصور بدقة عالية، والدليل بصيغة PDF، والتيزر بصيغتي ProRes وMP4.",
      },
      {
        name: "التفريغ والتسعير",
        problem: "تقدير أيام التصوير وكلفة المؤثرات الخاصة منذ النسخة الأولى من السيناريو.",
        work: "تفريغ لكل مشهد: الأدوار، الديكورات، الإكسسوارات، الكومبارس، المؤثرات الخاصة. فرضيات لأيام التصوير وتسعير للبدائل، يعتمدها فريق الإنتاج.",
        deliverable: "التفريغ في جدول بيانات، والعناصر اللازمة للميزانية التقديرية في ملف طلب الدعم.",
      },
      {
        name: "تحليل السيناريو",
        problem: "تناقضات في الاستمرارية أو في الشخصيات تُكتشف متأخرة، أثناء التصوير.",
        work: "قراءة للبنية والاستمرارية، بطاقات للشخصيات، اقتراحات لاختيار الممثلين تُراجع مع مسؤول الكاستينغ.",
        deliverable: "مذكرة تحليل ودليل للشخصيات. يمكن معالجة السيناريو محليًا، دون أن يغادر أجهزتنا.",
      },
    ],
    confTitle: "وثائقكم تبقى سرّية",
    confText:
      "بحسب متطلبات السرّية، يمكن لنموذج لغوي (LLM) أن يعالج السيناريو ووثائق الإنتاج محليًا. وتُدرس التزامات الشفافية المطبّقة على المحتوى المسلَّم بشكل منفصل مع فريق الإنتاج.",
    confLink: "اللائحة الأوروبية للذكاء الاصطناعي، المادة 50",
    eurLexLocale: "en",
    confCta: "اقرأوا التزامات الاستوديو",
    otherSteps: "مراحل أخرى",
    tournage: "التصوير",
    postProd: "ما بعد الإنتاج",
  },
};
