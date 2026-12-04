/* =====================================================================
   BEYOND THE NUMBERS — EPISODE DATA
   ---------------------------------------------------------------------
   This file is the single source of truth for every episode.
   The episode cards, topic tiles, filter bar, details modal and the
   bottom audio player are all generated from this list.

   To add audio:  drop "episode-N.mp3" into the /audio folder.
                  Nothing else needs to change. Duration fills in
                  automatically from the MP3's metadata.

   To edit text:  change the strings below. Keep the quotes and commas.

   To use a photo: put the file in /assets (e.g. assets/episode-1.jpg)
                   and change that episode's `image` value.
   ===================================================================== */

/* Topics, in display order. `id` is used for filtering and must match
   each episode's `topic` field. `gradient` names a CSS class (see the
   "Gradient fills" block in css/styles.css). */
window.TOPICS = [
  { id: "daily-life",  label: "Daily Life & Behavior",   icon: "drop",   gradient: "grad-teal"  },
  { id: "tools",       label: "Tools & Devices",         icon: "sensor", gradient: "grad-sky"   },
  { id: "ai",          label: "Artificial Intelligence", icon: "ai",     gradient: "grad-blue"  },
  { id: "privacy",     label: "Privacy & Data",          icon: "shield", gradient: "grad-coral" },
  { id: "access",      label: "Access & Equity",         icon: "people", gradient: "grad-mint"  },
  { id: "connection",  label: "Human Connection",        icon: "heart",  gradient: "grad-rose"  },
  { id: "future",      label: "Choosing Health Apps",    icon: "check",  gradient: "grad-violet" }
];

window.EPISODES = [
  {
    id: "episode-1",
    number: 1,
    host: "Sa Faumuina",
    title: "A Day with Digital Healthcare: How Digital Tools Impact Behavior",
    topic: "daily-life",
    description:
      "We follow a person living with diabetes through a full day of CGM alerts, app reminders, and data. How does constant feedback change habits, motivation, and stress?",
    longDescription:
      "From the first glucose reading in the morning to the last alert before bed, digital tools are a constant companion for many people managing diabetes. In this episode we walk through a typical day and look closely at how continuous feedback, notifications, and tracking shape daily behavior. When does real-time data build confidence and better habits, and when does it tip into alarm fatigue, anxiety, or burnout? We also ask where family, friends, peer communities, and care teams fit in, because technology works best when a human support system surrounds it.",
    keyQuestions: [
      "How do constant CGM alerts and app notifications affect motivation and stress?",
      "What does 'data burnout' look like, and how can people manage it?",
      "Which habits do digital reminders actually help build?",
      "Where does the human support system fit alongside the technology?"
    ],
    guests: [
      "Person living with Type 1 diabetes",
      "Certified Diabetes Educator",
      "Health psychologist"
    ],
    duration: "—:—",
    source: {
      authors: "Vallis, M., Ryan, H., Berard, L., Cosson, E., Kristensen, F. B., Levrat-Guillen, F., Naiditch, N., Rabasa-Lhoret, R., & Polonsky, W.",
      year: "2023",
      title: "How continuous glucose monitoring can motivate self-management: Can motivation follow behaviour?",
      journal: "Canadian Journal of Diabetes, 47(5), 435–444",
      url: "https://doi.org/10.1016/j.jcjd.2023.04.001"
    },
    audio: "audio/episode-1.m4a",
    image: "assets/episode-1.svg",
    transcript: ""
  },
  {
    id: "episode-2",
    number: 2,
    host: "Makayla Johnson",
    title: "Which Tools Actually Help?",
    topic: "tools",
    description:
      "Comparing a medication reminder, a glucose-monitoring device, and a telehealth visit. Which tools are useful, and what are their costs, benefits, and limitations?",
    longDescription:
      "This episode compares three tools people use to manage diabetes: a medication reminder app, a glucose-monitoring device, and a telehealth visit. We look at how each one helps with everyday diabetes management, what it costs, what it does well, and where it falls short. Finally, we ask which tools are most useful depending on a person's individual needs.",
    keyQuestions: [
      "Which tools are actually useful?",
      "What are the costs, benefits, and limitations of medication reminder apps, glucose-monitoring devices, and telehealth visits?",
      "How does each tool help with everyday diabetes management?",
      "Which tools are most useful depending on individual needs?"
    ],
    guests: [
      "Endocrinologist",
      "Certified Diabetes Educator",
      "Person living with Type 2 diabetes"
    ],
    duration: "—:—",
    source: {
      authors: "Maida, E., Caruso, P., Bonavita, S., Abbadessa, G., Miele, G., Longo, M., Scappaticcio, L., Ruocco, E., Trojsi, F., Esposito, K., Lavorgna, L., & Maiorino, M. I.",
      year: "2025",
      title: "Digital health in diabetes care: A narrative review from monitoring to the management of systemic and neurologic complications",
      journal: "Journal of Clinical Medicine, 14(12), Article 4240",
      url: "https://doi.org/10.3390/jcm14124240"
    },
    audio: "audio/episode-2.mp3",
    image: "assets/episode-2.svg",
    transcript: ""
  },
  {
    id: "episode-3",
    number: 3,
    host: "Kelsey Harper",
    title: "How Is AI Currently Being Used for Diabetes Management?",
    topic: "ai",
    description:
      "AI is already used in diabetes prediction, prevention, screening, diagnosis, and treatment, but it is still under construction. We weigh the positives of current AI use against its risks.",
    longDescription:
      "Artificial intelligence is already part of diabetes management, from prediction and prevention to screening, diagnosis, and treatment, but it is still under construction. In this discussion with a co-host, we look at the positives and the risks of current AI use: data quality control, poor technology design, privacy concerns, lack of clinical integration, and laws that are still being established. Throughout, we ask how to balance the benefits of AI with an awareness of its flaws.",
    keyQuestions: [
      "How is AI used today in diabetes prediction, prevention, screening, diagnosis, and treatment?",
      "What risks come with current AI use, from data quality to privacy?",
      "Why are clinical integration and related laws still a challenge?",
      "How can we balance the benefits of AI usage with being aware of its flaws?"
    ],
    guests: [
      "Endocrinologist",
      "Health informatics researcher",
      "Person using an automated insulin delivery system"
    ],
    duration: "—:—",
    source: {
      authors: "Guan, Z., Li, H., Liu, R., Cai, C., Liu, Y., Li, J., Wang, X., Huang, S., Wu, L., Liu, D., Yu, S., Wang, Z., Shu, J., Hou, X., Yang, X., Jia, W., & Sheng, B.",
      year: "2023",
      title: "Artificial intelligence in diabetes management: Advancements, opportunities, and challenges",
      journal: "Cell Reports Medicine, 4(10), Article 101213",
      url: "https://search.lib.asu.edu/permalink/01ASU_INST/1da5cgk/cdi_webofscience_primary_001102136800001"
    },
    audio: "audio/episode-3.mp3",
    image: "assets/episode-3.svg",
    transcript: ""
  },
  {
    id: "episode-4",
    number: 4,
    host: "Umme Rooman",
    title: "My Body, Whose Data?",
    topic: "privacy",
    description:
      "Personal health data, digital surveillance, informed consent, patient privacy, and bodily autonomy in diabetes management. Who controls the data your diabetes tools collect?",
    longDescription:
      "Through a hypothetical case of a patient using a diabetes management app, this episode explores personal health data, digital surveillance, informed consent, patient privacy, and bodily autonomy. A research-based discussion follows on how information is collected, stored, and shared through digital healthcare tools, closing with practical precautions. Humanizing AI requires respecting people's autonomy and control over their personal health information.",
    keyQuestions: [
      "Who controls personal health data?",
      "How is information collected, stored, and shared through digital healthcare tools?",
      "Does digital self-monitoring empower patients or create new forms of surveillance and responsibility?",
      "What practical precautions can patients take to protect their data?"
    ],
    guests: [
      "Health privacy and ethics specialist",
      "Clinical nurse",
      "Person living with Type 1 diabetes"
    ],
    duration: "—:—",
    source: [
      {
        authors: "Lupton, D.",
        year: "2016",
        title: "The quantified self: A sociology of self-tracking",
        publisher: "Polity Press",
        url: "https://search.worldcat.org/search?q=The+quantified+self+a+sociology+of+self-tracking+Lupton"
      },
      {
        authors: "World Health Organization",
        year: "2021",
        title: "Ethics and governance of artificial intelligence for health: WHO guidance",
        publisher: "World Health Organization",
        url: "https://www.who.int/publications/i/item/9789240029200"
      }
    ],
    audio: "audio/episode-4.mp3",
    image: "assets/episode-4.svg",
    transcript: ""
  },
  {
    id: "episode-5",
    number: 5,
    host: "Umme Rooman",
    title: "Who Gets Left Out?",
    topic: "access",
    description:
      "Intersectional inequalities in digital healthcare: gender, class, race, age, disability, caregiving responsibilities, limited internet access, and language barriers. Who benefits, and whose needs are overlooked?",
    longDescription:
      "Digital healthcare does not reach everyone equally. Using comparative hypothetical cases, this episode looks at intersectional inequalities shaped by gender, class, race, age, disability, caregiving responsibilities, limited internet access, and language barriers. A research-based intersectional feminist discussion follows, with practical recommendations for more inclusive digital healthcare. Humanizing AI begins with recognizing the humans that technology leaves behind.",
    keyQuestions: [
      "Who benefits from digital healthcare?",
      "Whose needs are overlooked?",
      "How do existing social inequalities shape access to digital technologies?",
      "How can gender bias and digital exclusion be addressed?"
    ],
    guests: [
      "Community health worker",
      "Certified Diabetes Educator",
      "Older adult managing Type 2 diabetes"
    ],
    duration: "—:—",
    source: [
      {
        authors: "Figueroa, C. A., Luo, T., Aguilera, A., & Lyles, C. R.",
        year: "2021",
        title: "The need for feminist intersectionality in digital health",
        journal: "The Lancet Digital Health, 3(8), e526–e533",
        url: "https://doi.org/10.1016/S2589-7500(21)00118-7"
      },
      {
        authors: "Ebekozien, O., Fantasia, K., Farrokhi, F., Sabharwal, A., & Kerr, D.",
        year: "2024",
        title: "Technology and health inequities in diabetes care: How do we widen access to underserved populations and utilize technology to improve outcomes for all?",
        journal: "Diabetes, Obesity and Metabolism, 26(Suppl. 1), 3–13",
        url: "https://doi.org/10.1111/dom.15470"
      }
    ],
    audio: "audio/episode-5.m4a",
    image: "assets/episode-5.svg",
    transcript: ""
  },
  {
    id: "episode-6",
    number: 6,
    host: "Heather Christensen",
    title: "What Technology Cannot Provide",
    topic: "connection",
    description:
      "Healthcare tools and technology enhance the quality and efficiency of healthcare; they do not provide it. Can technology replace human care?",
    longDescription:
      "In a conversation between specialists and healthcare practitioners, this episode asks whether technology can replace human care. Health apps can provide evidence-based content, accurate information, and security certifications, but they lack the cultural influences on trust formation, empathy, data interpretation, and care options that people bring. We explore how attachment between healthcare apps, patients, and healthcare professionals can be fostered through trust (competence, integrity, and benevolence) and through positive experiences and personalization. The bottom line: healthcare tools and technology enhance the quality and efficiency of healthcare; they do not provide it.",
    keyQuestions: [
      "Can technology replace human care?",
      "What do health apps provide, and what do they lack?",
      "How can trust between apps, patients, and healthcare professionals be built?",
      "Why do empathy, cultural context, and care options still depend on people?"
    ],
    guests: [
      "Primary care physician",
      "Certified Diabetes Educator",
      "Caregiver of a person with diabetes"
    ],
    duration: "—:—",
    source: {
      authors: "Chundamala, P. J.",
      year: "2026",
      title: "Connecting through credibility: Health care workers' trust towards health care apps",
      journal: "Genetics and Molecular Research, 25(8S), Article 40",
      url: "https://doi.org/10.4238/w95anz40"
    },
    audio: "audio/episode-6.mp3",
    image: "assets/episode-6.svg",
    transcript: ""
  },
  {
    id: "episode-7",
    number: 7,
    host: "Sarah Cote",
    title: "Before You Download a Diabetes App",
    topic: "future",
    description:
      "A five-question checklist for choosing digital diabetes tools: is the app trustworthy, accessible, affordable, private, and medically appropriate?",
    longDescription:
      "In a conversation between specialists and healthcare practitioners, this episode offers practical and ethical guidelines for choosing digital diabetes management tools, built around a five-question checklist: is the app trustworthy, accessible, affordable, private, and medically appropriate? We connect the checklist to research. A review of 14 studies using the Technology Acceptance Model found that usefulness and ease of use help explain whether people accept health apps, that trust and digital literacy also matter, and that app-related factors were the strongest predictors. A diabetes app only helps if people can use it and trust it enough to keep using it. As diabetes care becomes more technology based, we ask who gets left behind and what the risks are of relying on it.",
    keyQuestions: [
      "Is the diabetes app trustworthy, accessible, affordable, private, and medically appropriate?",
      "Why do usefulness and ease of use shape whether people keep using an app?",
      "How do trust and digital literacy affect who benefits from diabetes apps?",
      "Who gets left behind as diabetes care becomes more technology based?"
    ],
    guests: [
      "Biomedical engineering researcher",
      "Endocrinologist",
      "Person living with Type 1 diabetes"
    ],
    duration: "—:—",
    source: {
      authors: "Adnan, A., Irvine, R. E., Williams, A., Harris, M., & Antonacci, G.",
      year: "2025",
      title: "Improving acceptability of mHealth apps—The use of the Technology Acceptance Model to assess the acceptability of mHealth apps: Systematic review",
      journal: "Journal of Medical Internet Research, 27, e66432",
      url: "https://doi.org/10.2196/66432"
    },
    audio: "audio/episode-7.mp3",
    image: "assets/episode-7.svg",
    transcript: ""
  }
];

/* Series trailer, played by the "Listen to the Trailer" button at the top of
   the page. It uses the same bottom player but is not an episode card.
   To replace it, swap audio/trailer.m4a (or change the path below). */
window.TRAILER = {
  id: "trailer",
  title: "Official Trailer: Beyond the Numbers",
  audio: "audio/trailer.m4a",
  image: "assets/hero-1.svg",
  duration: "—:—"
};
