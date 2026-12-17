/** Textes de /parcours/tournage, par langue. Le français est la source. */
import type { Locale } from "../../config";
import type { Offer } from "@/components/Offers";

interface Case {
  title: string;
  from: string;
  deliver: string;
}

export interface TournageCopy {
  metaTitle: string;
  metaDescription: string;
  context: string;
  h1: string;
  intro: string;
  ctaPrimary: string;
  ctaMethod: string;
  offersTitle: string;
  offersIntro: string;
  offers: Offer[];
  examplesTitle: string;
  caseContext: string;
  caseFrom: string;
  caseDeliver: string;
  cases: Case[];
  weatherTitle: string;
  weatherText: string;
  methodTitle: string;
  methodText: string;
  stages: [string, string][];
  linkMethod: string;
  linkProvenance: string;
  linkManifeste: string;
  methodContext: string;
  methodH2: string;
  methodIntro: string;
  panels: [string, string][];
  otherSteps: string;
  prepa: string;
  postProd: string;
}

export const TOURNAGE_COPY: Record<Locale, TournageCopy> = {
  fr: {
    metaTitle: "Tournage",
    metaDescription:
      "Previz des plans SFX, plans manquants fabriqués d’après vos rushes, raccords météo et extensions de décor, testés dans votre montage.",
    context: "Tournage",
    h1: "Du plan manquant à l’ensemble de la production exécutive de votre projet.",
    intro:
      "Du plan qui manque jusqu’à la production exécutive de séquences entières, ou de tout le projet. Previz des plans SFX avant le plateau. Plans manquants, raccords météo et extensions de décor après. Chaque plan est fabriqué d’après vos rushes et testé dans votre montage.",
    ctaPrimary: "Faire évaluer un plan",
    ctaMethod: "Voir la méthode de raccord",
    offersTitle: "Ce qu’on fait pour le tournage",
    offersIntro: "Avant le plateau pour préparer les plans difficiles. Après, pour combler ce qui manque au montage.",
    offers: [
      {
        name: "Préparer un plan SFX",
        problem: "Foule, incendie, cascade, accident ou tempête : un plan cher, qu’on ne peut tourner qu’une fois.",
        work: "Previz animée avec la focale, la hauteur et le mouvement de caméra prévus. Test d’échelle et d’axes, liste des plaques et références à tourner.",
        deliverable: "La previz en MP4 annotée (focale, axe, durée) et la liste des plaques pour le plateau et la supervision VFX.",
      },
      {
        name: "Tester décors, costumes et maquillage",
        problem: "Choisir entre plusieurs options sans construire, confectionner ou maquiller pour rien.",
        work: "Tests sur vos photos de repérage et d’essayage, avec la lumière prévue par l’image.",
        deliverable: "Des planches comparatives, une par option, pour valider avec la réalisation et les chefs de poste.",
      },
      {
        name: "Fabriquer un plan manquant",
        problem: "Au montage, il manque un insert, un plan de coupe ou un plan d’établissement, et le décor n’est plus disponible.",
        work: "Fabrication à partir de vos rushes : mêmes accessoires, même lumière, même optique. On le teste monté entre ses plans voisins.",
        deliverable: "Le plan en ProRes au format du projet. Si la scène exige un nouveau jeu ou un autre cadre, on vous conseille de retourner.",
      },
      {
        name: "Raccorder météo et lumière",
        problem: "Soleil sur un plan, pluie sur le suivant. Ou une heure de la journée qui ne raccorde pas.",
        work: "Changement de ciel, de pluie, de neige, de saison ou d’heure, calé sur l’étalonnage de la séquence.",
        deliverable: "Les plans raccordés, testés dans la séquence montée.",
      },
      {
        name: "Étendre ou dater un décor",
        problem: "Un décor trop petit, une rue moderne dans un film d’époque.",
        work: "Extension de décor, retrait des éléments modernes, reconstitution d’après vos documents d’archives.",
        deliverable: "Les plans traités, avec les mattes sur demande.",
      },
      {
        name: "Apprendre le style du film",
        problem: "Les images générées doivent avoir le grain, les optiques et la couleur de vos rushes.",
        work: "Avec votre accord écrit, entraînement d’un LoRA sur une sélection de vos images, choisie avec l’image et l’étalonnage. Comparaison avec des plans de contrôle.",
        deliverable: "Un modèle dédié au projet, utilisé seulement pour votre film, selon les conditions du contrat.",
      },
    ],
    examplesTitle: "Exemples",
    caseContext: "Cas d’usage illustratif",
    caseFrom: "On part de",
    caseDeliver: "On livre",
    cases: [
      {
        title: "Préparer le raccord d’un incendie de fiction",
        from: "D’un plan de nuit et des intentions de la direction photo et de la supervision VFX.",
        deliver: "Un essai de compositing examiné dans le montage pour vérifier la densité de la fumée, la cohérence des reflets et l’effet de la lumière sur le décor.",
      },
      {
        title: "Fabriquer l’insert manquant d’une montre",
        from: "Une montre déjà visible dans les rushes. Son cadran, ses reflets et l’éclairage du plan large servent de référence.",
        deliver: "Un essai d’insert, monté entre les plans voisins. L’image et le montage jugent l’identité de l’accessoire, la profondeur de champ et le mouvement avant de retenir l’insert ou de le retourner.",
      },
    ],
    weatherTitle: "Même plan, autre météo",
    weatherText:
      "Le plan a été tourné par temps gris. On le refait sous la neige ou sous une pluie forte, sans changer le cadre ni le jeu de l’acteur.",
    methodTitle: "Les chefs de poste valident le raccord.",
    methodText:
      "On teste nos interventions sur des plans de référence du film. La réalisation, l’image, les VFX, le montage et le son valident chacun ce qui relève de leur métier.",
    stages: [
      ["Caler le rendu", "Optiques, profondeur de champ, lumière, LUT, étalonnage, grain et émulation pellicule."],
      ["Protéger l’interprétation", "Les retouches suivent la prise validée. Tout usage synthétique de la voix ou du visage requiert un accord écrit pour l’usage prévu."],
      ["Documenter la fabrication", "Un identifiant par plan généré et un dossier de provenance associé à chaque version livrée."],
    ],
    linkMethod: "Voir la méthode",
    linkProvenance: "Un dossier de provenance par plan",
    linkManifeste: "Lire les engagements du studio",
    methodContext: "Méthode et provenance",
    methodH2: "Vos rushes restent la référence.",
    methodIntro:
      "L’équipe définit ce qui doit rester fidèle à la prise de vue et ce qui peut être traité. Le test se juge dans la séquence, avec les chefs de poste.",
    panels: [
      ["Partir de vos images", "Plans adjacents, rushes autorisés, chartes, optiques, focale, lumière, LUT de visualisation, espace couleur, étalonnage de référence et émulation pellicule. La direction photo et l’étalonnage fixent les critères d’acceptation."],
      ["Valider avec vos chefs de poste", "Confrontation au rush, puis lecture en contexte de montage. On vérifie au fil des images le grain, la perspective, le mouvement, les reflets et la stabilité. Chaque poste valide sa part. La réalisation garde la décision artistique finale."],
    ],
    otherSteps: "Autres étapes",
    prepa: "Prépa prod",
    postProd: "Post-prod",
  },
  en: {
    metaTitle: "Shoot",
    metaDescription:
      "Previz for SFX shots, missing shots built from your rushes, weather continuity and set extensions, tested in your cut.",
    context: "Shoot",
    h1: "From the missing shot to the full executive production of your project.",
    intro:
      "From the one missing shot to the executive production of whole sequences, or of the entire project. Previz for SFX shots before you're on set. Missing shots, weather continuity and set extensions after. Every shot is built from your rushes and tested in your cut.",
    ctaPrimary: "Get a shot assessed",
    ctaMethod: "See our continuity method",
    offersTitle: "What we do for the shoot",
    offersIntro: "Before the set, to prepare the hard shots. After, to fill what's missing in the cut.",
    offers: [
      {
        name: "Prepare an SFX shot",
        problem: "Crowd, fire, stunt, crash or storm: an expensive shot you can only film once.",
        work: "Animated previz with the planned focal length, camera height and move. Scale and axis tests, list of plates and references to shoot.",
        deliverable: "The annotated previz as MP4 (lens, axis, duration) and the plate list for the set and VFX supervision.",
      },
      {
        name: "Test sets, costumes and makeup",
        problem: "Choose between several options without building, sewing or applying makeup for nothing.",
        work: "Tests on your scouting and fitting photos, with the lighting planned by the DP.",
        deliverable: "Comparison boards, one per option, to sign off with the director and heads of department.",
      },
      {
        name: "Build a missing shot",
        problem: "In the edit, an insert, cutaway or establishing shot is missing, and the set is gone.",
        work: "Built from your rushes: same props, same light, same lens. We test it cut between its neighboring shots.",
        deliverable: "The shot in ProRes in the project format. If the scene needs a new performance or a different frame, we'll advise a reshoot.",
      },
      {
        name: "Match weather and light",
        problem: "Sun on one shot, rain on the next. Or a time of day that doesn't match.",
        work: "Sky, rain, snow, season or time-of-day changes, matched to the grade of the sequence.",
        deliverable: "The matched shots, tested in the cut sequence.",
      },
      {
        name: "Extend or period-dress a set",
        problem: "A set that's too small, a modern street in a period film.",
        work: "Set extension, removal of modern elements, reconstruction from your archive material.",
        deliverable: "The treated shots, with mattes on request.",
      },
      {
        name: "Learn the film's look",
        problem: "Generated images must have the grain, lenses and color of your rushes.",
        work: "With your written consent, a LoRA trained on a selection of your images, chosen with the DP and colorist. Compared against control shots.",
        deliverable: "A model dedicated to the project, used only for your film, under the terms of the contract.",
      },
    ],
    examplesTitle: "Examples",
    caseContext: "Illustrative use case",
    caseFrom: "We start from",
    caseDeliver: "We deliver",
    cases: [
      {
        title: "Prepare continuity for a fictional fire",
        from: "A night shot and the intentions of the DP and VFX supervisor.",
        deliver: "A compositing test reviewed in the cut to check smoke density, consistent reflections and how the light plays on the set.",
      },
      {
        title: "Build the missing insert of a watch",
        from: "A watch already visible in the rushes. Its dial, reflections and the lighting of the wide shot serve as reference.",
        deliver: "A test insert, cut between the neighboring shots. Camera and editing judge the prop's identity, depth of field and movement before keeping the insert or reshooting it.",
      },
    ],
    weatherTitle: "Same shot, different weather",
    weatherText:
      "The shot was filmed on a grey day. We redo it in snow or heavy rain, without changing the frame or the actor's performance.",
    methodTitle: "Heads of department sign off on continuity.",
    methodText:
      "We test our work on reference shots from the film. Direction, camera, VFX, editing and sound each approve what falls within their craft.",
    stages: [
      ["Lock the look", "Lenses, depth of field, lighting, LUT, grade, grain and film emulation."],
      ["Protect the performance", "Retouching follows the approved take. Any synthetic use of a voice or face requires written consent for the intended use."],
      ["Document the build", "An ID for every generated shot and a provenance file attached to each delivered version."],
    ],
    linkMethod: "See the method",
    linkProvenance: "A provenance file per shot",
    linkManifeste: "Read the studio's commitments",
    methodContext: "Method and provenance",
    methodH2: "Your rushes remain the reference.",
    methodIntro:
      "The team defines what must stay true to the original footage and what can be treated. The test is judged in the sequence, with the heads of department.",
    panels: [
      ["Start from your images", "Adjacent shots, cleared rushes, charts, lenses, focal length, lighting, viewing LUT, color space, reference grade and film emulation. The DP and colorist set the acceptance criteria."],
      ["Sign off with your heads of department", "Checked against the rushes, then viewed in the cut. Frame by frame we check grain, perspective, motion, reflections and stability. Each department signs off its part. The director keeps the final creative call."],
    ],
    otherSteps: "Other stages",
    prepa: "Pre-production",
    postProd: "Post-production",
  },
  es: {
    metaTitle: "Rodaje",
    metaDescription:
      "Previz de planos SFX, planos que faltan fabricados a partir de sus copiones, raccords de clima y extensiones de decorado, probados en su montaje.",
    context: "Rodaje",
    h1: "Del plano que falta a toda la producción ejecutiva de su proyecto.",
    intro:
      "Desde el plano que falta hasta la producción ejecutiva de secuencias enteras, o de todo el proyecto. Previz de los planos SFX antes del rodaje. Planos que faltan, raccords de clima y extensiones de decorado después. Cada plano se fabrica a partir de sus copiones y se prueba en su montaje.",
    ctaPrimary: "Evaluar un plano",
    ctaMethod: "Ver el método de raccord",
    offersTitle: "Lo que hacemos para el rodaje",
    offersIntro: "Antes del rodaje, para preparar los planos difíciles. Después, para cubrir lo que falta en el montaje.",
    offers: [
      {
        name: "Preparar un plano SFX",
        problem: "Multitud, incendio, especialistas, accidente o tormenta: un plano caro que solo se puede rodar una vez.",
        work: "Previz animada con la focal, la altura y el movimiento de cámara previstos. Prueba de escala y de ejes, lista de placas y referencias que rodar.",
        deliverable: "La previz en MP4 anotada (focal, eje, duración) y la lista de placas para el rodaje y la supervisión de VFX.",
      },
      {
        name: "Probar decorados, vestuario y maquillaje",
        problem: "Elegir entre varias opciones sin construir, confeccionar o maquillar para nada.",
        work: "Pruebas sobre sus fotos de localización y de pruebas de vestuario, con la luz prevista por fotografía.",
        deliverable: "Láminas comparativas, una por opción, para validar con la dirección y los jefes de equipo.",
      },
      {
        name: "Fabricar un plano que falta",
        problem: "En el montaje falta un inserto, un plano de recurso o un plano de situación, y el decorado ya no está disponible.",
        work: "Fabricación a partir de sus copiones: mismo atrezo, misma luz, misma óptica. Lo probamos montado entre sus planos vecinos.",
        deliverable: "El plano en ProRes en el formato del proyecto. Si la escena exige otra interpretación u otro encuadre, le aconsejamos volver a rodar.",
      },
      {
        name: "Ajustar clima y luz",
        problem: "Sol en un plano, lluvia en el siguiente. O una hora del día que no casa.",
        work: "Cambio de cielo, de lluvia, de nieve, de estación o de hora, ajustado al etalonaje de la secuencia.",
        deliverable: "Los planos ajustados, probados en la secuencia montada.",
      },
      {
        name: "Ampliar o ambientar un decorado",
        problem: "Un decorado demasiado pequeño, una calle moderna en una película de época.",
        work: "Extensión de decorado, eliminación de elementos modernos, reconstrucción a partir de sus documentos de archivo.",
        deliverable: "Los planos tratados, con los mattes si los pide.",
      },
      {
        name: "Aprender el estilo de la película",
        problem: "Las imágenes generadas deben tener el grano, las ópticas y el color de sus copiones.",
        work: "Con su consentimiento por escrito, entrenamiento de un LoRA sobre una selección de sus imágenes, elegida con fotografía y etalonaje. Comparación con planos de control.",
        deliverable: "Un modelo dedicado al proyecto, usado solo para su película, según las condiciones del contrato.",
      },
    ],
    examplesTitle: "Ejemplos",
    caseContext: "Caso de uso ilustrativo",
    caseFrom: "Partimos de",
    caseDeliver: "Entregamos",
    cases: [
      {
        title: "Preparar el raccord de un incendio de ficción",
        from: "Un plano nocturno y las intenciones de la dirección de fotografía y de la supervisión de VFX.",
        deliver: "Una prueba de composición revisada en el montaje para comprobar la densidad del humo, la coherencia de los reflejos y el efecto de la luz sobre el decorado.",
      },
      {
        title: "Fabricar el inserto que falta de un reloj",
        from: "Un reloj ya visible en los copiones. Su esfera, sus reflejos y la iluminación del plano general sirven de referencia.",
        deliver: "Una prueba de inserto, montada entre los planos vecinos. Fotografía y montaje juzgan la identidad del objeto, la profundidad de campo y el movimiento antes de quedarse con el inserto o volver a rodarlo.",
      },
    ],
    weatherTitle: "Mismo plano, otro clima",
    weatherText:
      "El plano se rodó con el cielo gris. Lo rehacemos con nieve o con lluvia intensa, sin cambiar el encuadre ni la interpretación del actor.",
    methodTitle: "Los jefes de equipo validan el raccord.",
    methodText:
      "Probamos nuestras intervenciones en planos de referencia de la película. Dirección, fotografía, VFX, montaje y sonido validan cada uno lo que corresponde a su oficio.",
    stages: [
      ["Fijar el look", "Ópticas, profundidad de campo, luz, LUT, etalonaje, grano y emulación de película."],
      ["Proteger la interpretación", "Los retoques siguen la toma validada. Todo uso sintético de la voz o del rostro requiere un consentimiento por escrito para el uso previsto."],
      ["Documentar la fabricación", "Un identificador por plano generado y un expediente de procedencia asociado a cada versión entregada."],
    ],
    linkMethod: "Ver el método",
    linkProvenance: "Un expediente de procedencia por plano",
    linkManifeste: "Leer los compromisos del estudio",
    methodContext: "Método y procedencia",
    methodH2: "Sus copiones siguen siendo la referencia.",
    methodIntro:
      "El equipo define lo que debe mantenerse fiel a la toma y lo que puede tratarse. La prueba se juzga en la secuencia, con los jefes de equipo.",
    panels: [
      ["Partir de sus imágenes", "Planos adyacentes, copiones autorizados, cartas, ópticas, focal, luz, LUT de visionado, espacio de color, etalonaje de referencia y emulación de película. Fotografía y etalonaje fijan los criterios de aceptación."],
      ["Validar con sus jefes de equipo", "Comparación con el copión y luego visionado en el montaje. Comprobamos fotograma a fotograma el grano, la perspectiva, el movimiento, los reflejos y la estabilidad. Cada departamento valida su parte. La dirección conserva la decisión artística final."],
    ],
    otherSteps: "Otras etapas",
    prepa: "Preproducción",
    postProd: "Postproducción",
  },
  ar: {
    metaTitle: "التصوير",
    metaDescription:
      "تصوّر مسبق للقطات المؤثرات الخاصة، لقطات ناقصة تُصنع انطلاقًا من موادكم المصوّرة، مطابقة الطقس وتوسيع الديكورات، مع اختبارها داخل مونتاجكم.",
    context: "التصوير",
    h1: "من اللقطة الناقصة إلى الإنتاج التنفيذي الكامل لمشروعكم.",
    intro:
      "من اللقطة الناقصة إلى الإنتاج التنفيذي لمشاهد كاملة، أو للمشروع بأكمله. تصوّر مسبق للقطات المؤثرات الخاصة قبل يوم التصوير. وبعده: اللقطات الناقصة، مطابقة الطقس، وتوسيع الديكورات. كل لقطة تُصنع انطلاقًا من موادكم المصوّرة وتُختبر داخل مونتاجكم.",
    ctaPrimary: "اطلبوا تقييم لقطة",
    ctaMethod: "اطّلعوا على منهجية المطابقة",
    offersTitle: "ما نقوم به للتصوير",
    offersIntro: "قبل التصوير لتحضير اللقطات الصعبة. وبعده لسدّ ما ينقص في المونتاج.",
    offers: [
      {
        name: "تحضير لقطة مؤثرات خاصة",
        problem: "حشد، حريق، مشهد خطر، حادث أو عاصفة: لقطة مكلفة لا تُصوَّر إلا مرة واحدة.",
        work: "تصوّر مسبق متحرّك بالبعد البؤري والارتفاع وحركة الكاميرا المخطّط لها. اختبار للمقياس والمحاور، وقائمة بالخلفيات (plates) والمراجع الواجب تصويرها.",
        deliverable: "التصوّر المسبق بصيغة MP4 مع ملاحظات (العدسة، المحور، المدة)، وقائمة الخلفيات لموقع التصوير ولإشراف المؤثرات البصرية.",
      },
      {
        name: "اختبار الديكورات والأزياء والمكياج",
        problem: "الاختيار بين عدة خيارات دون البناء أو الخياطة أو المكياج بلا فائدة.",
        work: "اختبارات على صور المعاينة وتجارب الأزياء لديكم، بالإضاءة التي يخطّط لها مدير التصوير.",
        deliverable: "لوحات مقارنة، واحدة لكل خيار، للاعتماد مع المخرج ورؤساء الأقسام.",
      },
      {
        name: "صناعة لقطة ناقصة",
        problem: "في المونتاج تنقص لقطة إدراج أو لقطة قطع أو لقطة تأسيسية، والديكور لم يعد متاحًا.",
        work: "صناعتها انطلاقًا من موادكم المصوّرة: الإكسسوارات نفسها، الإضاءة نفسها، العدسة نفسها. نختبرها مُركّبة بين اللقطات المجاورة.",
        deliverable: "اللقطة بصيغة ProRes وبمواصفات المشروع. وإذا كان المشهد يتطلّب أداءً جديدًا أو كادرًا آخر، ننصحكم بإعادة التصوير.",
      },
      {
        name: "مطابقة الطقس والإضاءة",
        problem: "شمس في لقطة، ومطر في التالية. أو ساعة من النهار لا تتطابق.",
        work: "تغيير السماء، أو المطر، أو الثلج، أو فصل السنة، أو الساعة، مضبوطًا على تصحيح ألوان المشهد.",
        deliverable: "اللقطات بعد المطابقة، مختبرة داخل المشهد المُركّب.",
      },
      {
        name: "توسيع ديكور أو إضفاء طابع حقبة عليه",
        problem: "ديكور صغير جدًا، أو شارع حديث في فيلم تاريخي.",
        work: "توسيع الديكور، إزالة العناصر الحديثة، إعادة البناء انطلاقًا من وثائق الأرشيف لديكم.",
        deliverable: "اللقطات المعالَجة، مع الأقنعة (mattes) عند الطلب.",
      },
      {
        name: "تعلّم أسلوب الفيلم",
        problem: "يجب أن تحمل الصور المولَّدة حبيبات موادكم المصوّرة وعدساتها وألوانها.",
        work: "بموافقتكم الخطية، تدريب نموذج LoRA على مجموعة مختارة من صوركم، يُحدّدها مدير التصوير ومختص تصحيح الألوان. ومقارنته بلقطات مرجعية.",
        deliverable: "نموذج مخصّص للمشروع، لا يُستخدم إلا لفيلمكم، وفق شروط العقد.",
      },
    ],
    examplesTitle: "أمثلة",
    caseContext: "حالة استخدام توضيحية",
    caseFrom: "ننطلق من",
    caseDeliver: "نسلّم",
    cases: [
      {
        title: "تحضير مطابقة حريق في فيلم روائي",
        from: "لقطة ليلية، ونوايا مدير التصوير ومشرف المؤثرات البصرية.",
        deliver: "اختبار تركيب يُراجع داخل المونتاج للتحقق من كثافة الدخان، واتساق الانعكاسات، وأثر الضوء على الديكور.",
      },
      {
        title: "صناعة لقطة الإدراج الناقصة لساعة يد",
        from: "ساعة ظاهرة أصلًا في المواد المصوّرة. ميناؤها وانعكاساتها وإضاءة اللقطة الواسعة هي المرجع.",
        deliver: "لقطة إدراج تجريبية، مُركّبة بين اللقطات المجاورة. يحكم قسما التصوير والمونتاج على هوية الإكسسوار وعمق الميدان والحركة، قبل اعتماد اللقطة أو إعادة تصويرها.",
      },
    ],
    weatherTitle: "اللقطة نفسها، طقس آخر",
    weatherText:
      "صُوّرت اللقطة في طقس غائم. نعيدها تحت الثلج أو تحت مطر غزير، دون تغيير الكادر أو أداء الممثل.",
    methodTitle: "رؤساء الأقسام يعتمدون المطابقة.",
    methodText:
      "نختبر تدخّلاتنا على لقطات مرجعية من الفيلم. يعتمد كلٌّ من الإخراج والتصوير والمؤثرات البصرية والمونتاج والصوت ما يخصّ مهنته.",
    stages: [
      ["ضبط المظهر البصري", "العدسات، عمق الميدان، الإضاءة، جداول الألوان (LUT)، تصحيح الألوان، الحبيبات ومحاكاة الشريط السينمائي."],
      ["حماية أداء الممثلين", "التعديلات تتبع اللقطة المعتمدة. أي استخدام اصطناعي للصوت أو الوجه يتطلّب موافقة خطية للاستخدام المقصود."],
      ["توثيق التصنيع", "معرّف لكل لقطة مولَّدة، وملف مصدر مرتبط بكل نسخة مسلَّمة."],
    ],
    linkMethod: "اطّلعوا على المنهجية",
    linkProvenance: "ملف مصدر لكل لقطة",
    linkManifeste: "اقرأوا التزامات الاستوديو",
    methodContext: "المنهجية والمصدر",
    methodH2: "موادكم المصوّرة تبقى المرجع.",
    methodIntro:
      "يحدّد الفريق ما يجب أن يبقى وفيًّا للّقطة الأصلية وما يمكن معالجته. ويُحكم على الاختبار داخل المشهد، مع رؤساء الأقسام.",
    panels: [
      ["الانطلاق من صوركم", "اللقطات المجاورة، المواد المصوّرة المرخّصة، لوحات المعايرة، العدسات، البعد البؤري، الإضاءة، جدول ألوان العرض، فضاء الألوان، تصحيح الألوان المرجعي ومحاكاة الشريط السينمائي. يحدّد مدير التصوير ومختص تصحيح الألوان معايير القبول."],
      ["الاعتماد مع رؤساء الأقسام لديكم", "مقارنة مع المادة المصوّرة، ثم مشاهدة داخل المونتاج. نتحقق إطارًا بإطار من الحبيبات والمنظور والحركة والانعكاسات والثبات. كل قسم يعتمد ما يخصّه. ويبقى القرار الفني النهائي للمخرج."],
    ],
    otherSteps: "مراحل أخرى",
    prepa: "ما قبل الإنتاج",
    postProd: "ما بعد الإنتاج",
  },
};
