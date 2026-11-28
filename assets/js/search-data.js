// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-team",
          title: "team",
          description: "the people behind the research",
          section: "Navigation",
          handler: () => {
            window.location.href = "/team/";
          },
        },{id: "nav-research",
          title: "research",
          description: "research projects and software tools developed by the group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "research publications by Hrishikesh Terdalkar and Saṁbhāṣaṇa Research Group",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "courses offered at IIIT Hyderabad, BITS Pilani, and other institutions",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-annotation",
          title: "annotation",
          description: "open call for annotators — register your interest in research annotation and evaluation tasks.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/annotation/";
          },
        },{id: "nav-join-us",
          title: "join us",
          description: "interested in working with us?",
          section: "Navigation",
          handler: () => {
            window.location.href = "/join/";
          },
        },{id: "news-saṁbhāṣaṇa-research-group-established",
          title: 'Saṁbhāṣaṇa Research Group Established',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/group_creation/";
            },},{id: "news-graph-mining-with-llms-workshop",
          title: 'Graph Mining with LLMs Workshop',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/graph-mining-workshop/";
            },},{id: "news-hands-on-sessions-at-python-bootcamp",
          title: 'Hands-on Sessions at Python Bootcamp',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/python-bootcamp/";
            },},{id: "news-bhram-il-accepted-as-a-full-paper-at-bhasha-2025",
          title: 'BHRAM-IL Accepted as a Full Paper at BHASHA 2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/bhram-il-acceptance/";
            },},{id: "news-co-organized-bhasha-2025-workshop-ijcnlp-aacl-2025",
          title: 'Co-organized BHASHA 2025 Workshop @ IJCNLP/AACL 2025',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/bhasha-workshop/";
            },},{id: "news-welcome-new-phd-students",
          title: 'Welcome, New PhD Students!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/new-phd-students/";
            },},{id: "news-csa-talk-indian-language-processing",
          title: 'CSA Talk: Indian Language Processing',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/csa-talk/";
            },},{id: "news-talks-at-sttp-gujarat-engineering-college-rajkot",
          title: 'Talks at STTP, Gujarat Engineering College, Rajkot',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/rajkot-talks/";
            },},{id: "news-talk-at-india-ai-summit-2026-pre-summit",
          title: 'Talk at India AI Summit 2026 Pre-Summit',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/presummit_talk/";
            },},{id: "news-guest-lecture-by-prof-arnab-bhattacharya",
          title: 'Guest Lecture by Prof. Arnab Bhattacharya',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/guest_lecture/";
            },},{id: "news-invited-talk-at-iit-roorkee",
          title: 'Invited Talk at IIT Roorkee',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/iit-roorkee-talk/";
            },},{id: "news-group-website-is-live",
          title: 'Group Website is Live!',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/website-live/";
            },},{id: "news-received-anrf-pm-early-career-research-grant",
          title: 'Received ANRF PM Early Career Research Grant',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/anrf-pm-ecrg/";
            },},{id: "news-invited-panelist-at-summersaas-ai-hackathon-2026",
          title: 'Invited Panelist at SummerSaaS AI Hackathon 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/summersaas-panel-2026/";
            },},{id: "news-invited-talk-at-vsit-mumbai",
          title: 'Invited Talk at VSIT Mumbai',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/vsit-iks-talk/";
            },},{id: "news-resource-person-at-first-summer-school-on-sanskrit-computational-linguistics",
          title: 'Resource Person at First Summer School on Sanskrit Computational Linguistics',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/mahe-scl-2026/";
            },},{id: "news-moving-to-iiit-hyderabad",
          title: 'Moving to IIIT Hyderabad',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/upcoming-move-to-iiit-hyderabad/";
            },},{id: "news-joined-iiit-hyderabad-as-assistant-professor",
          title: 'Joined IIIT Hyderabad as Assistant Professor',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/iiit-hyderabad-joined/";
            },},{id: "news-invited-talk-at-anvaya-2026-c-dac-bengaluru",
          title: 'Invited Talk at ANVAYA 2026, C-DAC Bengaluru',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/anvaya-2026-invited-talk/";
            },},{id: "news-invited-talk-at-central-sanskrit-university-nashik",
          title: 'Invited Talk at Central Sanskrit University, Nashik',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/csu-nashik-talk/";
            },},{id: "news-invited-session-on-ayurveda-research-at-iiit-hyderabad",
          title: 'Invited Session on Ayurveda Research at IIIT Hyderabad',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/sdm-ayurveda-talk/";
            },},{id: "news-bharatgen-consortium-workshop-at-iit-bombay",
          title: 'BharatGen Consortium Workshop at IIT Bombay',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/bharatgen-consortium-workshop-2026/";
            },},{id: "news-talk-at-the-workshop-on-computation-in-the-indic-tradition-hariharapura",
          title: 'Talk at the Workshop on Computation in the Indic Tradition, Hariharapura',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/hariharapura-workshop-2026/";
            },},{id: "news-paper-accepted-at-bhasha-2026-icon-2026",
          title: 'Paper Accepted at BHASHA 2026 @ ICON 2026',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/bhasha-2026-data-augmentation-acceptance/";
            },},{id: "projects-trustworthy-and-explainable-llms-for-indian-languages",
          title: 'Trustworthy and Explainable LLMs for Indian Languages',
          description: "Funded by the ANRF PM Early Career Research Grant, this project develops trustworthy and explainable LLMs for Indian languages",
          section: "Projects",handler: () => {
              window.location.href = "/projects/anrf-pm-ecrg/";
            },},{id: "projects-antarlekhaka",
          title: 'Antarlekhaka',
          description: "A web-based tool for multi-task natural language annotation",
          section: "Projects",handler: () => {
              window.location.href = "/projects/antarlekhaka/";
            },},{id: "projects-hallucination-in-indian-languages",
          title: 'Hallucination in Indian Languages',
          description: "Benchmarking hallucination recognition and assessment across Indian languages (BHRAM-IL)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/bhram-il/";
            },},{id: "projects-agentic-graph-repair",
          title: 'Agentic Graph Repair',
          description: "LLM-driven agents for detecting and repairing inconsistencies in knowledge graphs",
          section: "Projects",handler: () => {
              window.location.href = "/projects/graph-repair/";
            },},{id: "projects-jñānasaṅgraha",
          title: 'Jñānasaṅgraha',
          description: "A collection of computational applications for Sanskrit",
          section: "Projects",handler: () => {
              window.location.href = "/projects/jnanasangraha/";
            },},{id: "projects-kg-grounded-qa-for-sanskrit",
          title: 'KG-Grounded QA for Sanskrit',
          description: "Natural language question answering over the Bhāvaprakāśanighaṇṭu knowledge graph, extending Saṅgrāhaka",
          section: "Projects",handler: () => {
              window.location.href = "/projects/kg-grounded-question-generation/";
            },},{id: "projects-natural-language-interface-for-knowledge-graph-querying",
          title: 'Natural Language Interface for Knowledge Graph Querying',
          description: "LLM-based querying interface for Sangrahaka and Neo4j knowledge graphs (Sem I 2025-26)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/kg-querying-interface/";
            },},{id: "projects-legal-graphrag",
          title: 'Legal GraphRAG',
          description: "Knowledge graph construction and GraphRAG querying over Right to Information Act documents",
          section: "Projects",handler: () => {
              window.location.href = "/projects/legal-graphrag/";
            },},{id: "projects-mathematical-reasoning-in-llms",
          title: 'Mathematical Reasoning in LLMs',
          description: "Investigating where and why LLMs fail at mathematical reasoning, and whether targeted interventions improve reliability.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/llm-math/";
            },},{id: "projects-multi-turn-llm-evaluation",
          title: 'Multi-turn LLM Evaluation',
          description: "Evaluating LLM consistency, instruction retention, and reasoning quality across multi-turn interactions.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/llm-multiturn/";
            },},{id: "projects-security-and-robustness-in-llms",
          title: 'Security and Robustness in LLMs',
          description: "Probing LLMs for susceptibility to prompt injection, jailbreaks, and instruction-following failures.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/llm-security/";
            },},{id: "projects-explainability",
          title: 'Explainability',
          description: "Understanding what attention heads and layers causally contribute to LLM predictions",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mechanistic-interpretability/";
            },},{id: "projects-multimodal-graphrag",
          title: 'Multimodal GraphRAG',
          description: "Graph-based retrieval-augmented generation connecting visual and textual content",
          section: "Projects",handler: () => {
              window.location.href = "/projects/multimodal-graphrag/";
            },},{id: "projects-new-faculty-seed-grant",
          title: 'New Faculty Seed Grant',
          description: "Intramural seed grant from BITS Pilani supporting early-stage research at the Saṁbhāṣaṇa Research Group",
          section: "Projects",handler: () => {
              window.location.href = "/projects/nfsg/";
            },},{id: "projects-constrained-creative-generation",
          title: 'Constrained Creative Generation',
          description: "Computational generation of poetry in Indian languages",
          section: "Projects",handler: () => {
              window.location.href = "/projects/poetry-generation/";
            },},{id: "projects-domain-specific-knowledge-graph-construction",
          title: 'Domain-specific Knowledge Graph Construction',
          description: "Automated pipeline for constructing a legal knowledge graph from Right to Information Act documents (SEM 1, 2025–26)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/rti-kg/";
            },},{id: "projects-saṅgrāhaka",
          title: 'Saṅgrāhaka',
          description: "A web-based platform for annotating and querying knowledge graphs",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sangrahaka/";
            },},{id: "projects-sanskrit-nlp",
          title: 'Sanskrit NLP',
          description: "Language technologies for Sanskrit and classical Indian languages",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sanskrit-nlp/";
            },},{id: "projects-grammar-error-correction",
          title: 'Grammar Error Correction',
          description: "GEC and word generation for Tamil (IndicGEC / IndicWG shared tasks)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/tamil-gec/";
            },},{id: "projects-vaiyyākaraṇa",
          title: 'Vaiyyākaraṇa',
          description: "A Sanskrit grammar bot for Telegram",
          section: "Projects",handler: () => {
              window.location.href = "/projects/vaiyyakarana/";
            },},{id: "teachings-mechanistic-interpretability-of-language-models",
          title: 'Mechanistic Interpretability of Language Models',
          description: "A half-semester elective on probing, vocabulary lenses, causal interventions, sparse autoencoders, and circuit discovery, with an emphasis on Indian and multilingual language models.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cl3-412-mechanistic-interpretability/";
            },},{id: "teachings-information-retrieval",
          title: 'Information Retrieval',
          description: "A comprehensive course on the principles, algorithms, and systems used to retrieve relevant information at scale, spanning classical lexical models, neural retrieval, Knowledge Graphs, and RAG systems.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/cs-f469-information-retrieval/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%72%69%73%68%69%6B%65%73%68%72%74@%69%69%69%74.%61%63.%69%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/sambhashana", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=k9aGwEgAAAAJ&hl=en", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
