import { RoadmapItem } from './models';

export const roadmap: RoadmapItem[] = [
  {
    column: 'Building now',
    kind: 'Full stack',
    title: 'API Monitor',
    body: 'Java 27 + Spring Boot 4.2 API contract monitoring with 8-step discovery, Virtual Threads, Redis 7 queues, deterministic SHA-256 diffs, and SSRF defense-in-depth.',
    tech: 'Java 27 · Spring Boot 4.2 · PostgreSQL 18 · Redis 7',
    gradient: ['#0F172A', '#2563EB'],
    slug: 'api-monitor',
  },
  {
    column: 'Building now',
    kind: 'Backend',
    title: 'LocalSend',
    body: 'Java 27 NIO end-to-end encrypted P2P file & folder engine (20 GB+) with 25 GiB off-heap Direct-NIO relay, 0%-retransmit ChunkBitmap, and zero-install Wi-Fi sharing.',
    tech: 'Java 27 · Java NIO · Virtual Threads · Error Prone',
    gradient: ['#064E3B', '#0284C7'],
    slug: 'localsend',
  },
  {
    column: 'Up next',
    kind: 'Mobile',
    title: 'OctoKit — Remaining Offline Categories',
    body: 'Extending the 151 shipped PDF & Image tools on the same data-driven ToolRegistry + Zero-OOM Isolate architecture into Developer, Data, Text, and Security tools.',
    tech: 'Flutter · Dart 3.14 · signals_flutter · PDFium',
    gradient: ['#7C2D12', '#D97706'],
    slug: 'octokit',
  },
  {
    column: 'Up next',
    kind: 'AI / ML',
    title: 'AskDB Multi-Dialect & Benchmark Suite',
    body: 'Expanding Schema-Graph RAG Text-to-SQL beyond SQLite/Postgres with larger multi-schema held-out benchmarks and latency profiling.',
    tech: 'Python · FastAPI · Ollama · GraphRAG',
    gradient: ['#312E81', '#0891B2'],
    slug: 'askdb',
  },
  {
    column: 'Exploring',
    kind: 'Learning',
    title: 'Java 27 Structured Concurrency & FFM API',
    body: 'Benchmarking Panama Foreign Function & Memory API and structured concurrency patterns for zero-copy native bridges.',
    tech: 'Java 27 · Project Loom · Panama FFM',
    gradient: ['#1E293B', '#475569'],
  },
];

export interface CollabWay {
  topic: string;
  tag: string;
  title: string;
  body: string;
  cta: string;
}

export const collabWays: CollabWay[] = [
  {
    topic: 'Side Project',
    tag: '01 · Open Source',
    title: 'Co-build a project or feature',
    body: 'Working on something in Java 27, Spring Boot, Flutter, or RAG? Share a repo or issue and I can help build backend APIs, async workers, or test suites.',
    cta: 'Pitch a project',
  },
  {
    topic: 'Hackathon',
    tag: '02 · Team Up',
    title: 'Join a hackathon team',
    body: 'Need a backend, systems, or AI engineer for a weekend build? I can own the REST APIs, PostgreSQL/Redis layer, RAG pipeline, and Docker setup.',
    cta: 'Invite to a team',
  },
  {
    topic: 'Code Review',
    tag: '03 · Feedback',
    title: 'Swap PR & architecture reviews',
    body: 'Want straight feedback on concurrency, SSRF/security hardening, or system design—or want to critique one of my GitHub repos? Drop a link.',
    cta: 'Request a review',
  },
];
