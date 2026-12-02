/**
 * Central Portfolio Data Configuration
 * ------------------------------------
 * Update bio copy, skills, projects, gallery images, and social links here.
 * Place local images in `public/images/` and your PDF in `public/resume/Sayanth_NK_Resume.pdf`.
 */

export const portfolioData = {
  masthead: {
    title: 'Sayanth NK',
    editionLeft: 'Special Edition',
    editionCenter: 'Data Science, AI & Visual Arts',
    editionRight: 'Bengaluru, India',
    resumeUrl: '/resume/Sayanth_NK_AI_ML_Engineer_Resume.pdf',
    resumeFileName: 'Sayanth_NK_AI_ML_Engineer_Resume.pdf',
    navigation: [
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Contact', href: '#contact' },
    ],
  },

  heroAbout: {
    headline: 'ABOUT ME',
    subhead: 'Data, Code & Frames — A Dual Practice in Applied AI and Visual Storytelling',
    centerpiece: {
      src: '/images/hero-portrait.jpg',
      alt: 'Self-portrait beneath dark trees at dusk',
      captionLeft: 'FIG. 00 — SOLITUDE BENEATH THE TREES',
      captionRight: 'Self-Portrait / Dusk',
    },
    pullQuote: '“A MIND FORGED IN COLD LOGIC; AN EYE DEVOTED TO ETERNAL BEAUTY.”',
    bioParagraphs: [
      {
        text: 'Allow me to introduce myself. I am Sayanth NK—a scholar of computation, forged at Yenepoya University in Mangalore, and now a practitioner of Data Science and Artificial Intelligence residing in Bengaluru. My craft is one of order and dominion: I architect machine learning pipelines, conjure local and cloud-bound language models, and distill chaotic, unruly datasets into instruments of absolute clarity.',
        hasDropCap: true,
      },
      {
        text: 'Be it dissecting the hidden minds of language models, bending local Ollama instances to automate the written word of code, or fashioning unyielding algorithms to expose financial deceit, I approach the digital realm with relentless curiosity and ruthless discipline. Nothing is left to chance; every model and query is sculpted with purpose.',
        hasDropCap: false,
      },
      {
        textBeforeHandle:
          'Yet, when the terminal falls silent, I turn to an older, quieter obsession—the lens. Beneath the moniker ',
        handle: '@pixels.zelarq',
        textAfterHandle:
          ', I capture brooding streets, stark architectural shadows, haunting portraits, and minimalist brand emblems. After all, both science and art demand the very same gift: the patience to see what others overlook, and the will to immortalize it.',
        hasDropCap: false,
      },
    ],
    quickLinks: [
      { label: 'Read Tech Dispatches →', href: '#projects' },
      { label: 'Open Visual Archive →', href: '#gallery' },
    ],
    plateOne: {
      src: '/images/about-1.jpg',
      alt: 'Standing beneath a vintage globe chandelier looking out over a stone balustrade',
      caption: 'PLATE I — UNDER WARM BRASS LIGHT, A QUIET GAZE BEYOND',
    },
    secondaryCopy:
      'Do not mistake this dual nature for a divided house; it is a singular, unbroken design. Data science sharpens my eye for symmetry, proportion, and truth amid the noise, whilst photography and design serve as a reminder that even the grandest machines exist to move the human spirit. From Python scripts and retrieval pipelines to monochrome street frames, I seek only two things: enduring utility, and undeniable artistry.',
    editionNotesTitle: 'EDITION NOTES',
    editionNotesBody:
      'Vol. IV — Bengaluru Dispatch. Open to Data Science, AI Engineering & Creative Collaborations.',
    plateTwo: {
      src: '/images/about-2.jpg',
      alt: 'Portrait in pinstripe shirt and sunglasses leaning against a white rail',
      caption: 'PLATE II — POISE IN PINSTRIPE & OVERCAST CALM',
    },
  },

  technicalIndex: {
    sectionLabel: 'Section II · Capabilities & Craft',
    headline: 'THE TECHNICAL INDEX',
    columns: [
      {
        number: '01',
        title: 'Core & Languages',
        items: [
          { name: 'Python', tag: 'Primary' },
          { name: 'SQL', tag: 'Querying' },
          { name: 'MySQL', tag: 'RDBMS' },
          { name: 'Git', tag: 'Versioning' },
          { name: 'Bash', tag: 'Shell / CLI' },
        ],
      },
      {
        number: '02',
        title: 'Data Science & AI',
        items: [
          { name: 'Pandas & NumPy', tag: 'Data Ops' },
          { name: 'Scikit-Learn', tag: 'ML Models' },
          { name: 'LangChain', tag: 'LCEL / Agents' },
          { name: 'OpenCV', tag: 'Vision' },
          { name: 'RAG & LLMs', tag: 'GenAI' },
        ],
      },
      {
        number: '03',
        title: 'Analytics & Viz',
        items: [
          { name: 'Power BI', tag: 'Dashboards' },
          { name: 'Tableau', tag: 'BI Stories' },
          { name: 'Streamlit', tag: 'Data Apps' },
          { name: 'Matplotlib', tag: 'Plotting' },
          { name: 'Exploratory Data Analysis', tag: 'EDA' },
        ],
      },
      {
        number: '04',
        title: 'Visual & Creative',
        items: [
          { name: 'Photography', tag: 'Street / Art' },
          { name: 'Photo Editing', tag: 'Color & Tone' },
          { name: 'Videography', tag: 'Motion' },
          { name: 'Brand & Logo Design', tag: 'Identity' },
        ],
      },
    ],
  },

  featuredDispatches: {
    sectionLabel: 'Section III · Selected Engineering Works',
    headline: 'FEATURED DISPATCHES',
    archiveUrl: 'https://github.com/Zelarq',
    archiveLabel: 'GitHub Archive (@Zelarq)',
    projects: [
      {
        dispatchNo: 'DISPATCH NO. 01',
        category: 'Interpretability & AI',
        title: 'The LLM Truth-Probe',
        summary:
          'An interactive Streamlit application applying mechanistic interpretability techniques to inspect internal activation patterns and surface factual inconsistencies inside language model responses.',
        tags: ['Streamlit', 'Mechanistic Interpretability', 'Python'],
        url: 'https://github.com/Zelarq',
      },
      {
        dispatchNo: 'DISPATCH NO. 02',
        category: 'Local AI Tooling',
        title: 'Local Repo-Doc CLI',
        summary:
          'A privacy-first command-line tool that scans local Git repositories and drafts structured Markdown documentation using locally hosted Ollama models like Llama 3.2 without external API calls.',
        tags: ['Ollama', 'Llama 3.2', 'Python CLI', 'Markdown'],
        url: 'https://github.com/Zelarq',
      },
      {
        dispatchNo: 'DISPATCH NO. 03',
        category: 'Autonomous Pipelines',
        title: 'JobHunter AI Agent',
        summary:
          'An automated scouting workflow pairing custom Python web scrapers with LLM-based relevance scoring to curate and deliver high-fit entry-level data science openings on a daily schedule.',
        tags: ['Python Scrapers', 'LLM Filtering', 'Automated Pipeline'],
        url: 'https://github.com/Zelarq',
      },
      {
        dispatchNo: 'DISPATCH NO. 04',
        category: 'Retrieval-Augmented AI',
        title: 'Customer Support RAG Chatbot',
        summary:
          'A modular support assistant built with LangChain Expression Language (LCEL), multi-step prompt chaining, and persistent ChromaDB vector retrieval for accurate, grounded answers.',
        tags: ['LangChain LCEL', 'ChromaDB', 'Prompt Chaining'],
        url: 'https://github.com/Zelarq',
      },
      {
        dispatchNo: 'DISPATCH NO. 05',
        category: 'Machine Learning',
        title: 'Credit Card Fraud Detection',
        summary:
          'End-to-end imbalanced classification pipeline leveraging SMOTE oversampling, robust feature scaling, and precision-recall evaluation to catch rare fraudulent transactions reliably.',
        tags: ['Scikit-Learn', 'SMOTE', 'Imbalanced ML Pipeline'],
        url: 'https://github.com/Zelarq',
      },
      {
        dispatchNo: 'DISPATCH NO. 06',
        category: 'Business Intelligence',
        title: 'Data Analytics Portfolio',
        summary:
          'A curated collection of SQL analyses, exploratory notebooks, and executive Power BI & Tableau dashboards translating operational metrics into actionable business stories.',
        tags: ['Python', 'Power BI', 'Tableau', 'SQL'],
        url: 'https://github.com/Zelarq',
      },
    ],
  },

  visualArchive: {
    sectionLabel: 'Section IV · Original Photography',
    headline: 'THE VISUAL ARCHIVE',
    handleName: '@pixels.zelarq',
    handleUrl: 'https://instagram.com/pixels.zelarq',
    categories: ['All', 'Portraits', 'Architecture', 'Automotive', 'Culture & Still Life'],
    items: [
      {
        id: 1,
        fig: 'FIG. 01',
        title: 'Veiled in Silver Light',
        category: 'Portraits',
        caption: 'Threads of silver catch a quiet breath, where grace lingers half-seen in monochrome.',
        aspect: 'aspect-[4/5]',
        src: '/images/gallery-1.jpg',
      },
      {
        id: 2,
        fig: 'FIG. 02',
        title: 'Spokes of Precision',
        category: 'Automotive',
        caption: 'Forged alloy and a flash of gold—stillness coiled inside a machine built for velocity.',
        aspect: 'aspect-[4/3]',
        src: '/images/gallery-2.jpg',
      },
      {
        id: 3,
        fig: 'FIG. 03',
        title: 'The Weathered Kilns',
        category: 'Architecture',
        caption: 'A chorus of clay roofs and blackened brick, keeping time with wild grass and monsoon memory.',
        aspect: 'aspect-[3/4]',
        src: '/images/gallery-3.jpg',
      },
      {
        id: 4,
        fig: 'FIG. 04',
        title: 'Warmth Between Two Cups',
        category: 'Culture & Still Life',
        caption: 'Steam, cocoa, and quiet conversation—small rituals that slow an ordinary afternoon.',
        aspect: 'aspect-[3/4]',
        src: '/images/gallery-4.jpg',
      },
      {
        id: 5,
        fig: 'FIG. 05',
        title: 'Afternoon in Repose',
        category: 'Portraits',
        caption: 'A resting hand, an unguarded gaze, and soft shadows drifting across the stairwell.',
        aspect: 'aspect-[3/4]',
        src: '/images/gallery-5.jpg',
      },
      {
        id: 6,
        fig: 'FIG. 06',
        title: 'By the Sunlit Counter',
        category: 'Portraits',
        caption: 'Golden afternoon spills across worn timber, framing a quiet smile among potted greens.',
        aspect: 'aspect-[4/5]',
        src: '/images/gallery-6.jpg',
      },
      {
        id: 7,
        fig: 'FIG. 07',
        title: 'Sanctuary of Arches',
        category: 'Architecture',
        caption: 'Sunlight crosses latticed glass to rest on weathered pews, where centuries breathe in silence.',
        aspect: 'aspect-[4/5]',
        src: '/images/gallery-7.jpg',
      },
      {
        id: 8,
        fig: 'FIG. 08',
        title: 'Procession in Amber Dusk',
        category: 'Culture & Still Life',
        caption: 'Beneath gilded parasols and a setting sun, devotion rises in a sea of rhythm and gold.',
        aspect: 'aspect-[9/16]',
        src: '/images/gallery-8.jpg',
      },
      {
        id: 9,
        fig: 'FIG. 09',
        title: 'Through the Cabin Frame',
        category: 'Automotive',
        caption: 'Obsidian steel glimpsed from within—a study in reflections, shadow, and quiet menace.',
        aspect: 'aspect-[3/4]',
        src: '/images/gallery-9.jpg',
      },
    ],
  },

  contactInfo: {
    sectionLabel: 'Section V · Direct Wire & Directory',
    headline: 'CORRESPONDENCE & HANDLES',
    formHeading: 'Send a Telegram',
    formSubhead: 'For Data Science & AI opportunities, freelance analytics, or visual collaborations.',
    directoryHeading: 'Directory of Handles',
    directorySubhead: 'Direct channels across engineering & visual archives.',
    handles: [
      {
        title: 'LinkedIn',
        subtitle: 'Professional Profile · sayanth-nk',
        href: 'https://www.linkedin.com/in/sayanth-nk-1055bb312/',
      },
      {
        title: 'GitHub',
        subtitle: 'Repositories & Code · @Zelarq',
        href: 'https://github.com/Zelarq',
      },
      {
        title: 'Instagram — Visuals',
        subtitle: 'Photography & Art · @pixels.zelarq',
        href: 'https://instagram.com/pixels.zelarq',
      },
      {
        title: 'Instagram — Personal',
        subtitle: 'Life & Notes · @zelarq',
        href: 'https://instagram.com/zelarq',
      },
    ],
    bureauLocation: 'Bureau: Bengaluru, IN',
    timezone: 'IST (UTC+5:30)',
  },

  footerInfo: {
    copyright: 'Designed & Curated by Sayanth NK · All Rights Reserved',
    colophon: 'Set in UnifrakturMaguntia, Playfair Display & Libre Franklin — Printed Digitally in Bengaluru',
  },
};
