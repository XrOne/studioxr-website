/** Textes de /parcours/post-prod, par langue. Le français est la source. */
import type { Locale } from "../../config";
import type { Offer, Step } from "@/components/Offers";

export interface PostProdCopy {
  metaTitle: string;
  metaDescription: string;
  context: string;
  h1: string;
  intro: string;
  ctaPrimary: string;
  ctaManifeste: string;
  offersTitle: string;
  offersIntro: string;
  offers: Offer[];
  stepsTitle: string;
  steps: Step[];
  lakeTitle: string;
  lakeAria: string;
  provTitle: string;
  provText: string;
  stampContext: string;
  stampVersion: string;
  stampItems: [string, string][];
  otherSteps: string;
  prepa: string;
  tournage: string;
}

export const POST_PROD_COPY: Record<Locale, PostProdCopy> = {
  fr: {
    metaTitle: "Post-prod",
    metaDescription:
      "Récupération de plans abîmés, effacements, ajout d’éléments, dialogues sauvés, étalonnage, upscale et HDR, livrés au format de votre conformation.",
    context: "Post-prod",
    h1: "Sauver une prise. Finir le film.",
    intro:
      "Plan sous-exposé, perche dans le champ, réplique couverte par le vent, archive HD à livrer en 4K. On traite le plan ou la piste, on le teste dans votre montage, et on livre au format de votre conformation.",
    ctaPrimary: "Envoyer un plan à tester",
    ctaManifeste: "Lire nos engagements sur les interprètes",
    offersTitle: "Ce qu’on traite",
    offersIntro: "Une fiche par intervention. Chaque plan est testé dans votre montage avant d’être livré.",
    offers: [
      {
        name: "Récupérer un plan abîmé",
        problem: "Plan sous-exposé, bruité, point raté ou trop compressé. C’est la bonne prise, mais elle ne passe pas à l’étalonnage.",
        work: "Débruitage, récupération des noirs, netteté, stabilisation, upscale en 4K. On contrôle le grain et le flicker image par image, sur le plan et ses voisins.",
        deliverable: "Le plan traité en ProRes 4444 ou EXR, dans votre espace couleur, au même timecode. Prêt pour la conformation.",
      },
      {
        name: "Effacer ce qui ne doit pas être là",
        problem: "Perche ou câble dans le champ, reflet de l’équipe, logo non autorisé, élément moderne dans un film d’époque.",
        work: "Effacement et reconstruction du fond, suivi sur toute la durée du plan, remplacement d’enseignes ou de ciels.",
        deliverable: "Le plan nettoyé, et sur demande les mattes pour votre compositeur.",
      },
      {
        name: "Ajouter un élément",
        problem: "Il manque une foule, un véhicule, de la fumée, une explosion, de la neige, un animal.",
        work: "Génération de l’élément d’après vos références, calé sur l’optique, la lumière et le mouvement de caméra du plan.",
        deliverable: "Le plan composité, ou l’élément seul avec sa couche alpha si votre équipe VFX fait l’intégration.",
      },
      {
        name: "Sauver un dialogue",
        problem: "Réplique couverte par le vent, la circulation ou la réverbération du décor.",
        work: "Séparation de la voix et de l’ambiance, débruitage, déréverbération. Si la prise reste inutilisable, on vous le dit et on prépare la post-synchro.",
        deliverable: "WAV 48 kHz 24 bits, voix et ambiance sur des pistes séparées, synchro d’origine.",
      },
      {
        name: "Doubler et sous-titrer",
        problem: "Une version étrangère à livrer, sans le budget d’un doublage complet.",
        work: "Adaptation, enregistrement avec des comédiens, mixage. Une voix synthétique d’interprète seulement avec son accord écrit, pour les langues prévues.",
        deliverable: "Une version mixée par langue, les stems, et les sous-titres en SRT ou STL.",
      },
      {
        name: "Composer la musique",
        problem: "Le montage tourne sur une musique temporaire ou une maquette IA qu’il faut remplacer.",
        work: "On reprend les points de synchro et le rôle dramatique de la maquette autorisée, puis composition et orchestration avec Scoring Orchestra, en orchestre ou en hybride.",
        deliverable: "Les stems par pupitre, le mix stéréo et 5.1, la cue sheet pour la déclaration des droits.",
      },
    ],
    stepsTitle: "Comment ça se passe",
    steps: [
      { title: "Vous envoyez le plan", text: "Le rush, l’EDL ou un export du montage, et vos références d’étalonnage." },
      { title: "On fait un test", text: "Sur un plan, lu dans votre montage, avec les plans voisins." },
      { title: "Vous validez", text: "Image, son, montage : chaque poste valide sa part. Le chiffrage se fait au plan." },
      { title: "On livre", text: "Au format de votre conformation, avec une fiche de provenance par plan." },
    ],
    lakeTitle: "Le lac gelé",
    lakeAria: "Extrait Jenial, le lac gelé",
    provTitle: "Chaque plan est tracé",
    provText:
      "Chaque plan généré a un identifiant stable. Le conteneur associé conserve l’origine des modèles et l’historique des versions, avec les références et validations accessibles à la production.",
    stampContext: "Exemple de fiche",
    stampVersion: "Version livrée v003",
    stampItems: [
      ["Fabrication", "Modèle, origine et version, LoRA éventuel, paramètres utiles, opérations et versions."],
      ["Sources", "Identifiants des rushes et références autorisées, périmètre d’usage et accès aux autorisations."],
      ["Validation et livraison", "Version approuvée, postes ayant donné leur accord, journal des interventions et informations de transparence utiles à la diffusion."],
    ],
    otherSteps: "Autres étapes",
    prepa: "Prépa prod",
    tournage: "Tournage",
  },
  en: {
    metaTitle: "Post-production",
    metaDescription:
      "Damaged shot recovery, clean-up, added elements, rescued dialogue, color grading, upscale and HDR, delivered in your conform format.",
    context: "Post-production",
    h1: "Save a take. Finish the film.",
    intro:
      "Underexposed shot, boom in frame, a line drowned by wind, HD archive to deliver in 4K. We treat the shot or the track, test it in your cut, and deliver in your conform format.",
    ctaPrimary: "Send us a shot to test",
    ctaManifeste: "Read our commitments to performers",
    offersTitle: "What we handle",
    offersIntro: "One sheet per job. Every shot is tested in your cut before delivery.",
    offers: [
      {
        name: "Recover a damaged shot",
        problem: "Underexposed, noisy, soft focus or over-compressed. It's the right take, but it won't survive the grade.",
        work: "Denoise, black recovery, sharpening, stabilization, 4K upscale. We check grain and flicker frame by frame, on the shot and its neighbors.",
        deliverable: "The treated shot in ProRes 4444 or EXR, in your color space, same timecode. Ready for conform.",
      },
      {
        name: "Remove what shouldn't be there",
        problem: "Boom or cable in frame, crew reflection, unlicensed logo, modern element in a period film.",
        work: "Removal and background rebuild, tracked over the full shot, sign or sky replacement.",
        deliverable: "The cleaned shot, plus mattes for your compositor on request.",
      },
      {
        name: "Add an element",
        problem: "Missing a crowd, a vehicle, smoke, an explosion, snow, an animal.",
        work: "The element generated from your references, matched to the lens, lighting and camera move of the shot.",
        deliverable: "The composited shot, or the element alone with alpha if your VFX team handles integration.",
      },
      {
        name: "Rescue a line of dialogue",
        problem: "A line buried under wind, traffic or room reverb.",
        work: "Voice and ambience separation, denoise, de-reverb. If the take stays unusable, we tell you and prepare the ADR.",
        deliverable: "48 kHz 24-bit WAV, voice and ambience on separate tracks, original sync.",
      },
      {
        name: "Dub and subtitle",
        problem: "A foreign-language version to deliver, without the budget for a full dub.",
        work: "Adaptation, recording with actors, mixing. A synthetic version of a performer's voice only with their written consent, for the agreed languages.",
        deliverable: "One mixed version per language, the stems, and subtitles in SRT or STL.",
      },
      {
        name: "Compose the score",
        problem: "The cut runs on temp music or an AI mock-up that needs replacing.",
        work: "We keep the sync points and dramatic role of the approved mock-up, then compose and orchestrate with Scoring Orchestra, full orchestra or hybrid.",
        deliverable: "Stems per section, stereo and 5.1 mix, the cue sheet for rights reporting.",
      },
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "You send the shot", text: "The rushes, the EDL or an export of the cut, and your grading references." },
      { title: "We run a test", text: "On one shot, played in your cut, with the neighboring shots." },
      { title: "You sign off", text: "Picture, sound, editing: each department approves its part. Pricing is per shot." },
      { title: "We deliver", text: "In your conform format, with a provenance sheet per shot." },
    ],
    lakeTitle: "The frozen lake",
    lakeAria: "Jenial excerpt, the frozen lake",
    provTitle: "Every shot is traceable",
    provText:
      "Every generated shot has a stable ID. Its container keeps the model origins and version history, with references and approvals available to the production.",
    stampContext: "Sample sheet",
    stampVersion: "Delivered version v003",
    stampItems: [
      ["Build", "Model, origin and version, LoRA if any, relevant settings, operations and versions."],
      ["Sources", "IDs of the rushes and licensed references, scope of use and access to the clearances."],
      ["Approval and delivery", "Approved version, departments that signed off, intervention log and transparency information needed for broadcast."],
    ],
    otherSteps: "Other stages",
    prepa: "Pre-production",
    tournage: "Shoot",
  },
  es: {
    metaTitle: "Postproducción",
    metaDescription:
      "Recuperación de planos dañados, borrados, elementos añadidos, diálogos salvados, etalonaje, upscale y HDR, entregados en el formato de su conformado.",
    context: "Postproducción",
    h1: "Salvar una toma. Terminar la película.",
    intro:
      "Plano subexpuesto, pértiga en cuadro, una réplica tapada por el viento, archivo HD que entregar en 4K. Tratamos el plano o la pista, lo probamos en su montaje y lo entregamos en el formato de su conformado.",
    ctaPrimary: "Enviar un plano para probar",
    ctaManifeste: "Leer nuestros compromisos con los intérpretes",
    offersTitle: "Lo que tratamos",
    offersIntro: "Una ficha por intervención. Cada plano se prueba en su montaje antes de entregarse.",
    offers: [
      {
        name: "Recuperar un plano dañado",
        problem: "Plano subexpuesto, con ruido, desenfocado o demasiado comprimido. Es la buena toma, pero no aguanta el etalonaje.",
        work: "Reducción de ruido, recuperación de negros, nitidez, estabilización, upscale a 4K. Controlamos el grano y el flicker fotograma a fotograma, en el plano y sus vecinos.",
        deliverable: "El plano tratado en ProRes 4444 o EXR, en su espacio de color, con el mismo timecode. Listo para el conformado.",
      },
      {
        name: "Borrar lo que no debe estar",
        problem: "Pértiga o cable en cuadro, reflejo del equipo, logo no autorizado, elemento moderno en una película de época.",
        work: "Borrado y reconstrucción del fondo, tracking durante todo el plano, sustitución de rótulos o cielos.",
        deliverable: "El plano limpio y, si lo pide, los mattes para su compositor.",
      },
      {
        name: "Añadir un elemento",
        problem: "Falta una multitud, un vehículo, humo, una explosión, nieve, un animal.",
        work: "Generación del elemento a partir de sus referencias, ajustado a la óptica, la luz y el movimiento de cámara del plano.",
        deliverable: "El plano compuesto, o el elemento solo con su canal alfa si su equipo de VFX hace la integración.",
      },
      {
        name: "Salvar un diálogo",
        problem: "Una réplica tapada por el viento, el tráfico o la reverberación del decorado.",
        work: "Separación de voz y ambiente, reducción de ruido, eliminación de reverberación. Si la toma sigue siendo inutilizable, se lo decimos y preparamos el doblaje de sala (ADR).",
        deliverable: "WAV 48 kHz 24 bits, voz y ambiente en pistas separadas, sincronía original.",
      },
      {
        name: "Doblar y subtitular",
        problem: "Una versión en otro idioma que entregar, sin el presupuesto de un doblaje completo.",
        work: "Adaptación, grabación con actores, mezcla. Una voz sintética de un intérprete solo con su consentimiento por escrito, para los idiomas previstos.",
        deliverable: "Una versión mezclada por idioma, los stems y los subtítulos en SRT o STL.",
      },
      {
        name: "Componer la música",
        problem: "El montaje funciona con una música temporal o una maqueta IA que hay que sustituir.",
        work: "Retomamos los puntos de sincronía y el papel dramático de la maqueta autorizada, y luego composición y orquestación con Scoring Orchestra, en orquesta o en híbrido.",
        deliverable: "Los stems por sección, la mezcla estéreo y 5.1, la cue sheet para la declaración de derechos.",
      },
    ],
    stepsTitle: "Cómo funciona",
    steps: [
      { title: "Usted envía el plano", text: "El copión, la EDL o un export del montaje, y sus referencias de etalonaje." },
      { title: "Hacemos una prueba", text: "Sobre un plano, visto en su montaje, con los planos vecinos." },
      { title: "Usted valida", text: "Imagen, sonido, montaje: cada departamento valida su parte. El presupuesto se hace por plano." },
      { title: "Entregamos", text: "En el formato de su conformado, con una ficha de procedencia por plano." },
    ],
    lakeTitle: "El lago helado",
    lakeAria: "Extracto de Jenial, el lago helado",
    provTitle: "Cada plano queda trazado",
    provText:
      "Cada plano generado tiene un identificador estable. Su contenedor conserva el origen de los modelos y el historial de versiones, con las referencias y validaciones accesibles para la producción.",
    stampContext: "Ejemplo de ficha",
    stampVersion: "Versión entregada v003",
    stampItems: [
      ["Fabricación", "Modelo, origen y versión, LoRA si lo hay, parámetros útiles, operaciones y versiones."],
      ["Fuentes", "Identificadores de los copiones y referencias autorizadas, ámbito de uso y acceso a las autorizaciones."],
      ["Validación y entrega", "Versión aprobada, departamentos que dieron su visto bueno, registro de intervenciones e información de transparencia útil para la difusión."],
    ],
    otherSteps: "Otras etapas",
    prepa: "Preproducción",
    tournage: "Rodaje",
  },
  ar: {
    metaTitle: "ما بعد الإنتاج",
    metaDescription:
      "استعادة اللقطات التالفة، الإزالة، إضافة عناصر، إنقاذ الحوار، تصحيح الألوان، رفع الدقة وHDR، تُسلَّم بصيغة المطابقة لديكم.",
    context: "ما بعد الإنتاج",
    h1: "إنقاذ لقطة. إنهاء الفيلم.",
    intro:
      "لقطة ناقصة التعريض، ذراع ميكروفون داخل الكادر، جملة حوار غطّتها الريح، أرشيف HD يجب تسليمه بدقة 4K. نعالج اللقطة أو المسار الصوتي، نختبره داخل مونتاجكم، ونسلّمه بصيغة المطابقة لديكم.",
    ctaPrimary: "أرسلوا لقطة للاختبار",
    ctaManifeste: "اقرأوا التزاماتنا تجاه الممثلين",
    offersTitle: "ما نعالجه",
    offersIntro: "بطاقة لكل تدخّل. كل لقطة تُختبر داخل مونتاجكم قبل تسليمها.",
    offers: [
      {
        name: "استعادة لقطة تالفة",
        problem: "لقطة ناقصة التعريض، فيها تشويش، أو تركيز خاطئ، أو ضغط مفرط. إنها اللقطة الصحيحة، لكنها لا تصمد عند تصحيح الألوان.",
        work: "إزالة التشويش، استعادة المناطق الداكنة، تحسين الحدّة، التثبيت، رفع الدقة إلى 4K. نراقب الحبيبات والوميض إطارًا بإطار، في اللقطة واللقطات المجاورة.",
        deliverable: "اللقطة المعالَجة بصيغة ProRes 4444 أو EXR، في فضاء الألوان لديكم، وبالتوقيت الزمني نفسه. جاهزة للمطابقة.",
      },
      {
        name: "إزالة ما لا ينبغي أن يظهر",
        problem: "ذراع ميكروفون أو كابل داخل الكادر، انعكاس لفريق التصوير، شعار غير مرخّص، عنصر حديث في فيلم تاريخي.",
        work: "إزالة العنصر وإعادة بناء الخلفية، مع التتبّع طوال مدة اللقطة، واستبدال اللافتات أو السماء.",
        deliverable: "اللقطة نظيفة، ومعها عند الطلب الأقنعة (mattes) لمختص التركيب لديكم.",
      },
      {
        name: "إضافة عنصر",
        problem: "ينقص حشد، أو مركبة، أو دخان، أو انفجار، أو ثلج، أو حيوان.",
        work: "توليد العنصر انطلاقًا من مراجعكم، مضبوطًا على العدسة والإضاءة وحركة الكاميرا في اللقطة.",
        deliverable: "اللقطة بعد التركيب، أو العنصر وحده مع قناة الشفافية (ألفا) إذا كان فريق المؤثرات البصرية لديكم يتولّى الدمج.",
      },
      {
        name: "إنقاذ حوار",
        problem: "جملة حوار غطّتها الريح أو حركة المرور أو صدى المكان.",
        work: "فصل الصوت عن الأجواء، إزالة التشويش، إزالة الصدى. إذا بقيت اللقطة غير قابلة للاستخدام، نخبركم ونحضّر الدبلجة اللاحقة (ADR).",
        deliverable: "ملف WAV بتردد 48 كيلوهرتز و24 بت، الصوت والأجواء على مسارين منفصلين، بالتزامن الأصلي.",
      },
      {
        name: "الدبلجة والترجمة",
        problem: "نسخة بلغة أجنبية يجب تسليمها، دون ميزانية دبلجة كاملة.",
        work: "اقتباس، تسجيل مع ممثلين، ميكساج. لا نستخدم صوتًا اصطناعيًا لممثل إلا بموافقته الخطية، وللغات المتّفق عليها.",
        deliverable: "نسخة ممزوجة لكل لغة، والمسارات المنفصلة (stems)، والترجمة بصيغة SRT أو STL.",
      },
      {
        name: "تأليف الموسيقى",
        problem: "المونتاج يعمل على موسيقى مؤقتة أو نموذج مبدئي بالذكاء الاصطناعي يجب استبداله.",
        work: "نحتفظ بنقاط التزامن وبالدور الدرامي للنموذج المعتمد، ثم التأليف والتوزيع الأوركسترالي مع Scoring Orchestra، بأوركسترا كاملة أو بصيغة هجينة.",
        deliverable: "المسارات المنفصلة لكل مجموعة آلات، ميكساج ستيريو و5.1، وجدول المقاطع الموسيقية للتصريح بالحقوق.",
      },
    ],
    stepsTitle: "كيف يجري العمل",
    steps: [
      { title: "ترسلون اللقطة", text: "المادة المصوّرة، أو ملف EDL، أو تصدير من المونتاج، ومراجع تصحيح الألوان لديكم." },
      { title: "نُجري اختبارًا", text: "على لقطة واحدة، تُعرض داخل مونتاجكم مع اللقطات المجاورة." },
      { title: "تعتمدون النتيجة", text: "الصورة، الصوت، المونتاج: كل قسم يعتمد ما يخصّه. التسعير يكون لكل لقطة." },
      { title: "نسلّم", text: "بصيغة المطابقة لديكم، مع بطاقة مصدر لكل لقطة." },
    ],
    lakeTitle: "البحيرة المتجمّدة",
    lakeAria: "مقتطف من Jenial، البحيرة المتجمّدة",
    provTitle: "كل لقطة موثّقة",
    provText:
      "لكل لقطة مولَّدة معرّف ثابت. يحتفظ الملف المرافق لها بمصدر النماذج وبسجلّ النسخ، مع المراجع والاعتمادات المتاحة لفريق الإنتاج.",
    stampContext: "مثال على بطاقة",
    stampVersion: "النسخة المسلَّمة v003",
    stampItems: [
      ["التصنيع", "النموذج ومصدره ونسخته، وLoRA إن وُجد، والإعدادات المفيدة، والعمليات والنسخ."],
      ["المصادر", "معرّفات المواد المصوّرة والمراجع المرخّصة، ونطاق الاستخدام، والوصول إلى التصاريح."],
      ["الاعتماد والتسليم", "النسخة المعتمدة، والأقسام التي وافقت عليها، وسجلّ التدخّلات، ومعلومات الشفافية اللازمة للبث."],
    ],
    otherSteps: "مراحل أخرى",
    prepa: "ما قبل الإنتاج",
    tournage: "التصوير",
  },
};
