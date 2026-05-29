import {
  Dialogue,
  VocabularyItem,
  GrammarTip,
  SentenceBuilderQuestion,
  MatchPair,
  AudioTimeQuestion,
  AudioConversationalQuestion,
  WeatherMatchingQuestion,
  DialogueChainQuestion
} from './types';

export const dialogues: Dialogue[] = [
  {
    id: "d1",
    titleEs: "Diálogo 1 — El tiempo, el día y la hora",
    titleHy: "Երկխոսություն 1 — Եղանակը, օրը և ժամը",
    descriptionEs: "Ana y Carlos hablan sobre el día de hoy, el clima templado y sus horarios de clases.",
    descriptionHy: "Անան և Կառլոսը զրուցում են այսօրվա շաբաթվա օրվա, եղանակի և դասերի ժամանակացույցի մասին։",
    lines: [
      { id: "d1_1", speaker: "Ana", spanish: "Hola, Carlos. ¿Qué día es hoy?", armenian: "Բարև, Կառլոս։ Այսօր ինչ օր է։" },
      { id: "d1_2", speaker: "Carlos", spanish: "Hoy es lunes.", armenian: "Այսօր երկուշաբթի է։" },
      { id: "d1_3", speaker: "Ana", spanish: "¿Qué tiempo hace hoy?", armenian: "Այսօր եղանակն ինչպիսի՞ն է։" },
      { id: "d1_4", speaker: "Carlos", spanish: "Hace sol, pero hace un poco de frío.", armenian: "Արև է, բայց մի քիչ ցուրտ է։" },
      { id: "d1_5", speaker: "Ana", spanish: "¿Cuántos grados hay?", armenian: "Քանի՞ աստիճան է։" },
      { id: "d1_6", speaker: "Carlos", spanish: "Hay diez grados.", armenian: "Տասը աստիճան է։" },
      { id: "d1_7", speaker: "Ana", spanish: "¿Qué hora es?", armenian: "Ժամը քանի՞սն է։" },
      { id: "d1_8", speaker: "Carlos", spanish: "Son las nueve.", armenian: "Ժամը ինն է։" },
      { id: "d1_9", speaker: "Ana", spanish: "Perfecto. Tengo clase a las diez.", armenian: "Հիանալի։ Ես դաս ունեմ ժամը տասին։" },
      { id: "d1_10", speaker: "Carlos", spanish: "Entonces tienes una hora.", armenian: "Ուրեմն դու ունես մեկ ժամ։" }
    ]
  },
  {
    id: "d2",
    titleEs: "Diálogo 2 — Planes para el fin de semana",
    titleHy: "Երկխոսություն 2 — Ծրագրեր հանգստյան օրերի համար",
    descriptionEs: "Lucía y Carlos planean ir al parque el sábado y calculan cuántas personas se reunirán.",
    descriptionHy: "Լուսիան և Կառլոսը ծրագրում են շաբաթ օրը գնալ այգի և հաշվում են, թե քանի հոգով են հավաքվելու։",
    lines: [
      { id: "d2_1", speaker: "Lucía", spanish: "Carlos, ¿qué día es mañana?", armenian: "Կառլոս, վաղը շաբաթվա ո՞ր օրն է։" },
      { id: "d2_2", speaker: "Carlos", spanish: "Mañana es sábado.", armenian: "Վաղը շաբաթ է։" },
      { id: "d2_3", speaker: "Lucía", spanish: "¿Quieres ir al parque?", armenian: "Ուզո՞ւմ ես գնալ այգի։" },
      { id: "d2_4", speaker: "Carlos", spanish: "Sí, ¿a qué hora?", armenian: "Այո, ժամը քանիսի՞ն։" },
      { id: "d2_5", speaker: "Lucía", spanish: "A las doce.", armenian: "Ժամը տասներկուսին։" },
      { id: "d2_6", speaker: "Carlos", spanish: "¿Y qué tiempo hace mañana?", armenian: "Իսկ վաղը եղանակն ինչպիսի՞ն է։" },
      { id: "d2_7", spanish: "Hace buen tiempo. Hay sol y no hace frío.", speaker: "Lucía", armenian: "Լավ եղանակ է։ Արև է և ցուրտ չէ։" },
      { id: "d2_8", speaker: "Carlos", spanish: "Perfecto. ¿Cuántos amigos vienen?", armenian: "Հիանալի։ Քանի՞ ընկեր է գալիս։" },
      { id: "d2_9", speaker: "Lucía", spanish: "Vienen tres amigos: Ana, Pablo y María.", armenian: "Գալիս են երեք ընկեր՝ Անան, Պաբլոն և Մարիան։" },
      { id: "d2_10", speaker: "Carlos", spanish: "Muy bien. Entonces somos cinco.", armenian: "Շատ լավ։ Ուրեմն մենք հինգն ենք։" }
    ]
  }
];

export const vocabulary: VocabularyItem[] = [
  // core dialogue vocabulary
  { id: "v1", category: "Հարցեր", spanish: "¿Qué día es hoy?", armenian: "Այսօր ինչ օր է։", exampleEs: "¿Qué día es hoy? - Hoy es martes.", exampleHy: "Այսօր ինչ օր է: - Այսօր երեքշաբթի է:" },
  { id: "v2", category: "Օրեր", spanish: "Hoy es lunes.", armenian: "Այսօր երկուշաբթի է։", exampleEs: "El lunes tengo examen.", exampleHy: "Երկուշաբթի ես քննություն ունեմ։" },
  { id: "v3", category: "Հարցեր", spanish: "¿Qué hora es?", armenian: "Ժամը քանի՞սն է։" },
  { id: "v4", category: "Ժամանակ", spanish: "Son las nueve.", armenian: "Ժամը ինն է։", exampleEs: "Son las nueve de la mañana.", exampleHy: "Առավոտյան ժամը ինն է։" },
  { id: "v5", category: "Ժամանակ", spanish: "Es la una.", armenian: "Ժամը մեկն է։", exampleEs: "Almorzamos a la una.", exampleHy: "Մենք ճաշում ենք մեկին։" },
  { id: "v6", category: "Եղանակ", spanish: "Hace sol.", armenian: "Արև է / արևոտ է։", exampleEs: "Hace sol hoy, vamos afuera.", exampleHy: "Այսօր արև է, արի դուրս գնանք։" },
  { id: "v7", category: "Եղանակ", spanish: "Hace frío.", armenian: "Ցուրտ է։", exampleEs: "Lleva un abrigo porque hace frío.", exampleHy: "Վերարկու վերցրու, որովհետև ցուրտ է։" },
  { id: "v8", category: "Եղանակ", spanish: "Hace calor.", armenian: "Շոգ է։" },
  { id: "v9", category: "Եղանակ", spanish: "Hace viento.", armenian: "Քամի է / քամոտ է։" },
  { id: "v10", category: "Եղանակ", spanish: "Está lloviendo.", armenian: "Անձրև է գալիս։" },
  { id: "v11", category: "Եղանակ", spanish: "Hay diez grados.", armenian: "Տասը աստիճան է։" },

  // extra days of week
  { id: "v12", category: "Օրեր", spanish: "martes", armenian: "երեքշաբթի" },
  { id: "v13", category: "Օրեր", spanish: "miércoles", armenian: "չորեքշաբթի" },
  { id: "v14", category: "Օրեր", spanish: "jueves", armenian: "հինգշաբթի" },
  { id: "v15", category: "Օրեր", spanish: "viernes", armenian: "ուրբաթ" },
  { id: "v16", category: "Օրեր", spanish: "sábado", armenian: "շաբաթ" },
  { id: "v17", category: "Օրեր", spanish: "domingo", armenian: "կիրակի" },
  { id: "v18", category: "Օրեր", spanish: "mañana", armenian: "վաղը / առավոտ" },
  { id: "v19", category: "Օրեր", spanish: "el fin de semana", armenian: "հանգստյան օրերը (weekend)" },

  // climate extension
  { id: "v20", category: "Եղանակ", spanish: "¿Qué tiempo hace?", armenian: "Ինչպիսի՞ն է եղանակը։" },
  { id: "v21", category: "Եղանակ", spanish: "Hace buen tiempo.", armenian: "Լավ եղանակ է։" },
  { id: "v22", category: "Եղանակ", spanish: "Hace mal tiempo.", armenian: "Վատ եղանակ է։" },
  { id: "v23", category: "Եղանակ", spanish: "Está nublado.", armenian: "Ամպամած է։" },
  { id: "v24", category: "Եղանակ", spanish: "Está nevando.", armenian: "Ձյուն է գալիս։" },

  // hours & plans
  { id: "v25", category: "Ժամանակ", spanish: "la hora", armenian: "ժամը / ժամանակը" },
  { id: "v26", category: "Ժամանակ", spanish: "en punto", armenian: "ուղիղ (օրինակ՝ ժամը 9-ին ուղիղ)" },
  { id: "v27", category: "Ժամանակ", spanish: "y media", armenian: "կես (ու կես)" },
  { id: "v28", category: "Ժամանակ", spanish: "y cuarto", armenian: "անց տասնհինգ (քառորդ)" },
  { id: "v29", category: "Ժամանակ", spanish: "menos cuarto", armenian: "տասնհինգ պակաս" },
  { id: "v30", category: "Ժամանակ", spanish: "tarde", armenian: "ուշ / կեսօրից հետո" },
  { id: "v31", category: "Ժամանակ", spanish: "temprano", armenian: "շուտ" }
];

export const grammarTips: GrammarTip[] = [
  {
    title: "Ժամն արտահայտելը (La Hora)",
    spanish: "¿Qué hora es?",
    armenian: "Ժամը քանի՞սն է։",
    explanation: "Իսպաներենում ժամը նշելիս օգտագործվում է SER բայը։ Եթե ժամը 1-ն է (կամ 1-ին մոտ), օգտագործում ենք եզակի ձևը՝ «Es la...»: Մնացած բոլոր ժամերի համար օգտագործում ենք հոգնակի ձևը՝ «Son las...»:\n\n• Ժամերին րոպեներ ավելացնելիս օգտագործում ենք «y» (և):\n• Րոպեներ պակաս լինելիս օգտագործում ենք «menos» (պակաս):\n• Քառորդ ժամի համար օգտագործվում է «cuarto» բառը, իսկ կեսի համար՝ «media»։",
    examples: [
      { es: "Es la una.", hy: "Ժամը մեկն է։", note: "Եզակի ձև՝ միայն 1-ի համար" },
      { es: "Son las tres.", hy: "Ժամը երեքն է։", note: "Հոգնակի ձև՝ 2-ից 12 ժամերի համար" },
      { es: "Son las dos y media.", hy: "Ժամը երկուսն անց կես է (2:30)։" },
      { es: "Son las cinco y cuarto.", hy: "Հինգն անց քառորդ (5:15)։" },
      { es: "Son las ocho menos cuarto.", hy: "Ութին քառորդ պակաս (7:45)։" },
      { es: "A las diez.", hy: "Ժամը տասին։", note: "Երբ խոսում ենք իրադարձության ժամի մասին, օգտագործում ենք 'A las/A la'" }
    ]
  },
  {
    title: "Եղանակի նկարագրությունը (El Clima)",
    spanish: "¿Qué tiempo hace?",
    armenian: "Ինչպիսի՞ն է եղանակը։",
    explanation: "Իսպաներենում եղանակային երևույթները նկարագրելու համար հիմնականում օգտագործվում են HACER (անել) և ESTAR (գտնվել) բայերը, ինչպես նաև HABER (կա-հոգնակի/եզակի) բայը «hay» ձևով։\n\n1. HACER + Գոյական (ուժեղ եղանակային երևույթներ). Hace frío, hace calor, hace sol.\n2. ESTAR + Դերբայ (ընթացիկ երևույթներ). Está lloviendo (անձրև է գալիս), Está nevando (ձյուն է գալիս)։\n3. HAY + Գոյական (երևույթներ, որոնք առկա են). Hay niebla (մառախուղ կա), Hay grados (աստիճաններ կան)։",
    examples: [
      { es: "Hace buen tiempo.", hy: "Լավ եղանակ է։" },
      { es: "Hace un poco de frío.", hy: "Մի քիչ ցուրտ է։" },
      { es: "Está lloviendo mucho.", hy: "Շատ անձրև է գալիս։" },
      { es: "Hay diez grados.", hy: "Տասը աստիճան է (կա տասը աստիճան)։" }
    ]
  },
  {
    title: "Շաբաթվա օրերը (Los Días de la Semana)",
    spanish: "¿Qué día es hoy?",
    armenian: "Այսօր ինչ օր է։",
    explanation: "Շաբաթվա բոլոր օրերը արական սեռի են և գրվում են փոքրատառով։ Օրվա հետ կիրառվում է «el» հոդը՝ նշանակելու համար թե երբ է կատարվում գործողությունը (օրինակ՝ «el lunes» - երկուշաբթի օրը)։ Հոգնակի դարձնելիս «s» չի ավելանում (բացի fin de semana, sábado, domingo-ից, որոնք վերջանում են ձայնավորով)։\n\n• lunes, martes, miércoles, jueves, viernes, sábado, domingo։",
    examples: [
      { es: "Hoy es lunes.", hy: "Այսօր երկուշաբթի է։" },
      { es: "Mañana es sábado.", hy: "Վաղը շաբաթ է։" },
      { es: "El viernes voy al cine.", hy: "Ուրբաթ օրը գնում եմ կինո։" }
    ]
  }
];

// --- 6 GAMES DATA ---

// GAME 1: Sentence Builder (Շարահյուսություն)
export const game1Questions: SentenceBuilderQuestion[] = [
  {
    id: "g1_1",
    armenianPrompt: "Այսօր երկուշաբթի է։",
    correctSentence: "Hoy es lunes.",
    shuffledWords: ["lunes.", "Hoy", "es"],
    explanationHy: "«Hoy es lunes» նշանակում է «Այսօր երկուշաբթի է»։ «Hoy» նշանակում է այսօր, «es»-ը SER (լինել) բայի 3-րդ դեմքի եզակի ձևն է, իսկ «lunes»՝ երկուշաբթի։"
  },
  {
    id: "g1_2",
    armenianPrompt: "Արև է, բայց մի քիչ ցուրտ է։",
    correctSentence: "Hace sol, pero hace un poco de frío.",
    shuffledWords: ["un", "pero", "Hace", "frío.", "sol,", "de", "hace", "poco"],
    explanationHy: "«Hace sol» նշանակում է արև է, «pero»՝ բայց, «hace un poco de frío»՝ մի քիչ ցուրտ է։"
  },
  {
    id: "g1_3",
    armenianPrompt: "Ես դաս ունեմ ժամը տասին։",
    correctSentence: "Tengo clase a las diez.",
    shuffledWords: ["clase", "las", "Tengo", "diez.", "a"],
    explanationHy: "«Tengo» (ես ունեմ - TENER բայից), «clase» (դաս), «a las diez» (տասին)։ Իսպաներենում ժամի համար կիրառվում է «a las» նախդիրը։"
  },
  {
    id: "g1_4",
    armenianPrompt: "Վաղը շաբաթ է։",
    correctSentence: "Mañana es sábado.",
    shuffledWords: ["sábado.", "Mañana", "es"],
    explanationHy: "«Mañana» նշանակում է վաղը, «es» (է), «sábado» (շաբաթ)։"
  },
  {
    id: "g1_5",
    armenianPrompt: "Ուզո՞ւմ ես գնալ այգի։",
    correctSentence: "¿Quieres ir al parque?",
    shuffledWords: ["al", "¿Quieres", "parque?", "ir"],
    explanationHy: "«Quieres» (դու ուզում ես - QUERER), «ir» (գնալ), «al» (դեպի - a + el իրար միացած), «parque» (այգի)։"
  },
  {
    id: "g1_6",
    armenianPrompt: "Ուրեմն դու ունես մեկ ժամ։",
    correctSentence: "Entonces tienes una hora.",
    shuffledWords: ["una", "tienes", "Entonces", "hora."],
    explanationHy: "«Entonces» նշանակում է ուրեմն/հետևաբար, «tienes» (դու ունես - TENER), «una hora» (մեկ ժամ)։"
  }
];

// GAME 2: Daily Conversation Match (Զրուցարան)
export const game2Pairs: MatchPair[] = [
  { id: "g2_1", es: "¿Qué día es hoy?", hy: "Այսօր ինչ օր է։" },
  { id: "g2_2", es: "Hoy es lunes.", hy: "Այսօր երկուշաբթի է։" },
  { id: "g2_3", es: "¿Qué hora es?", hy: "Ժամը քանի՞սն է։" },
  { id: "g2_4", es: "Son las nueve.", hy: "Ժամը ինն է։" },
  { id: "g2_5", es: "¿Qué tiempo hace?", hy: "Ինչպիսի՞ն է եղանակը։" },
  { id: "g2_6", es: "Hace sol, pero hace frío.", hy: "Արև է, բայց ցուրտ է։" },
  { id: "g2_7", es: "Tengo clase a las diez.", hy: "Ես դաս ունեմ ժամը տասին։" },
  { id: "g2_8", es: "¿Quieres ir al parque?", hy: "Ուզո՞ւմ ես գնալ այգի։" }
];

// GAME 3: Audio Quiz - Time (Լսողական խաղ՝ Ժամեր - 5 հարց)
export const game3Questions: AudioTimeQuestion[] = [
  {
    id: "g3_1",
    audioText: "Son las nueve.",
    displayClock: "09:00",
    questionHy: "Լսեք արտասանությունը։ Ո՞ր ժամն է հնչում:",
    options: ["Ժամը 9:00 (Son las nueve)", "Ժամը 10:00 (Son las diez)", "Ժամը 6:00 (Son las seis)", "Ժամը 1:00 (Es la una)"],
    correctIndex: 0,
    explanationHy: "Հնչեց «Son las nueve», որը նշանակում է «Ժամը ինն է»:"
  },
  {
    id: "g3_2",
    audioText: "Es la una.",
    displayClock: "01:00",
    questionHy: "Լսեք աուդիոն։ Ի՞նչ ժամ է նշվում:",
    options: ["Son las tres", "Son las once", "Es la una", "Son las doce"],
    correctIndex: 2,
    explanationHy: "Հնչեց «Es la una», որը նշանակում է «Ժամը մեկն է»։ Սա միակ ժամն է, որը կիրառվում է «Es la...» եզակի տարբերակով:"
  },
  {
    id: "g3_3",
    audioText: "Tengo clase a las diez.",
    displayClock: "10:00",
    questionHy: "Ի՞նչ ժամով է նշանակված դասը ըստ նախադասության:",
    options: ["12:00-ին", "10:00-ին", "9:00-ին", "11:00-ին"],
    correctIndex: 1,
    explanationHy: "«Tengo clase a las diez» նշանակում է «Ես դաս ունեմ տասին (10:00-ին)»:"
  },
  {
    id: "g3_4",
    audioText: "A las doce.",
    displayClock: "12:00",
    questionHy: "Լսեք արտասանությունը: Ո՞ր ժամն է նախատեսված:",
    options: ["Ժամը 11-ին (A las once)", "Ժամը 12-ին (A las doce)", "Ժամը 2-ին (A las dos)", "Ժամը 10-ին (A las diez)"],
    correctIndex: 1,
    explanationHy: "«A las doce» նշանակում է «Ժամը տասներկուսին»։"
  },
  {
    id: "g3_5",
    audioText: "Son las tres y media.",
    displayClock: "03:30",
    questionHy: "Ի՞նչ ժամ հնչեց աուդիոյում:",
    options: ["Ժամը 3-ին բացարձակ (Son las tres en punto)", "Ժամը 3-անց-քառորդ (Son las tres y cuarto)", "Ժամը 3:30 (Son las tres y media)", "Ժամը 4-ից քառորդ պակաս (Son las cuatro menos cuarto)"],
    correctIndex: 2,
    explanationHy: "Հնչեց «Son las tres y media», որը թարգմանվում է «Ժամը երեք ու կես է (3:30)»:"
  }
];

// GAME 4: Audio Quiz - Dialogue / Everyday phrases (Լսողական խաղ՝ Երկխոսություն և Եղանակ - 5 հարց)
export const game4Questions: AudioConversationalQuestion[] = [
  {
    id: "g4_1",
    audioText: "¿Qué día es hoy?",
    questionHy: "Լսեք հարցը: Ի՞նչ է այն հարցնում:",
    options: ["Ինչպիսի՞ն է եղանակը", "Այսօր ինչ օր է", "Ժամը քանի՞սն է", "Ինչպե՞ս է քո անունը"],
    correctIndex: 1,
    explanationHy: "«¿Qué día es hoy?» նախադասությունը նշանակում է «Այսօր ինչ օր է։»:"
  },
  {
    id: "g4_2",
    audioText: "Hace sol, pero hace un poco de frío.",
    questionHy: "Լսեք արտահայտությունը. Ինչպիսի՞ն է եղանակը:",
    options: ["Անձրև է գալիս և շատ ցուրտ է", "Շոգ է և արևոտ", "Արև է, բայց մի քիչ ցուրտ է", "Ամպամած է և քամոտ է"],
    correctIndex: 2,
    explanationHy: "«Hace sol, pero hace un poco de frío» նշանակում է «Արև է, բայց մի քիչ ցուրտ է»:"
  },
  {
    id: "g4_3",
    audioText: "Mañana es sábado.",
    questionHy: "Ի՞նչ օր է վաղը ըստ լսած նախադասության:",
    options: ["Երկուշաբթի (Lunes)", "Ուրբաթ (Viernes)", "Շաբաթ (Sábado)", "Կիրակի (Domingo)"],
    correctIndex: 2,
    explanationHy: "«Mañana es sábado» նշանակում է «Վաղը շաբաթ է»:"
  },
  {
    id: "g4_4",
    audioText: "Hace buen tiempo.",
    questionHy: "Ի՞նչ է հնչում աուդիո ձայնագրության մեջ:",
    options: ["Լավ եղանակ է", "Վատ եղանակ է", "Ցուրտ է", "Անձրև է"],
    correctIndex: 0,
    explanationHy: "«Hace buen tiempo» նշանակում է «Լավ եղանակ է» (Buen - լավ, tiempo - եղանակ)։"
  },
  {
    id: "g4_5",
    audioText: "Entonces somos cinco.",
    questionHy: "Լսեք նախադասությունը. Քանի՞ հոգի են դառնում ընդհանուր:",
    options: ["Չորս (cuatro)", "Հինգ (cinco)", "Երեք (tres)", "Վեց (seis)"],
    correctIndex: 1,
    explanationHy: "«Então somos cinco» նշանակում է «Ուրեմն մենք հինգն ենք»:"
  }
];

// GAME 5: Weather Status Matching (Եղանակի համապատասխանություն)
export const game5Questions: WeatherMatchingQuestion[] = [
  {
    id: "g5_1",
    weatherState: "Hace sol",
    iconName: "Sun",
    armenianPrompt: "Ընտրեք ճիշտ թարգմանությունը «Hace sol» արտահայտության համար.",
    options: ["Քամոտ է", "Արև է / արևոտ է", "Անձրևում է", "Ցուրտ է"],
    correctIndex: 1,
    explanationHy: "«Hace sol» նշանակում է «Արև է»։ Իսպաներենում արևոտ եղանակը նկարագրվում է Hacer բայով և Sol (արև) գոյականով։"
  },
  {
    id: "g5_2",
    weatherState: "Hace frío",
    iconName: "Snowflake",
    armenianPrompt: "Ինչպե՞ս կասեք իսպաներեն «Ցուրտ է»:",
    options: ["Hace calor", "Hace sol", "Hace frío", "Está nublado"],
    correctIndex: 2,
    explanationHy: "«Hace frío» թարգմանվում է որպես «Ցուրտ է»։ «Hace calor» նշանակում է շոգ է:"
  },
  {
    id: "g5_3",
    weatherState: "Está lloviendo",
    iconName: "CloudRain",
    armenianPrompt: "Ի՞նչ է նշանակում «Está lloviendo» արտահայտությունը:",
    options: ["Անձրև է գալիս", "Ձյուն է գալիս", "Մառախլապատ է", "Քամի է"],
    correctIndex: 0,
    explanationHy: "«Está lloviendo» նշանակում է «Անձրև է գալիս» (ներկա շարունակական ժամանակաձևով՝ ESTAR + Gerundio):"
  },
  {
    id: "g5_4",
    weatherState: "Hay diez grados",
    iconName: "Thermometer",
    armenianPrompt: "Ո՞րն է «Hay diez grados»-ի ճիշտ տարբերակը:",
    options: ["5 աստիճան է", "10 աստիճան է", "20 աստիճան է", "12 աստիճան է"],
    correctIndex: 1,
    explanationHy: "«Hay» նշանակում է կա, «diez»` 10, «grados` աստիճաններ։ Հետևաբար՝ «10 աստիճան է»:"
  },
  {
    id: "g5_5",
    weatherState: "Hace viento",
    iconName: "Wind",
    armenianPrompt: "Ընտրեք ճիշտ իսպաներեն տարբերակը «Քամի է» նախադասության համար.",
    options: ["Está nublado", "Hace viento", "Hace calor", "Está nevando"],
    correctIndex: 1,
    explanationHy: "«Hace viento» նշանակում է «Քամի է» (viento - քամի)։"
  }
];

// GAME 6: Dialogue Completion Challenge (Երկխոսության Շղթա)
export const game6Questions: DialogueChainQuestion[] = [
  {
    id: "g6_1",
    dialogueContext: [
      { speaker: "Ana", text: "Hola, Carlos. ¿Qué día es hoy?" }
    ],
    missingSpeaker: "Carlos",
    missingPromptHy: "Կառլոսը պատասխանում է՝ «Այսօր երկուշաբթի է։»։ Ո՞րն է ճիշտ տարբերակը։",
    options: [
      "Hoy es lunes.",
      "Mañana es sábado.",
      "Son las nueve.",
      "Tengo clase a las diez."
    ],
    correctIndex: 0,
    explanationHy: "Անայի հարցին («¿Qué día es hoy?») համապատասխան պատասխանն է «Hoy es lunes» (Այսօր երկուշաբթի է):"
  },
  {
    id: "g6_2",
    dialogueContext: [
      { speaker: "Ana", text: "Hola, Carlos. ¿Qué día es hoy?" },
      { speaker: "Carlos", text: "Hoy es lunes." },
      { speaker: "Ana", text: "¿Qué tiempo hace hoy?" }
    ],
    missingSpeaker: "Carlos",
    missingPromptHy: "Կառլոսը պատասխանում է՝ «Արև է, բայց մի քիչ ցուրտ է։»։",
    options: [
      "Hace buen tiempo.",
      "Hace sol, pero hace un poco de frío.",
      "Está lloviendo mucho.",
      "Hay diez grados."
    ],
    correctIndex: 1,
    explanationHy: "«¿Qué tiempo hace hoy?» հարցին Կառլոսը 1-ին երկխոսության մեջ պատասխանում է. «Hace sol, pero hace un poco de frío»:"
  },
  {
    id: "g6_3",
    dialogueContext: [
      { speaker: "Lucía", text: "Carlos, ¿qué día es mañana?" },
      { speaker: "Carlos", text: "Mañana es sábado." },
      { speaker: "Lucía", text: "¿Quieres ir al parque?" },
      { speaker: "Carlos", text: "Sí, ¿a qué hora?" }
    ],
    missingSpeaker: "Lucía",
    missingPromptHy: "Լուսիան պատասխանում է՝ «Ժամը տասներկուսին։»։",
    options: [
      "A las diez.",
      "A las doce.",
      "Son las nueve.",
      "Es la una."
    ],
    correctIndex: 1,
    explanationHy: "Կառլոսի հարցին («¿a qué hora?» - ո՞ր ժամին) Լուսիան պատասխանում է «A las doce» (Ժամը տասներկուսին)։"
  },
  {
    id: "g6_4",
    dialogueContext: [
      { speaker: "Lucía", text: "Carlos, ¿qué día es mañana?" },
      { speaker: "Carlos", text: "Mañana es sábado." },
      { speaker: "Lucía", text: "¿Quieres ir al parque?" },
      { speaker: "Carlos", text: "Sí, ¿a qué hora?" },
      { speaker: "Lucía", text: "A las doce." },
      { speaker: "Carlos", text: "¿Y qué tiempo hace mañana?" }
    ],
    missingSpeaker: "Lucía",
    missingPromptHy: "Լուսիան նկարագրում է եղանակը՝ «Լավ եղանակ է։ Արև է և ցուրտ չէ»։",
    options: [
      "Hace sol, pero hace un poco de frío.",
      "Hace frío.",
      "Hace buen tiempo. Hay sol y no hace frío.",
      "Está lloviendo."
    ],
    correctIndex: 2,
    explanationHy: "Լուսիայի պատասխանն է՝ «Hace buen tiempo. Hay sol y no hace frío» (Լավ եղանակ է։ Արև է և ցուրտ չէ)։"
  },
  {
    id: "g6_5",
    dialogueContext: [
      { speaker: "Carlos", text: "Perfecto. ¿Cuántos amigos vienen?" },
      { speaker: "Lucía", text: "Vienen tres amigos: Ana, Pablo y María." }
    ],
    missingSpeaker: "Carlos",
    missingPromptHy: "Կառլոսը եզրակացնում է՝ «Շատ լավ։ Ուրեմն մենք հինգն ենք։»։",
    options: [
      "Muy bien. Entonces somos tres.",
      "Perfecto. Tengo clase a las diez.",
      "Muy bien. Entonces somos cinco.",
      "Entonces tienes una hora."
    ],
    correctIndex: 2,
    explanationHy: "Քանի որ գալիս են 3 ընկեր, գումարած Լուսիան և Կառլոսը, նրանք դառնում են 5-ը. «Muy bien. Entonces somos cinco»:"
  }
];
