import type { ProjectItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sentinel-v4',
    number: '01',
    title: 'SENTINEL V4',
    category: 'AI / ML / EDGE AI / PRIVACY-PRESERVING ARCHITECTURE',
    status: 'Ongoing R&D',
    statusTone: 'research',
    shortDescription:
      'An ongoing Python-based machine learning and privacy-oriented decision-support architecture integrating anomaly detection, split-conformal calibration, model integration and an Android application.',
    cardTech: ['Python', 'FastAPI', 'Isolation Forest', 'Split-Conformal', 'SQLCipher'],
    visualType: 'sentinel',
    githubUrl: 'https://github.com/AmbitiousAnant/SENTINEL',
    liveUrl: 'https://sentinelm.netlify.app',
    liveLabel: 'Live Preview',
    detail: {
      overview:
        'SENTINEL V4 is an ongoing Python-based edge AI and privacy-preserving decision-support architecture designed to explore proactive, local-first behavioral anomaly scoring and calibrated crisis-intake triage without cloud telemetry exposure.',
      problemAndMotivation:
        'Conventional digital wellbeing and triage tools depend on continuous cloud transmission or long cold-start baselines, creating both privacy exposure and high drop-off friction during distress. SENTINEL explores whether modular on-device scoring, uncertainty calibration, and encrypted local persistence can work together locally.',
      architectureSummary:
        'A multi-stage Python inference pipeline combines a deterministic negation-aware crisis router, Isolation Forest anomaly scoring, rolling-baseline analysis, and split-conformal prediction intervals exposed through FastAPI endpoints and paired with a Next.js / Capacitor Android interface.',
      architectureNodes: [
        {
          step: '01',
          label: 'Crisis Router',
          detail: 'Negation-aware Trie & regex automaton separating acute risk from safe context',
        },
        {
          step: '02',
          label: 'Anomaly + Baseline',
          detail: 'Isolation Forest scoring paired with Gaussian rolling-baseline deviation',
        },
        {
          step: '03',
          label: 'Split-Conformal Gate',
          detail: 'Disagreement damping + finite-sample uncertainty interval calibration',
        },
        {
          step: '04',
          label: 'Encrypted Client',
          detail: 'FastAPI endpoints, Next.js UI, Capacitor Android build & SQLCipher vault',
        },
      ],
      technologyStack: [
        {
          group: 'Core ML & Edge AI',
          items: ['Python', 'Isolation Forest', 'Split-Conformal Calibration', 'TensorFlow Lite', 'MobileBERT'],
        },
        {
          group: 'Backend & Security',
          items: ['FastAPI', 'SQLCipher', 'REST APIs'],
        },
        {
          group: 'Client Surface',
          items: ['Next.js', 'Capacitor'],
        },
      ],
      implementationAndContribution: {
        isCollaborative: false,
        implemented: [
          'Modular Python ML pipeline spanning crisis routing, Isolation Forest anomaly scoring, and rolling-baseline analysis.',
          'Split-conformal calibration module producing bounded prediction intervals.',
          'FastAPI scoring, alert, and dashboard endpoints (/api/scorer, /api/data, /api/alerts, /api/dashboard).',
          'Next.js web interface and Capacitor Android client wrapper with encrypted SQLCipher local storage architecture.',
        ],
        underDevelopment: [
          'Ongoing RAG grounding and guardrail integration for structured contextual responses.',
          'Expanded real-world validation beyond initial synthetic Stage 0 testing.',
        ],
      },
      resultsAndEvaluation: {
        headline: '90% empirical coverage against a 90% nominal target (Stage 0 Synthetic Cohort)',
        disclaimer:
          'Important: This is a limited synthetic Stage 0 evaluation proving calibration behavior on generated data — NOT real-world clinical validation or diagnostic model accuracy.',
        metrics: [
          {
            label: 'Conformal Coverage',
            value: '90.0%',
            note: 'Observed vs. 90% nominal target on a synthetic behavioral cohort (Stage 0)',
          },
          {
            label: 'Architecture Mode',
            value: 'Local-First',
            note: 'Encrypted local storage with SQLCipher and FastAPI scoring endpoints',
          },
          {
            label: 'Project Stage',
            value: 'Ongoing R&D',
            note: 'RAG grounding and safety guardrails actively under development',
          },
        ],
      },
    },
  },
  {
    id: 'print-studio',
    number: '02',
    title: 'PRINT STUDIO',
    category: 'FULL-STACK PRODUCT / WEB APPLICATION',
    status: 'Live Product',
    statusTone: 'live',
    shortDescription:
      'A campus stationery and printing platform built to simplify stationery discovery and print-order workflows.',
    cardTech: ['React.js', 'Tailwind CSS', 'Supabase', 'Vercel'],
    visualType: 'print-studio',
    githubUrl: 'https://github.com/AmbitiousAnant/print-project',
    liveUrl: 'https://print-ecru-ten.vercel.app',
    liveLabel: 'Live Demo',
    detail: {
      overview:
        'Print Studio is a deployed full-stack campus commerce and document printing web application built to streamline stationery discovery, print-job configuration, and hand-to-hand campus order fulfillment.',
      problemAndMotivation:
        'Students on campus routinely lose time standing in crowded queues for assignment prints or hunting for essential academic supplies like scientific calculators and registers during submission weeks. Print Studio replaces manual queue friction with a structured online ordering workflow.',
      architectureSummary:
        'A React.js storefront and print-configuration client connects directly to Supabase PostgreSQL tables with Row-Level Security policies for order ingestion, cart state management, order tracking, and admin status transitions.',
      architectureNodes: [
        {
          step: '01',
          label: 'Storefront Discovery',
          detail: 'Dedicated catalog routes for calculators, registers, and campus essentials',
        },
        {
          step: '02',
          label: 'Print Configurator',
          detail: 'Dynamic page/copy calculation for B&W, color, single/double-sided jobs',
        },
        {
          step: '03',
          label: 'Supabase SQL & RLS',
          detail: 'PostgreSQL orders schema with public insert and authenticated admin policies',
        },
        {
          step: '04',
          label: 'Order Tracking & Admin',
          detail: 'Lifecycle state tracking across Pending, Printed, and Completed stages',
        },
      ],
      technologyStack: [
        {
          group: 'Frontend',
          items: ['React.js', 'Tailwind CSS', 'React Router'],
        },
        {
          group: 'Backend & Database',
          items: ['Supabase', 'SQL (PostgreSQL + RLS)'],
        },
        {
          group: 'Deployment',
          items: ['Vercel'],
        },
      ],
      implementationAndContribution: {
        isCollaborative: true,
        attributionNote:
          'Co-founded with Sribendu Prasad Muduli (Business & Logistics). Anant Thakkur architected and developed the React frontend, Supabase SQL schemas, ordering pipeline, and Vercel deployment.',
        implemented: [
          'Built React.js storefront routes (/print, /calculators, /registers, /cart, /track, /admin) with responsive Tailwind CSS styling.',
          'Implemented dynamic pricing logic for B&W and color printing workflows with validation and cart state.',
          'Designed Supabase SQL schemas and Row-Level Security policies governing order creation and authenticated admin updates.',
          'Deployed production application on Vercel for live campus student usage.',
        ],
      },
      resultsAndEvaluation: {
        headline: 'Serving 300+ ABESEC students (candidate-reported metric)',
        disclaimer:
          'Usage metric reflects the candidate-reported student adoption figure on the ABES Engineering College campus.',
        metrics: [
          {
            label: 'Reported Campus Reach',
            value: '300+ Students',
            note: 'Serving ABESEC students (candidate-reported metric)',
          },
          {
            label: 'Core Workflow',
            value: 'End-to-End',
            note: 'Catalog discovery, print job configuration, cart, and order tracking',
          },
          {
            label: 'Deployment',
            value: 'Production',
            note: 'Live on Vercel backed by Supabase PostgreSQL',
          },
        ],
      },
    },
  },
  {
    id: 'trinetra',
    number: '03',
    title: 'TRINETRA',
    category: 'AI CYBERSECURITY / DIGITAL FORENSICS',
    status: '1st Place — BharatCode Build League 2026',
    statusTone: 'award',
    shortDescription:
      'A collaborative AI cybersecurity platform integrating deterministic security checks, API workflows and AI orchestration for phishing, online fraud and synthetic media forensics.',
    cardTech: ['Next.js', 'TypeScript', 'AI Harness', 'Web Crypto', 'Forensics'],
    visualType: 'trinetra',
    githubUrl: 'https://github.com/SRIBENDUPRASADMUDULI/Trinetra',
    liveUrl: 'https://trinetra-eight-sigma.vercel.app',
    liveLabel: 'Live Demo',
    detail: {
      overview:
        'TRINETRA (CyberShield Bharat) is a collaborative multi-module AI cybersecurity and digital forensics platform combining deterministic cryptographic verification, phishing/fraud checks, statutory reporting workflows, and stateless AI model orchestration.',
      problemAndMotivation:
        'Security workflows often struggle with unguarded LLM calls leaking PII, brittle single-model inference, and lack of alignment with Indian statutory reporting structures such as BNS 2023, BSA 2023, and DPDP 2023.',
      architectureSummary:
        'A Next.js App Router platform wrapped around a deterministic AI Harness control plane that executes pre-flight PII scrubbing and injection checks before routing stateless requests across primary/fallback models with live telemetry capture.',
      architectureNodes: [
        {
          step: '01',
          label: 'Deterministic Checks',
          detail: 'Pre-flight input sanitization, PII scrubbing, SHA-256 & lexical heuristics',
        },
        {
          step: '02',
          label: 'AI Harness Routing',
          detail: 'Stateless multi-model routing with automated failover and telemetry IDs',
        },
        {
          step: '03',
          label: 'Threat & XAI Modules',
          detail: 'Phishing/URL analysis, DevSec policy auditing, and deepfake forensics',
        },
        {
          step: '04',
          label: 'Statutory Reporting',
          detail: 'BSA 2023 §63 SHA-256 certificate export and BNS 2023 incident workflows',
        },
      ],
      technologyStack: [
        {
          group: 'Application & UI',
          items: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        },
        {
          group: 'AI Orchestration',
          items: ['AI Harness Control Plane', 'Multi-Model Routing', 'Guardrails'],
        },
        {
          group: 'Security & Forensics',
          items: ['REST APIs', 'Web Crypto SHA-256', 'Telemetry Diagnostics'],
        },
      ],
      implementationAndContribution: {
        isCollaborative: true,
        attributionNote:
          'Collaborative team project (led by Sribendu Prasad Muduli alongside teammates). Anant Thakkur does NOT claim sole development of the platform; his documented Git contributions focus on the BharatCode AI Harness integration and console UI upgrades.',
        implemented: [
          'Authored AI Harness orchestration layer (src/lib/ai-harness.ts) implementing pre-flight input sanitization, PII redaction, and multi-model failover routing.',
          'Built /api/ai/telemetry and /api/ai/test endpoints and integrated live diagnostics into AIHarnessBar.',
          'Implemented CommandPalette navigation and shell/UI upgrades across the dashboard, incident, and academy routes.',
        ],
      },
      resultsAndEvaluation: {
        headline: '1st Place — BharatCode Build League 2026 (145/175 pts · 100/100 Community Score)',
        disclaimer:
          'Award and score reflect team evaluation at BharatCode Build League 2026 for the collaborative TRINETRA platform.',
        metrics: [
          {
            label: 'Total Score',
            value: '145 / 175',
            note: '1st Place overall at BharatCode Build League 2026',
          },
          {
            label: 'Community Score',
            value: '100 / 100',
            note: 'Full community evaluation score across peer & judge review',
          },
          {
            label: 'Personal Scope',
            value: 'AI Harness & UI',
            note: 'Documented PRs for ai-harness.ts, telemetry APIs, CommandPalette & shell UI',
          },
        ],
      },
    },
  },
  {
    id: 'stage0-research',
    number: '04',
    title: 'STAGE-0 RESEARCH',
    category: 'EMPIRICAL SAFETY / CONFORMAL & PHQ-9 RESEARCH',
    status: 'Research Archive',
    statusTone: 'paper',
    shortDescription:
      'Companion research repository housing the Sentinel V1–V4 papers, reproducible Stage 0 conformal validation scripts, StudentLife PHQ-9 checks, and zero-egress audit checklists.',
    cardTech: ['Python', 'Split-Conformal', 'StudentLife', 'PHQ-9', 'Zero-Egress'],
    visualType: 'research',
    githubUrl:
      'https://github.com/AmbitiousAnant/RESEARCH-MENTAL-HEALTH-EVALUATOR-AND-RETALIATION-MODEL',
    detail: {
      overview:
        'A transparent research and validation archive supporting the SENTINEL architecture through iterative technical drafts (V1–V4) and a Stage 0 starter kit explicitly separating verified real-data findings from synthetic baselines.',
      problemAndMotivation:
        'Early ML safety prototypes frequently blur synthetic benchmarks with clinical validity. This repository documents strict data-provenance boundaries, non-commercial licensing constraints, and reproducible statistical checks prior to any real-world deployment.',
      architectureSummary:
        'Organized into three validation tracks: real StudentLife PHQ-9 correlation analysis, synthetic split-conformal coverage verification, and multi-turn conversational safety evaluation paired with a zero-egress network audit checklist.',
      architectureNodes: [
        {
          step: '01',
          label: 'Real Survey Check',
          detail: 'PHQ-9 & sleep-quality correlation on Dartmouth StudentLife (n=46)',
        },
        {
          step: '02',
          label: 'Conformal Validation',
          detail: 'Split-conformal coverage script verified across 1,200 synthetic records',
        },
        {
          step: '03',
          label: 'Multi-Turn Eval',
          detail: '24-case multi-turn synthetic EMA evaluation harness against keyword baseline',
        },
        {
          step: '04',
          label: 'Zero-Egress Audit',
          detail: 'On-device network isolation & data provenance checklist before deployment',
        },
      ],
      technologyStack: [
        {
          group: 'Validation & Analysis',
          items: ['Python', 'EDA', 'Split-Conformal Calibration'],
        },
        {
          group: 'Datasets & Protocols',
          items: ['StudentLife Fixtures', 'PHQ-9 / PSQI', 'Zero-Egress Audit'],
        },
      ],
      implementationAndContribution: {
        isCollaborative: false,
        implemented: [
          'Authored Sentinel V1–V4 architectural research drafts and design refinement notes.',
          'Implemented real StudentLife ingestion and PHQ-9/sleep-quality correlation scripts (n=46) reporting non-significant trends honestly without p-hacking.',
          'Built 1,200-record synthetic split-conformal validation harness achieving 90.0% empirical coverage vs. 90% nominal target.',
          'Constructed 24-case multi-turn synthetic evaluation harness and zero-egress verification checklist.',
        ],
      },
      resultsAndEvaluation: {
        headline: 'Honest separation between n=46 real survey trends and synthetic Stage 0 harnesses',
        disclaimer:
          'All Stage 0 scripts explicitly label synthetic vs. real-data provenance; the n=46 sleep-quality correlation (r=-0.263, p=0.077) is honestly documented as a modest trend rather than statistically significant at p<0.05.',
        metrics: [
          {
            label: 'Real PHQ-9 Cohort',
            value: 'n = 46',
            note: 'Sleep quality vs. PHQ-9 trend r=-0.263 (p=0.077), StudentLife survey',
          },
          {
            label: 'Synthetic Conformal',
            value: '90.0% Cov.',
            note: '1,200 generated records matching 90% nominal split-conformal target',
          },
          {
            label: 'Multi-Turn Harness',
            value: '24 Cases',
            note: 'Structured multi-turn synthetic evaluation & zero-egress checklist',
          },
        ],
      },
    },
  },
];
