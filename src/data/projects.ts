import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "taskflow",
    title: "TaskFlow",
    subtitle: "Distributed Asynchronous Job Processing Engine",
    category: "Backend · Distributed Systems",
    status: "Completed",
    priority: 1,
    technologies: [
      "Go", "Gin", "PostgreSQL", "Redis", "Asynq", "Docker", "Kubernetes", "Helm",
    ],
    shortDescription:
      "Distributed background-job processing system built in Go that moves heavy tasks away from API routes and into independently managed workers.",
    description: [
      "TaskFlow is a distributed background-job processing system built in Go to handle long-running workloads asynchronously.",
      "The API accepts work and places jobs onto Redis-backed queues using Asynq. Dedicated workers then consume those jobs independently while PostgreSQL maintains persistent application state.",
      "The system explores asynchronous execution, concurrent worker processing, retries, delayed scheduling, failure handling, health probes, containerization and Kubernetes deployment. It is designed to explore what changes when a traditional request-response backend needs to process work asynchronously and reliably.",
    ],
    whyIBuiltIt:
      "I wanted to understand what happens beyond a traditional request-response backend. Instead of building another CRUD application, I wanted to work with queues, workers, concurrency, retries and failure handling — the parts of backend systems that become important when workloads can no longer be processed synchronously.",
    highlights: [
      "Asynchronous background jobs decoupled from request handling",
      "Redis-backed queue with Asynq",
      "Independent worker processes with concurrent execution",
      "Retry policies and delayed scheduling",
      "Failed-task handling",
      "Persistent application state in PostgreSQL",
      "Docker containerization and Kubernetes deployment with Helm",
      "Health probes and Kubernetes Deployment resources",
      "HPA auto-scaling from 2–5 replicas based on CPU load",
    ],
    architecture: {
      label: "Job flow",
      steps: [
        { label: "Client", detail: "submits HTTP work" },
        { label: "Gin API", detail: "accepts and enqueues a job" },
        { label: "Redis / Asynq", detail: "brokers queue and retry state" },
        { label: "Worker Pool", detail: "execute asynchronously" },
        { label: "PostgreSQL", detail: "persistent application state" },
      ],
      branches: [
        {
          label: "Schedule & retry",
          steps: ["delayed scheduling", "retry policy", "failed-task handling"],
          note: "returns jobs to Redis / Asynq",
        },
      ],
    },
    benchmark: [
      "Measured with a concurrent Go load-testing CLI: 3,000 tasks at 20-way concurrency, 100% completion and zero retries.",
      "Throughput scaled from 19.97 tasks/sec with one worker to 46.93 tasks/sec with three workers (~2.35×).",
      "A deterministic mock email execution mode isolated queue and worker latency during Kubernetes benchmarking.",
    ],
    githubUrl: "https://github.com/L0W-LIGHT/taskflow",
  },
  {
    id: "cloudsight",
    title: "CloudSight",
    subtitle: "Cloud Document Governance & Telemetry Platform",
    category: "Backend · Cloud · Infrastructure",
    status: "Completed",
    priority: 1,
    technologies: [
      "Python", "FastAPI", "PostgreSQL", "AWS S3", "Docker", "Terraform",
      "GitHub Actions", "Nginx", "Prometheus", "Grafana",
    ],
    shortDescription:
      "Cloud-native document governance platform combining backend services, AWS infrastructure, containerized delivery and operational observability.",
    description: [
      "CloudSight combines backend engineering, cloud infrastructure and observability into one system.",
      "FastAPI provides the backend services, PostgreSQL handles application and governance metadata, and Amazon S3 stores documents. Terraform provisions AWS infrastructure while Docker and Docker Compose provide containerized deployment environments. GitHub Actions automates delivery.",
      "Nginx forms the reverse-proxy layer and Prometheus/Grafana provide operational visibility.",
      "The project explores document governance concepts including multi-criteria search, pagination, lifecycle validation, document locking, integrity verification and version auditing.",
    ],
    whyIBuiltIt:
      "I wanted one project where backend engineering, cloud infrastructure and observability had to work together. Building an API alone doesn't expose many of the operational problems that appear once software has to run reliably in a cloud environment.",
    highlights: [
      "Layered FastAPI architecture (route, service, repository, model)",
      "Multi-criteria search filtering and pagination",
      "Lifecycle state-machine validation",
      "Document locking and concurrency control",
      "SHA-256 integrity verification and duplicate detection",
      "Immutable version auditing",
      "Terraform provisioning of AWS infrastructure",
      "Docker Compose and GitHub Actions for delivery",
      "Prometheus / Grafana monitoring",
    ],
    architecture: {
      label: "Request path",
      steps: [
        { label: "Client", detail: "browser or API consumer" },
        { label: "Nginx", detail: "reverse proxy" },
        { label: "FastAPI", detail: "layered backend services" },
        { label: "PostgreSQL / S3", detail: "metadata + document storage" },
      ],
      branches: [
        {
          label: "Observability",
          steps: ["FastAPI & Infrastructure", "Prometheus", "Grafana"],
        },
        {
          label: "Infrastructure",
          steps: ["Terraform", "AWS"],
        },
      ],
    },
    benchmark: [
      "Automated test suite passing 7/7 tests across the platform.",
    ],
    githubUrl: "https://github.com/L0W-LIGHT/cloudsight",
  },
  {
    id: "careercopilot",
    title: "CareerCopilot",
    subtitle: "AI-Assisted Career Automation Platform",
    category: "Automation · AI-assisted workflows",
    status: "Completed",
    priority: 1,
    technologies: [
      "Python", "FastAPI", "Playwright", "Streamlit", "SQLite", "LangGraph", "MCP",
    ],
    shortDescription:
      "A personal automation platform designed to reduce the repetitive work of discovering, applying to and tracking job opportunities.",
    description: [
      "CareerCopilot is an automation platform built around the job-application workflow — discovery, filtering, application and tracking.",
      "LangGraph orchestrates the workflow while Playwright browser agents carry out discovery and form-filling steps. A FastAPI backend exposes application behavior, and SQLite keeps real-time application state.",
      "The Model Context Protocol (MCP) provides modular tooling, and logs and exports run through strict privacy-first PII sanitization.",
      "Together the pieces automate a repetitive workflow so the engineer stays in control of the outcome.",
    ],
    whyIBuiltIt:
      "Job searching contains a lot of repetitive work. The same information gets entered repeatedly, similar jobs have to be searched manually, and application outcomes are easy to lose track of. I wanted to see how much of that workflow could be turned into an actual engineering system.",
    howItWorks: [
      "Job sources surface opportunities from across the web.",
      "Discovery and filtering narrow the set to relevant roles.",
      "Playwright agents carry out discovery and application steps.",
      "Application state and outcomes are tracked in one place.",
    ],
    highlights: [
      "LangGraph workflow orchestration",
      "Playwright browser agents for discovery and form filling",
      "Real-time application-state tracking",
      "Model Context Protocol (MCP) tooling",
      "Privacy-first PII sanitization in logs and exports",
      "FastAPI backend exposed through a Streamlit interface",
    ],
    architecture: {
      label: "Application workflow",
      steps: [
        { label: "Job Sources", detail: "boards, listings, pages" },
        { label: "Job Discovery", detail: "Playwright agents" },
        { label: "Filtering & Matching", detail: "rank and prioritize" },
        { label: "Automation", detail: "form filling and submission" },
        { label: "Application Tracking", detail: "state and follow-up" },
      ],
    },
    githubUrl: "https://github.com/L0W-LIGHT/CAREERCOPILOT",
  },
  {
    id: "evision",
    title: "EVision",
    subtitle: "EV Demand Forecasting & Charging Infrastructure Planning",
    category: "Hackathon · Machine Learning",
    status: "Completed",
    priority: 2,
    technologies: ["Python", "TensorFlow", "GAN", "LSTM", "Machine Learning"],
    shortDescription:
      "Explores EV demand forecasting and the relationship between predicted demand and charging-infrastructure requirements.",
    description: [
      "EVision explored EV demand forecasting and the relationship between predicted demand and charging-infrastructure planning.",
      "A key challenge was sparse EV-related data. To address this, the project used GAN-based synthetic-data generation to augment the available dataset.",
      "The forecasting pipeline explored LSTM-based time-series modelling to capture temporal demand patterns, with preprocessing, feature engineering, model training and evaluation before connecting results to the infrastructure-planning problem.",
    ],
    whyIBuiltIt:
      "The interesting problem wasn't simply predicting EV demand. It was figuring out how to make a useful prediction when the available data was insufficient. That led us to explore synthetic-data generation with GANs and sequence modelling with LSTMs.",
    achievement: "Runner-Up — SYRUS Hackathon, VESIT, 2024",
    highlights: [
      "GAN-based augment for sparse EV datasets",
      "LSTM time-series forecasting",
      "Preprocessing and feature-engineering pipeline",
      "Model training and evaluation",
      "Charging-infrastructure planning from forecasts",
    ],
    architecture: {
      label: "Forecasting pipeline",
      steps: [
        { label: "Sparse Dataset", detail: "limited EV demand data" },
        { label: "GAN Synthetic Data", detail: "data augmentation" },
        { label: "Preprocessing", detail: "clean and normalize" },
        { label: "Feature Engineering", detail: "build model inputs" },
        { label: "LSTM", detail: "sequence modelling" },
        { label: "Forecast", detail: "predicted demand" },
        { label: "Infrastructure Planning", detail: "informed by forecast" },
      ],
    },
    githubUrl: "https://github.com/L0W-LIGHT/Syrus-2024-GenAI-GFC",
  },
  {
    id: "evolve-chargemates",
    title: "EvoChargeMates",
    subtitle: "Distributed EV Charging Marketplace",
    category: "Mobile · Flutter",
    status: "Completed",
    priority: 3,
    technologies: ["Flutter", "Dart", "Firebase"],
    shortDescription:
      "An Airbnb-like model for EV charging where available charging capacity can be shared through a distributed network rather than relying exclusively on centralized infrastructure.",
    description: [
      "EvoChargeMates explores a shared model for EV charging in which EV owners can discover charging stations made available by other participants.",
      "The application focuses on real-time charging-station discovery, authentication and synchronized station information.",
      "The underlying idea is to treat charging capacity as a shared resource that can be discovered and coordinated across a network.",
    ],
    whyIBuiltIt:
      "EV adoption isn't only a vehicle problem — it's an infrastructure problem. I was interested in whether existing charging capacity could be shared and coordinated through a distributed network rather than depending entirely on centralized charging providers.",
    highlights: [
      "Real-time charging-station discovery",
      "Live availability updates",
      "Firebase authentication",
      "Database synchronization",
      "Data models for station status and user interactions",
    ],
    architecture: {
      label: "Shared-charging flow",
      steps: [
        { label: "Station Owner", detail: "lists spare capacity" },
        { label: "Discovery", detail: "find chargers nearby" },
        { label: "Synchronization", detail: "live availability state" },
        { label: "Coordinated Use", detail: "connect owner and driver" },
      ],
    },
    githubUrl: "https://github.com/L0W-LIGHT/evochargemates",
  },
  {
    id: "janhit-mitra",
    title: "Janhit Mitra",
    subtitle: "AI-Assisted Complaint Management System",
    category: "Hackathon · Public services",
    status: "Completed",
    priority: 3,
    technologies: ["Flask", "MySQL", "REST APIs", "AI/NLP"],
    shortDescription:
      "An AI-assisted grievance-management platform designed to make public complaint submission, categorization and tracking more structured.",
    description: [
      "Janhit Mitra is an AI-assisted grievance-management platform designed to structure how public complaints are submitted, categorized and tracked.",
      "Role-based access is handled through Flask REST APIs, and relational database models cover complaint storage and retrieval.",
      "Automated complaint categorization helps organize incoming grievances while administrative dashboards provide a structured workflow for tracking them.",
    ],
    whyIBuiltIt:
      "We wanted to approach a public-service problem from the perspective of workflow automation rather than simply building another form-based application. The interesting part was connecting complaint submission with automated categorization and administrative tracking.",
    highlights: [
      "Role-based grievance management",
      "Flask REST APIs",
      "Relational database schemas",
      "Automated complaint categorization",
      "Administrative dashboards",
    ],
    architecture: {
      label: "Complaint flow",
      steps: [
        { label: "Complaint", detail: "submitted by a user" },
        { label: "Categorization", detail: "assisted classification" },
        { label: "Database", detail: "structured storage" },
        { label: "Admin Dashboard", detail: "tracking and triage" },
      ],
    },
    sourceNote: "Source available on request",
  },
  {
    id: "psychalizer",
    title: "Psychalizer",
    subtitle: "Digital Psychological Assessment Application",
    category: "Mobile · Flutter",
    status: "Completed",
    priority: 3,
    technologies: ["Flutter", "Dart", "Firebase"],
    shortDescription:
      "Explores the digitization of early-childhood psychological assessment workflows through a mobile application.",
    description: [
      "Psychalizer explores the digitization of early-childhood psychological assessment workflows through a mobile application.",
      "The app provides structured questionnaire and assessment interactions for a domain-specific workflow.",
    ],
    whyIBuiltIt:
      "I wanted to build something outside the usual student-project categories and explore how software could support a domain-specific workflow.",
    highlights: [
      "Structured questionnaire interactions",
      "Early-childhood assessment workflows",
      "Included in the Google Solution Challenge regional shortlist",
    ],
    githubUrl: "https://github.com/L0W-LIGHT/psychalizer",
  },
  {
    id: "ecommerce-web-scraper",
    title: "E-commerce Web Scraper",
    subtitle: "Automated Product Data Collection",
    category: "Automation · Scripting",
    status: "Completed",
    priority: 3,
    technologies: ["TypeScript"],
    shortDescription:
      "A web-scraping project focused on collecting product information and turning web-presented information into structured data.",
    description: [
      "A web-scraping project focused on collecting product information from e-commerce websites and transforming information presented through web pages into structured data.",
    ],
    whyIBuiltIt:
      "I wanted to understand how information that is easy for a person to browse can be turned into structured data programmatically.",
    highlights: ["Structured extraction from web pages"],
    githubUrl: "https://github.com/L0W-LIGHT/ecommerce_Web_Scraper",
  },
  {
    id: "spotify-playlist-downloader",
    title: "Spotify Playlist Downloader",
    subtitle: "Personal Music Retrieval Automation",
    category: "Automation · Scripting",
    status: "Completed",
    priority: 3,
    technologies: ["Python", "Selenium", "Browser Automation"],
    shortDescription:
      "A Python browser-automation project that processes Spotify playlists and automates a music-retrieval workflow.",
    description: [
      "A Python browser-automation project that processes Spotify playlists and automates a music-retrieval workflow.",
    ],
    whyIBuiltIt:
      "I originally built this because I didn't want to depend on subscription-based third-party downloader services for a workflow I could automate myself. It also gave me a practical problem for experimenting with browser automation.",
    highlights: [
      "Spotify playlist processing",
      "Selenium browser automation",
      "Automated music retrieval",
    ],
    githubUrl: "https://github.com/L0W-LIGHT/spotify_playlist_downloader",
  },
];

export const featuredProjects = projects
  .filter((p) => p.priority === 1)
  .sort((a, b) => a.priority - b.priority);

export const highlightedOthers = projects
  .filter((p) => p.priority === 2)
  .sort((a, b) => a.priority - b.priority);

export const standardOthers = projects
  .filter((p) => p.priority === 3)
  .sort((a, b) => a.priority - b.priority);

export const projectBySlug = (slug: string) =>
  projects.find((p) => p.id === slug);