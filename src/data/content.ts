import { DisciplineInfo, ExperienceItem, FunFactDomain, SupportedLanguage } from "../types/assistant";

export const LANGUAGE_OPTIONS: Array<{
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
}> = [
  { code: "fr", label: "Français", nativeLabel: "Français" },
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "es", label: "Español", nativeLabel: "Español" },
  { code: "tl", label: "Tagalog", nativeLabel: "Tagalog" },
];

export interface LocaleContent {
  nav: {
    assistant: string;
    career: string;
    curiosities: string;
    contact: string;
    playIntro: string;
    stopAudio: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    introSpokenText: string;
    promptsHeading: string;
    prompts: string[];
  };
  console: {
    assistantName: string;
    voiceLabel: string;
    statusIdle: string;
    statusListening: string;
    statusThinking: string;
    statusSpeaking: string;
    statusTranscribing: string;
    autoVoiceOn: string;
    autoVoiceOff: string;
    micStart: string;
    micStop: string;
    inputPlaceholder: string;
    sendLabel: string;
    replayLabel: string;
    initialGreeting: string;
    funFactTagPrefix: string;
  };
  career: {
    heading: string;
    subheading: string;
    downloadCv: string;
    askAboutRole: string;
    educationHeading: string;
    educationItems: Array<{
      school: string;
      program: string;
      period: string;
    }>;
    experiences: ExperienceItem[];
  };
  curiosities: {
    heading: string;
    subheading: string;
    promptHint: string;
    generatingLabel: string;
    disciplines: DisciplineInfo[];
    domainNames: Record<FunFactDomain, string>;
  };
  footer: {
    heading: string;
    subheading: string;
    emailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    cvLabel: string;
    languagesSpoken: string;
  };
  errors: {
    micDenied: string;
    micUnsupported: string;
    generic: string;
  };
}

export const LOCALE_CONTENT: Record<SupportedLanguage, LocaleContent> = {
  fr: {
    nav: {
      assistant: "Assistante",
      career: "Parcours",
      curiosities: "Curiosités",
      contact: "Contact",
      playIntro: "Écouter l'intro",
      stopAudio: "Couper la voix",
    },
    hero: {
      kicker: "Assistante vocale d'Aloïs Lambert · Paris & Nanterre",
      title: "Une voix dédiée au parcours d'Aloïs Lambert et aux récits du monde.",
      subtitle:
        "Je m'exprime couramment en français, anglais, espagnol et tagalog. Interrogez-moi à l'oral ou par écrit sur l'expérience d'Aloïs chez Ulys VINCI Autoroutes, SmartBack ou ses missions humanitaires—et laissez-moi glisser quelques fun facts d'histoire, de géopolitique, de géographie ou d'astrophysique.",
      introSpokenText:
        "Bonjour et bienvenue. Je suis l'assistante vocale d'Aloïs Lambert. Je parle couramment le français, l'anglais, l'espagnol et le tagalog. Vous pouvez me demander tout ce que vous souhaitez sur son parcours entre le Moyen-Orient, l'Asie du Sud-Est, l'Afrique, la Colombie et Paris—ou me lancer sur un fun fact d'histoire, de géopolitique, de géographie ou d'astrophysique.",
      promptsHeading: "Questions suggérées",
      prompts: [
        "Quel est le rôle actuel d'Aloïs chez Ulys VINCI Autoroutes ?",
        "Raconte-moi son expérience en logistique chez SmartBack.",
        "Pourquoi son parcours entre la Colombie et le Cambodge est-il singulier ?",
        "Partage un fun fact surprenant d'astrophysique ou de géopolitique.",
      ],
    },
    console: {
      assistantName: "Voix d'Aloïs",
      voiceLabel: "Voix féminine professionnelle · 4 langues",
      statusIdle: "Prête à vous écouter",
      statusListening: "Écoute en cours…",
      statusTranscribing: "Transcription de votre voix…",
      statusThinking: "Réflexion en cours…",
      statusSpeaking: "Lecture vocale en cours",
      autoVoiceOn: "Réponse vocale activée",
      autoVoiceOff: "Mode texte seul",
      micStart: "Parler",
      micStop: "Terminer",
      inputPlaceholder: "Posez une question en français, anglais, espagnol ou tagalog…",
      sendLabel: "Envoyer",
      replayLabel: "Réécouter",
      initialGreeting:
        "Bonjour. Je suis l'assistante vocale d'Aloïs Lambert. Souhaitez-vous explorer son parcours chez Ulys VINCI Autoroutes, ses missions à l'international, ou découvrir un fun fact d'histoire ou d'astrophysique ?",
      funFactTagPrefix: "Fun fact",
    },
    career: {
      heading: "Parcours & Expériences",
      subheading:
        "Franco-Philippin élevé entre le Moyen-Orient, l'Asie du Sud-Est et l'Afrique, Aloïs conjugue ingénierie d'affaires, logistique circulaire et communication de terrain.",
      downloadCv: "Consulter le CV complet (PDF)",
      askAboutRole: "Écouter ce chapitre",
      educationHeading: "Formation académique",
      educationItems: [
        {
          school: "ESCE International Business School — Paris",
          program: "Master 2 Ingénierie d'Affaires",
          period: "2022 – 2027",
        },
        {
          school: "IPAM",
          program: "Programme Marketing",
          period: "Janv. 2024 – Mai 2024",
        },
      ],
      experiences: [
        {
          id: "ulys",
          organization: "Ulys — VINCI Autoroutes",
          role: "Attaché commercial grands comptes",
          period: "Sept. 2026 – Présent",
          location: "Nanterre, Île-de-France",
          summary:
            "Développement du portefeuille B2B sur les services de mobilité : télépéage, réseaux de parkings et bornes de recharge électrique.",
          highlights: [
            "Cycle de vente complet : prospection, qualification, conclusion",
            "Pilotage et fiabilisation du CRM Salesforce",
            "Coordination interne avec les équipes Go to Market, support et logistique",
          ],
          promptQuestion:
            "Peux-tu détailler le poste d'Aloïs chez Ulys VINCI Autoroutes et ce qu'il y accomplit ?",
        },
        {
          id: "smartback",
          organization: "SmartBack",
          role: "Responsable logistique",
          period: "Août 2025 – Août 2026",
          location: "Paris, Île-de-France",
          summary:
            "Start-up parisienne spécialisée dans la reverse logistique de mobilier et literie pour donner une seconde vie aux produits localement.",
          highlights: [
            "Pilotage de plus de 70 transports locaux par semaine sur 6 régions",
            "Optimisation des coûts générant +30 % de marge",
            "Contribution à un réseau de plus de 750 partenaires de seconde vie",
          ],
          promptQuestion:
            "Comment Aloïs a-t-il optimisé la logistique et les marges chez SmartBack ?",
        },
        {
          id: "acf",
          organization: "Acción contra el Hambre Colombia",
          role: "Assistant communication",
          period: "Août 2024 – Déc. 2024",
          location: "Bogotá, Colombie",
          summary:
            "Stage de 5 mois au sein d'une équipe de 298 personnes dans la lutte contre la faim, dans un contexte géopolitique exigeant.",
          highlights: [
            "Messages radio, jingles préventifs, cartes stratégiques et brochures",
            "Production de 22 vidéos (1 à 20 min) avec Nikon D7000 et Sony Alpha",
            "Missions de terrain et coordination auprès des bénéficiaires",
          ],
          promptQuestion:
            "Parle-moi de son stage humanitaire chez Acción contra el Hambre à Bogotá.",
        },
        {
          id: "geres",
          organization: "Geres Cambodia",
          role: "Responsable Communication",
          period: "Juil. 2023 – Août 2023",
          location: "Phnom Penh, Cambodge",
          summary:
            "Prise en charge autonome de la visibilité d'une ONG environnementale de 8 personnes engagée pour la solidarité climatique.",
          highlights: [
            "Création de fiches projets, posters, kakémonos et logos",
            "Production de vidéos de terrain illustrant les projets climatiques",
          ],
          promptQuestion:
            "Comment Aloïs s'est-il retrouvé Responsable Communication au Cambodge dès son premier stage ?",
        },
      ],
    },
    curiosities: {
      heading: "Quatre passions, mille anecdotes",
      subheading:
        "Cliquez sur une discipline pour que l'assistante compose et prononce à voix haute un fun fact inédit.",
      promptHint: "Générer et écouter un fun fact",
      generatingLabel: "Recherche d'une anecdote…",
      disciplines: [
        {
          id: "history",
          title: "Histoire",
          subtitle: "Routes commerciales, traités oubliés et bascules d'empires.",
        },
        {
          id: "geopolitics",
          title: "Géopolitique",
          subtitle: "Détroits stratégiques, enclaves et alliances contemporaines.",
        },
        {
          id: "geography",
          title: "Géographie",
          subtitle: "Frontières insolites, reliefs extrêmes et confluences.",
        },
        {
          id: "astrophysics",
          title: "Astrophysique",
          subtitle: "Horizons des événements, échelles cosmiques et exoplanètes.",
        },
      ],
      domainNames: {
        history: "Histoire",
        geopolitics: "Géopolitique",
        geography: "Géographie",
        astrophysics: "Astrophysique",
      },
    },
    footer: {
      heading: "Entrer en contact avec Aloïs Lambert",
      subheading: "Disponible pour échanger en français, anglais, espagnol et tagalog.",
      emailLabel: "E-mail",
      phoneLabel: "Téléphone",
      linkedinLabel: "LinkedIn",
      cvLabel: "CV PDF",
      languagesSpoken: "Français · English · Español · Tagalog",
    },
    errors: {
      micDenied:
        "L'accès au microphone a été refusé. Vous pouvez autoriser le micro ou écrire votre question directement.",
      micUnsupported:
        "L'enregistrement audio n'est pas pris en charge par ce navigateur. Utilisez le champ texte.",
      generic: "Une erreur est survenue lors de la communication avec l'assistante.",
    },
  },
  en: {
    nav: {
      assistant: "Assistant",
      career: "Experience",
      curiosities: "Curiosities",
      contact: "Contact",
      playIntro: "Play Intro",
      stopAudio: "Stop Voice",
    },
    hero: {
      kicker: "Voice Assistant to Aloïs Lambert · Paris & Nanterre",
      title: "A poised voice for Aloïs Lambert’s journey and stories of the world.",
      subtitle:
        "I speak fluent French, English, Spanish, and Tagalog. Ask me aloud or in writing about Aloïs’s work at Ulys VINCI Autoroutes, SmartBack, or his NGO missions—and enjoy crisp fun facts from history, geopolitics, geography, and astrophysics along the way.",
      introSpokenText:
        "Hello and welcome. I am Aloïs Lambert’s voice assistant. I speak fluent French, English, Spanish, and Tagalog. Feel free to ask me about his international journey across the Middle East, Southeast Asia, Africa, Colombia, and Paris—or ask me for a surprising fun fact in history, geopolitics, geography, or astrophysics.",
      promptsHeading: "Suggested prompts",
      prompts: [
        "What does Aloïs do as Key Account Executive at Ulys VINCI Autoroutes?",
        "Tell me about his logistics impact at SmartBack in Paris.",
        "How did his humanitarian missions in Colombia and Cambodia shape him?",
        "Share an intriguing fun fact from astrophysics or geopolitics.",
      ],
    },
    console: {
      assistantName: "Aloïs Voice",
      voiceLabel: "Professional female voice · 4 languages",
      statusIdle: "Ready to listen",
      statusListening: "Listening…",
      statusTranscribing: "Transcribing your voice…",
      statusThinking: "Composing reply…",
      statusSpeaking: "Speaking",
      autoVoiceOn: "Voice reply enabled",
      autoVoiceOff: "Text-only mode",
      micStart: "Speak",
      micStop: "Finish",
      inputPlaceholder: "Ask anything in English, French, Spanish, or Tagalog…",
      sendLabel: "Send",
      replayLabel: "Replay",
      initialGreeting:
        "Hello. I am Aloïs Lambert’s executive voice assistant. Would you like to explore his role at Ulys VINCI Autoroutes, his international background, or hear a surprising fun fact about history or astrophysics?",
      funFactTagPrefix: "Fun fact",
    },
    career: {
      heading: "Experience & Background",
      subheading:
        "Franco-Filipino and raised across the Middle East, Southeast Asia, and Africa, Aloïs bridges business engineering, circular logistics, and international field communication.",
      downloadCv: "View full résumé (PDF)",
      askAboutRole: "Hear this chapter",
      educationHeading: "Education",
      educationItems: [
        {
          school: "ESCE International Business School — Paris",
          program: "Master 2 in Business Engineering (Ingénierie d'Affaires)",
          period: "2022 – 2027",
        },
        {
          school: "IPAM",
          program: "Marketing Program",
          period: "Jan 2024 – May 2024",
        },
      ],
      experiences: [
        {
          id: "ulys",
          organization: "Ulys — VINCI Autoroutes",
          role: "Key Account Sales Executive",
          period: "Sept 2026 – Present",
          location: "Nanterre, Île-de-France",
          summary:
            "Growing B2B client portfolios across mobility services: electronic tolling, parking networks, and EV charging infrastructure.",
          highlights: [
            "Full sales cycle: prospecting, qualification, negotiation, closing",
            "Salesforce CRM optimization and commercial reporting",
            "Cross-functional alignment with Go-to-Market, support, and logistics",
          ],
          promptQuestion:
            "Walk me through Aloïs’s current role at Ulys VINCI Autoroutes.",
        },
        {
          id: "smartback",
          organization: "SmartBack",
          role: "Logistics Manager",
          period: "Aug 2025 – Aug 2026",
          location: "Paris, France",
          summary:
            "Parisian circular-economy startup focused on reverse logistics for furniture and bedding, giving products a local second life.",
          highlights: [
            "Orchestrated 70+ local transports weekly across 6 regions",
            "Transport cost analysis achieving +30% margin improvement",
            "Contributed to a network of 750+ second-life partners",
          ],
          promptQuestion:
            "How did Aloïs improve logistics and margins at SmartBack?",
        },
        {
          id: "acf",
          organization: "Acción contra el Hambre Colombia",
          role: "Communications Assistant",
          period: "Aug 2024 – Dec 2024",
          location: "Bogotá, Colombia",
          summary:
            "Five-month NGO mission inside a 298-person team combating hunger and malnutrition in a complex geopolitical setting.",
          highlights: [
            "Radio spots, preventive health jingles, strategic maps, and brochures",
            "Produced 22 videos (1–20 min) on Nikon D7000 and Sony Alpha",
            "Field missions and direct outreach with beneficiaries",
          ],
          promptQuestion:
            "Tell me about Aloïs’s humanitarian communications work in Bogotá.",
        },
        {
          id: "geres",
          organization: "Geres Cambodia",
          role: "Communications Lead",
          period: "Jul 2023 – Aug 2023",
          location: "Phnom Penh, Cambodia",
          summary:
            "Stepped up autonomously to manage visibility for an 8-person climate-solidarity NGO team.",
          highlights: [
            "Designed project sheets, posters, kakémonos, and logos",
            "Filmed project videos showcasing climate initiatives",
          ],
          promptQuestion:
            "How did Aloïs take on the Communications Lead role in Cambodia?",
        },
      ],
    },
    curiosities: {
      heading: "Four Passions, Endless Curiosities",
      subheading:
        "Select any discipline to hear a freshly crafted, spoken fun fact in your chosen language.",
      promptHint: "Generate and listen to a fun fact",
      generatingLabel: "Retrieving a curiosity…",
      disciplines: [
        {
          id: "history",
          title: "History",
          subtitle: "Trade routes, forgotten treaties, and turning points.",
        },
        {
          id: "geopolitics",
          title: "Geopolitics",
          subtitle: "Strategic straits, borders, and shifting alliances.",
        },
        {
          id: "geography",
          title: "Geography",
          subtitle: "Unusual borders, extreme elevations, and river confluences.",
        },
        {
          id: "astrophysics",
          title: "Astrophysics",
          subtitle: "Event horizons, cosmic scales, and distant worlds.",
        },
      ],
      domainNames: {
        history: "History",
        geopolitics: "Geopolitics",
        geography: "Geography",
        astrophysics: "Astrophysics",
      },
    },
    footer: {
      heading: "Connect with Aloïs Lambert",
      subheading: "Available in French, English, Spanish, and Tagalog.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      linkedinLabel: "LinkedIn",
      cvLabel: "PDF Résumé",
      languagesSpoken: "Français · English · Español · Tagalog",
    },
    errors: {
      micDenied:
        "Microphone access was denied. Please allow microphone permission or type your question below.",
      micUnsupported:
        "Audio recording is not supported in this browser. Please use the text input.",
      generic: "Something went wrong while communicating with the assistant.",
    },
  },
  es: {
    nav: {
      assistant: "Asistente",
      career: "Trayectoria",
      curiosities: "Curiosidades",
      contact: "Contacto",
      playIntro: "Escuchar intro",
      stopAudio: "Silenciar voz",
    },
    hero: {
      kicker: "Asistente de voz de Aloïs Lambert · París y Nanterre",
      title: "Una voz dedicada a la trayectoria de Aloïs Lambert y a las historias del mundo.",
      subtitle:
        "Hablo con fluidez francés, inglés, español y tagalo. Pregúntame por voz o por escrito sobre el trabajo de Aloïs en Ulys VINCI Autoroutes, SmartBack o sus misiones humanitarias—y disfruta de datos curiosos de historia, geopolítica, geografía y astrofísica.",
      introSpokenText:
        "Hola y bienvenido. Soy la asistente de voz de Aloïs Lambert. Hablo con fluidez francés, inglés, español y tagalo. Puedes preguntarme sobre su trayectoria entre Oriente Medio, el Sudeste Asiático, África, Colombia y París, o pedirme un dato curioso de historia, geopolítica, geografía o astrofísica.",
      promptsHeading: "Preguntas sugeridas",
      prompts: [
        "¿Qué hace Aloïs como ejecutivo de cuentas en Ulys VINCI Autoroutes?",
        "Cuéntame sobre su gestión logística en SmartBack en París.",
        "¿Cómo fue su experiencia humanitaria en Bogotá y Nom Pen?",
        "Compárteme un dato curioso de astrofísica o geopolítica.",
      ],
    },
    console: {
      assistantName: "Voz de Aloïs",
      voiceLabel: "Voz femenina profesional · 4 idiomas",
      statusIdle: "Lista para escuchar",
      statusListening: "Escuchando…",
      statusTranscribing: "Transcribiendo tu voz…",
      statusThinking: "Preparando respuesta…",
      statusSpeaking: "Hablando",
      autoVoiceOn: "Respuesta por voz activa",
      autoVoiceOff: "Modo solo texto",
      micStart: "Hablar",
      micStop: "Finalizar",
      inputPlaceholder: "Pregunta en español, francés, inglés o tagalo…",
      sendLabel: "Enviar",
      replayLabel: "Volver a oír",
      initialGreeting:
        "Hola. Soy la asistente de voz de Aloïs Lambert. ¿Te gustaría conocer su labor en Ulys VINCI Autoroutes, su recorrido internacional, o descubrir un dato curioso sobre historia o astrofísica?",
      funFactTagPrefix: "Dato curioso",
    },
    career: {
      heading: "Trayectoria y Experiencia",
      subheading:
        "Franco-filipino criado entre Oriente Medio, el Sudeste Asiático y África, Aloïs une ingeniería de negocios, logística circular y comunicación internacional.",
      downloadCv: "Ver currículum completo (PDF)",
      askAboutRole: "Escuchar este capítulo",
      educationHeading: "Formación académica",
      educationItems: [
        {
          school: "ESCE International Business School — París",
          program: "Máster 2 en Ingeniería de Negocios (Ingénierie d'Affaires)",
          period: "2022 – 2027",
        },
        {
          school: "IPAM",
          program: "Programa de Marketing",
          period: "Ene 2024 – May 2024",
        },
      ],
      experiences: [
        {
          id: "ulys",
          organization: "Ulys — VINCI Autoroutes",
          role: "Ejecutivo comercial de grandes cuentas",
          period: "Sept 2026 – Presente",
          location: "Nanterre, Île-de-France",
          summary:
            "Desarrollo de cartera B2B en servicios de movilidad: telepeaje, redes de aparcamiento y puntos de recarga eléctrica.",
          highlights: [
            "Ciclo completo de ventas: prospección, cualificación y cierre",
            "Optimización del CRM Salesforce y reporte comercial",
            "Colaboración con equipos de Go-to-Market, soporte y logística",
          ],
          promptQuestion:
            "Explícame el rol actual de Aloïs en Ulys VINCI Autoroutes.",
        },
        {
          id: "smartback",
          organization: "SmartBack",
          role: "Responsable de logística",
          period: "Ago 2025 – Ago 2026",
          location: "París, Francia",
          summary:
            "Startup parisina de logística inversa de mobiliario y descanso para dar una segunda vida local a los productos.",
          highlights: [
            "Coordinación de más de 70 transportes locales por semana en 6 regiones",
            "Análisis de costes con una mejora de +30 % en margen",
            "Contribución a una red de más de 750 socios de segunda vida",
          ],
          promptQuestion:
            "¿Cómo optimizó Aloïs la logística y los márgenes en SmartBack?",
        },
        {
          id: "acf",
          organization: "Acción contra el Hambre Colombia",
          role: "Asistente de comunicación",
          period: "Ago 2024 – Dic 2024",
          location: "Bogotá, Colombia",
          summary:
            "Prácticas de 5 meses en un equipo de 298 personas en la lucha contra el hambre dentro de un contexto geopolítico complejo.",
          highlights: [
            "Cuñas de radio, jingles preventivos, mapas estratégicos y folletos",
            "Producción de 22 vídeos (1 a 20 min) con Nikon D7000 y Sony Alpha",
            "Misiones sobre el terreno junto a las comunidades beneficiarias",
          ],
          promptQuestion:
            "Háblame de la misión humanitaria de Aloïs en Bogotá con Acción contra el Hambre.",
        },
        {
          id: "geres",
          organization: "Geres Cambodia",
          role: "Responsable de Comunicación",
          period: "Jul 2023 – Ago 2023",
          location: "Nom Pen, Camboya",
          summary:
            "Gestión autónoma de la visibilidad de una ONG ambiental de 8 personas dedicada a la solidaridad climática.",
          highlights: [
            "Diseño de fichas de proyectos, pósteres, kakemonos y logotipos",
            "Producción de vídeos sobre proyectos climáticos en curso",
          ],
          promptQuestion:
            "¿Cómo asumió Aloïs el puesto de Responsable de Comunicación en Camboya?",
        },
      ],
    },
    curiosities: {
      heading: "Cuatro pasiones, mil historias",
      subheading:
        "Pulsa una disciplina para que la asistente componga y narre en voz alta un dato curioso recién pensado.",
      promptHint: "Generar y escuchar dato curioso",
      generatingLabel: "Buscando una curiosidad…",
      disciplines: [
        {
          id: "history",
          title: "Historia",
          subtitle: "Rutas comerciales, tratados olvidados y giros imperiales.",
        },
        {
          id: "geopolitics",
          title: "Geopolítica",
          subtitle: "Estrechos estratégicos, fronteras y alianzas globales.",
        },
        {
          id: "geography",
          title: "Geografía",
          subtitle: "Fronteras singulares, altitudes extremas y confluencias.",
        },
        {
          id: "astrophysics",
          title: "Astrofísica",
          subtitle: "Horizontes de sucesos, escalas cósmicas y exoplanetas.",
        },
      ],
      domainNames: {
        history: "Historia",
        geopolitics: "Geopolítica",
        geography: "Geografía",
        astrophysics: "Astrofísica",
      },
    },
    footer: {
      heading: "Contactar con Aloïs Lambert",
      subheading: "Disponible en francés, inglés, español y tagalo.",
      emailLabel: "Correo",
      phoneLabel: "Teléfono",
      linkedinLabel: "LinkedIn",
      cvLabel: "CV en PDF",
      languagesSpoken: "Français · English · Español · Tagalog",
    },
    errors: {
      micDenied:
        "Se denegó el acceso al micrófono. Permite el permiso o escribe tu pregunta abajo.",
      micUnsupported:
        "Tu navegador no admite grabación de audio. Usa el campo de texto.",
      generic: "Ocurrió un error al comunicarse con la asistente.",
    },
  },
  tl: {
    nav: {
      assistant: "Asistente",
      career: "Karanasan",
      curiosities: "Kaalaman",
      contact: "Ugnayan",
      playIntro: "Pakinggan ang intro",
      stopAudio: "Itigil ang boses",
    },
    hero: {
      kicker: "Voice Assistant ni Aloïs Lambert · Paris at Nanterre",
      title: "Isang boses para sa paglalakbay ni Aloïs Lambert at sa mga kuwento ng mundo.",
      subtitle:
        "Matatas akong magsalita ng Pranses, Ingles, Espanyol, at Tagalog. Magtanong gamit ang boses o teksto tungkol sa trabaho ni Aloïs sa Ulys VINCI Autoroutes, SmartBack, o sa kanyang mga misyon—at makinig sa mga nakakawiling fun facts sa kasaysayan, geopolitika, heograpiya, at astropisika.",
      introSpokenText:
        "Magandang araw at maligayang pagdating. Ako ang voice assistant ni Aloïs Lambert. Matatas akong magsalita ng Pranses, Ingles, Espanyol, at Tagalog. Maaari kang magtanong tungkol sa kanyang karanasan mula Gitnang Silangan, Timog-Silangang Asya, Aprika, Colombia, at Paris—o humingi ng fun fact sa kasaysayan, geopolitika, heograpiya, o astropisika.",
      promptsHeading: "Mga mungkahing tanong",
      prompts: [
        "Ano ang ginagawa ni Aloïs sa Ulys VINCI Autoroutes?",
        "Ikuwento ang kanyang papel sa logistics sa SmartBack sa Paris.",
        "Ano ang natutunan niya sa Colombia at Cambodia?",
        "Magbahagi ng nakakamanghang fun fact sa astropisika o geopolitika.",
      ],
    },
    console: {
      assistantName: "Boses ni Aloïs",
      voiceLabel: "Propesyonal na boses ng babae · 4 na wika",
      statusIdle: "Handang makinig",
      statusListening: "Nakikinig…",
      statusTranscribing: "Isinusulat ang iyong boses…",
      statusThinking: "Nag-iisip ng sagot…",
      statusSpeaking: "Nagsasalita",
      autoVoiceOn: "May tugon na boses",
      autoVoiceOff: "Teksto lamang",
      micStart: "Magsalita",
      micStop: "Tapusin",
      inputPlaceholder: "Magtanong sa Tagalog, Pranses, Ingles, o Espanyol…",
      sendLabel: "Ipadala",
      replayLabel: "Pakinggan muli",
      initialGreeting:
        "Magandang araw. Ako ang voice assistant ni Aloïs Lambert. Nais mo bang alamin ang kanyang trabaho sa Ulys VINCI Autoroutes, ang kanyang internasyonal na karanasan, o makinig ng fun fact tungkol sa kasaysayan o astropisika?",
      funFactTagPrefix: "Fun fact",
    },
    career: {
      heading: "Karanasan at Pinagmulan",
      subheading:
        "Bilang isang Franco-Pilipino na lumaki sa Gitnang Silangan, Timog-Silangang Asya, at Aprika, pinagsasama ni Aloïs ang business engineering, circular logistics, at komunikasyon.",
      downloadCv: "Tingnan ang buong CV (PDF)",
      askAboutRole: "Pakinggan ang kabanatang ito",
      educationHeading: "Edukasyon",
      educationItems: [
        {
          school: "ESCE International Business School — Paris",
          program: "Master 2 sa Business Engineering (Ingénierie d'Affaires)",
          period: "2022 – 2027",
        },
        {
          school: "IPAM",
          program: "Programa sa Marketing",
          period: "Ene 2024 – May 2024",
        },
      ],
      experiences: [
        {
          id: "ulys",
          organization: "Ulys — VINCI Autoroutes",
          role: "Key Account Sales Executive",
          period: "Set 2026 – Kasalukuyan",
          location: "Nanterre, Île-de-France",
          summary:
            "Pagpapalago ng B2B portfolio sa mga serbisyo ng mobility: electronic tolling, parking networks, at EV charging stations.",
          highlights: [
            "Buong proseso ng pagbebenta: prospecting, qualification, at closing",
            "Pamamahala ng Salesforce CRM at commercial reporting",
            "Pakikipagtulungan sa Go-to-Market, support, at logistics teams",
          ],
          promptQuestion:
            "Ano ang kasalukuyang trabaho ni Aloïs sa Ulys VINCI Autoroutes?",
        },
        {
          id: "smartback",
          organization: "SmartBack",
          role: "Logistics Manager",
          period: "Ago 2025 – Ago 2026",
          location: "Paris, France",
          summary:
            "Startup sa Paris para sa reverse logistics ng muwebles at kama upang bigyan ng pangalawang buhay ang mga produkto.",
          highlights: [
            "Pamamahala ng mahigit 70 lokal na biyahe bawat linggo sa 6 na rehiyon",
            "Pagsusuri ng gastos na nagbunga ng +30% na dagdag sa kita",
            "Pagsuporta sa mahigit 750 second-life partners",
          ],
          promptQuestion:
            "Paano pinahusay ni Aloïs ang logistics sa SmartBack?",
        },
        {
          id: "acf",
          organization: "Acción contra el Hambre Colombia",
          role: "Communications Assistant",
          period: "Ago 2024 – Dis 2024",
          location: "Bogotá, Colombia",
          summary:
            "Limang buwang misyon sa isang 298-taong NGO team na lumalaban sa gutom sa gitna ng sensitibong geopolitikal na konteksto.",
          highlights: [
            "Mga patalastas sa radyo, jingles, strategic maps, at brochures",
            "Gumawa ng 22 video gamit ang Nikon D7000 at Sony Alpha",
            "Direktang field missions kasama ang mga benepisyaryo",
          ],
          promptQuestion:
            "Ikuwento ang misyon ni Aloïs sa Bogotá kasama ang Acción contra el Hambre.",
        },
        {
          id: "geres",
          organization: "Geres Cambodia",
          role: "Communications Lead",
          period: "Hul 2023 – Ago 2023",
          location: "Phnom Penh, Cambodia",
          summary:
            "Nagsariling namahala sa komunikasyon ng isang 8-taong environmental NGO para sa climate solidarity.",
          highlights: [
            "Gumawa ng project sheets, posters, kakémonos, at logos",
            "Mga video na nagpapakita ng mga proyektong pangkalikasan",
          ],
          promptQuestion:
            "Paano naging Communications Lead si Aloïs sa Cambodia?",
        },
      ],
    },
    curiosities: {
      heading: "Apat na Hilig, Walang Hanggang Kuwento",
      subheading:
        "Pumili ng paksa upang gumawa at magbasa nang malakas ang asistente ng bagong fun fact.",
      promptHint: "Gumawa at pakinggan ang fun fact",
      generatingLabel: "Naghahanap ng fun fact…",
      disciplines: [
        {
          id: "history",
          title: "Kasaysayan",
          subtitle: "Mga lumang ruta ng kalakalan at mahahalagang kasunduan.",
        },
        {
          id: "geopolitics",
          title: "Geopolitika",
          subtitle: "Mga estratehikong kipot, hangganan, at alyansa.",
        },
        {
          id: "geography",
          title: "Heograpiya",
          subtitle: "Mga kakaibang hangganan, matataas na lungsod, at ilog.",
        },
        {
          id: "astrophysics",
          title: "Astropisika",
          subtitle: "Black holes, lawak ng kalawakan, at mga planeta.",
        },
      ],
      domainNames: {
        history: "Kasaysayan",
        geopolitics: "Geopolitika",
        geography: "Heograpiya",
        astrophysics: "Astropisika",
      },
    },
    footer: {
      heading: "Makipag-ugnayan kay Aloïs Lambert",
      subheading: "Bukás sa pakikipag-usap sa Pranses, Ingles, Espanyol, at Tagalog.",
      emailLabel: "Email",
      phoneLabel: "Telepono",
      linkedinLabel: "LinkedIn",
      cvLabel: "PDF na CV",
      languagesSpoken: "Français · English · Español · Tagalog",
    },
    errors: {
      micDenied:
        "Hindi pinayagan ang mikropono. Pahintulutan ito o mag-type ng tanong sa ibaba.",
      micUnsupported:
        "Hindi sinusuportahan ng browser na ito ang audio recording. Gamitin ang text box.",
      generic: "Nagkaroon ng problema sa pakikipag-ugnayan sa asistente.",
    },
  },
};
