import { Project } from './models';

export const projects: Project[] = [
  {
    slug: 'api-monitor',
    title: 'API Monitor',
    kind: 'Full stack',
    status: 'Featured · Java 27',
    tagline: 'Detect breaking API contract drift before it reaches production.',
    summary:
      'Java 27 & Spring Boot 4.2 platform that automatically discovers OpenAPI/Swagger/Postman specs—or infers schemas from live JSON endpoints—runs scheduled checks on Semaphore-bounded Virtual Threads backed by Redis 7 queues, and classifies breaking drift with SSRF defense-in-depth.',
    tech: ['Java 27', 'Spring Boot 4.2', 'Virtual Threads', 'PostgreSQL 18', 'Redis 7', 'Google Gson', 'Error Prone', 'Angular 22', 'Caddy', 'Docker'],
    gradient: ['#0F172A', '#2563EB'],
    featured: true,
    role: 'Solo Backend & Systems Architect',
    links: {
      source: 'https://github.com/mdex-geek',
    },
    next: 'Expanding diff rules & alert webhooks',
    buildLog: [
      {
        title: 'Bounded Virtual-Thread Worker & Redis 7 Queue',
        tag: 'JDK 27 · ScopedValue · Redis 7',
        body: 'Separated API ingestion from background execution using Redis 7 (RPUSH/BLPOP, dedupe TTL, retries, DLQ) and a Semaphore-bounded Virtual-Thread worker (16 concurrent checks / 8 discoveries) with atomic PostgreSQL claiming (queued -> running) and parallel email fan-out.',
      },
      {
        title: '8-Step Async Discovery & Live JSON Inference',
        tag: 'OpenAPI 3.x · Swagger 2.0 · Postman v2.x',
        body: 'Automatically discovers OpenAPI 3.0/3.1 (JSON & YAML), Swagger 2.0, Swagger UI, Redoc, and Postman collections. When no spec exists, SchemaInferrer builds a canonical OpenAPI 3.0.3 contract directly from live JSON responses.',
      },
      {
        title: 'Deterministic Diff Engine & RFC 6901 Pointers',
        tag: 'SnakeYAML · Google Gson · SHA-256',
        body: 'Canonicalizes key ordering and set arrays before SHA-256 snapshotting to eliminate false positives, separating compatibility (breaking, potentially breaking, non-breaking) from severity with RFC 6901 JSON Pointer locations and review workflows.',
      },
      {
        title: 'Defense-in-Depth SSRF & Multi-Tenant Security',
        tag: 'DNS IP Pinning · AES-256-GCM · MockMvc',
        body: 'Hardened SpecFetcher with private-IP/cloud-metadata blocking, dial-time DNS IP pinning against DNS rebinding, 5-redirect revalidation, and gzip-bomb caps—plus bcrypt + SHA-256 HttpOnly sessions, RBAC, AES-256-GCM encryption, compile-time Error Prone checks, and self-contained H2/MockMvc E2E tests.',
      },
    ],
  },
  {
    slug: 'localsend',
    title: 'LocalSend',
    kind: 'Backend',
    status: 'Java 27 NIO · E2EE P2P',
    tagline: 'Encrypted 20 GB+ P2P file & folder transfer with 0%-retransmit resume.',
    summary:
      'Java 27 NIO and Virtual Threads peer-to-peer file and nested-folder engine moving 20 GB+ transfers over LAN (UDP multicast discovery + zero-install Wi-Fi browser downloads) or across NAT firewalls via a token-gated 25 GiB off-heap Direct-NIO Circuit Relay.',
    tech: ['Java 27', 'Java NIO', 'Virtual Threads', 'Google Guava', 'Gson', 'Error Prone (-Werror)', 'JUnit 6', 'Angular 19', 'Docker', 'coturn'],
    gradient: ['#064E3B', '#0284C7'],
    role: 'Solo Systems & Networking Engineer',
    links: {
      source: 'https://github.com/mdex-geek/sendlocal',
    },
    next: 'Benchmarks & multi-platform polish',
    buildLog: [
      {
        title: 'Direct NIO TCP + 25 GiB Off-Heap Circuit Relay',
        tag: 'UDP Multicast · DirectByteBuffer · coturn',
        body: 'Auto-discovers Wi-Fi peers via UDP multicast (239.255.77.77:53317), attempts direct NIO TCP first, and falls back to a token-gated 25 GiB Circuit Relay using 64 KB off-heap DirectByteBuffers for zero JVM GC pressure on small VPS hosts.',
      },
      {
        title: 'Parallel NIO Chunking & 0%-Retransmit Resume',
        tag: 'FileChannel · writev · ChunkBitmap',
        body: 'Bounded Semaphore + Virtual Threads chunk pipeline with positional FileChannel I/O, vectored writev writes, Guava RateLimiter shaping, and a compact 1-bit-per-chunk ChunkBitmap (~2.5 KB per 20 GB) delivering 0%-retransmit crash recovery and atomic .part finalization.',
      },
      {
        title: 'Zero-Install Wi-Fi ShareServer & 1-Click Dashboard',
        tag: 'FileChannel.transferTo · HTTP 206 · Live ZIP',
        body: 'Share files or nested folders to any phone or browser via link + 6-digit PIN using OS kernel zero-copy FileChannel.transferTo HTTP 206 range resume and on-the-fly .zip folder streaming—paired with a 1-click Web Dashboard and CLI.',
      },
      {
        title: 'Ed25519/X25519/AES-256-GCM & Error Prone -Werror',
        tag: 'HKDF-SHA256 · Monotonic Nonces · 11/11 JUnit 6',
        body: 'Mutual Ed25519 identities sign ephemeral X25519 ECDH handshakes deriving directional AES-256-GCM keys with replay-proof 64-bit monotonic nonces, strict path-traversal/Windows-name confinement, Google Error Prone 2.50.0 (-Werror), and 11/11 JUnit 6 tests.',
      },
    ],
  },
  {
    slug: 'octokit',
    title: 'OctoKit',
    kind: 'Mobile',
    status: '151 Offline Tools · Flutter',
    tagline: '151 air-gapped PDF & image tools for Android with 64 KB low-RAM streaming.',
    summary:
      '100% offline Android utility suite shipping 151 working tools (63 PDF, 88 Image) with zero backend, zero uploads, and no INTERNET permission—powered by a custom 64 KB disk-to-disk streaming PDF assembler, C++ PDFium mmap rendering, and OOM-safe Dart Isolates.',
    tech: ['Flutter', 'Dart 3.14', 'Kotlin', 'signals_flutter', 'PDFium (pdfrx)', 'Dart Isolates', 'Android SAF'],
    gradient: ['#7C2D12', '#D97706'],
    role: 'Solo Mobile & Systems Engineer',
    links: {
      source: 'https://github.com/mdex-geek',
    },
    next: 'Expanding offline utility categories',
    buildLog: [
      {
        title: 'Data-Driven Plugin Architecture (151 Tools)',
        tag: 'ToolRegistry · EngineRouter · Zero Cross-Imports',
        body: 'Declared all tools as declarative ToolDefinition entries mapped to reusable engine screens via EngineRouter instead of duplicating 151 screens. Every tool shares ToolScaffold and OutputActionBar with "Continue in..." cross-tool file handoff.',
      },
      {
        title: 'Low-RAM 64 KB Streaming PDF Assembler',
        tag: 'IndexedPdfReader · RandomAccessFile -> IOSink',
        body: 'Merge, split, rotate, reorder, and extract read tail xref offsets, renumber indirect object references with PdfSyntaxScanner, and stream raw bytes directly from disk to disk in 64 KB chunks without decompressing embedded images into RAM.',
      },
      {
        title: 'Native C++ PDFium & 12 MP Isolate Pixel Governor',
        tag: 'pdfrx mmap · LocalJobController · OOM-Safe',
        body: 'Page viewing and text extraction run through OS memory-mapped C++ PDFium (pdfrx), while background Dart Isolates decode one image at a time clamped to <= 12 MP / 4096 px so mid-range Android devices never hit OutOfMemoryError.',
      },
      {
        title: 'Air-Gapped Privacy & Native Android Integration',
        tag: 'Kotlin · FileProvider · Android SAF',
        body: 'Omits INTERNET permission by design, uses reactive signals_flutter leaf-level updates, and integrates native Kotlin MainActivity with Android Storage Access Framework (SAF) and FileProvider for safe sharing.',
      },
    ],
  },
  {
    slug: 'devpilot',
    title: 'DevPilot',
    kind: 'Full stack',
    status: 'Java 25 · Spring AI RAG',
    tagline: 'Chat with GitHub repositories and get answers grounded in file citations.',
    summary:
      'GitHub-integrated AI code intelligence assistant built with Java 25, Spring Boot, Spring AI, PostgreSQL/pgvector, and Angular—indexing repositories asynchronously and streaming cited GPT-4o-mini answers over Server-Sent Events.',
    tech: ['Java 25', 'Spring Boot', 'Spring AI', 'Spring Security OAuth2', 'PostgreSQL', 'pgvector (HNSW)', 'OpenAI API', 'Angular', 'SSE'],
    gradient: ['#1E3A8A', '#7C3AED'],
    role: 'Solo Full-Stack & AI Engineer',
    links: {
      source: 'https://github.com/mdex-geek/devpilot',
    },
    buildLog: [
      {
        title: 'GitHub OAuth2 & Encrypted Token Storage',
        tag: 'Spring Security OAuth2 · HttpOnly Cookies',
        body: 'Developers sign in via GitHub OAuth2 with HttpOnly session cookies, strict per-user repository ownership enforcement, and encrypted persistence for GitHub access tokens.',
      },
      {
        title: 'Bounded Async Ingestion & Batched Embeddings',
        tag: 'Thread Pool · text-embedding-3-small · 1,536-dim',
        body: 'Implemented token-based code chunking on a bounded thread pool generating 1,536-dimensional embeddings in batches with live progress tracking, cancellation, and restart recovery.',
      },
      {
        title: 'Repository-Scoped HNSW Vector Retrieval',
        tag: 'PostgreSQL · pgvector · Top-8 Cosine Search',
        body: 'Indexed chunks in PostgreSQL pgvector using an HNSW cosine similarity index scoped per repository to retrieve the top 8 most relevant source chunks.',
      },
      {
        title: 'SSE Answer Streaming & File Citations',
        tag: 'GPT-4o-mini · Server-Sent Events',
        body: 'Streamed grounded responses in real time over Server-Sent Events with clickable source-file citations and persistent conversation history.',
      },
    ],
  },
  {
    slug: 'askdb',
    title: 'AskDB',
    kind: 'AI / ML',
    status: '59% Fewer Tokens · GraphRAG',
    tagline: 'Local-first Text-to-SQL assistant with Schema-Graph RAG and live evaluation.',
    summary:
      'Natural-language-to-SQL application running a local Qwen2.5 model via Ollama and FastAPI, comparing four schema-retrieval strategies on a 12-table, 50-question held-out benchmark.',
    tech: ['Python', 'FastAPI', 'Ollama (Qwen2.5)', 'nomic-embed-text', 'GraphRAG', 'SQL', 'Evaluation Dashboard'],
    gradient: ['#312E81', '#0891B2'],
    role: 'Solo AI/ML Engineer',
    links: {
      source: 'https://github.com/mdex-geek/askdb',
    },
    buildLog: [
      {
        title: 'Local Qwen2.5 Text-to-SQL Web Workbench',
        tag: 'FastAPI · Ollama · Query Plan UI',
        body: 'Built an interactive web UI running local Qwen2.5 inference where users inspect retrieved schema context, review the query plan, edit generated SQL, and inspect retry attempts.',
      },
      {
        title: 'Four Pluggable Schema-Retrieval Strategies',
        tag: 'Full · Vector · Hybrid · GraphRAG',
        body: 'Unified full-schema, vector, hybrid, and Schema-Graph RAG retrieval behind one interface, expanding vector-matched tables along foreign-key join paths.',
      },
      {
        title: 'Held-Out Benchmark & Evaluation Dashboard',
        tag: '12 Tables · 30 Tuning / 20 Held-Out',
        body: 'Constructed a 12-table SQL evaluation database with 50 questions (30 tuning, 20 held-out) and an interactive comparison dashboard for recall, accuracy, latency, and prompt tokens.',
      },
      {
        title: 'Measured Token & Recall Trade-Offs',
        tag: '90.3% Table Recall · 59% Token Savings',
        body: 'On the held-out set, GraphRAG achieved 90.3% table recall (vs. 73.8% vector, 85.8% hybrid) and used 59% fewer prompt tokens than full schema (70% vs. 80% execution accuracy).',
      },
    ],
  },
  {
    slug: 'emotion-prediction',
    title: 'Emotion Prediction',
    kind: 'AI / ML',
    status: '92.1% Accuracy · Deep Learning',
    tagline: 'Six-class NLP emotion classifier benchmarking 4 RNN architectures.',
    summary:
      'Deep learning NLP pipeline classifying six emotions on the Hugging Face dair-ai/emotion dataset, comparing SimpleRNN, LSTM, GRU, and BiGRU with serialized inference artifacts.',
    tech: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'Hugging Face Datasets', 'GRU / BiGRU'],
    gradient: ['#581C87', '#BE185D'],
    role: 'Solo ML Engineer',
    links: {
      source: 'https://github.com/mdex-geek/emotion-prediction',
    },
    buildLog: [
      {
        title: 'Text Preprocessing & Imbalance Handling',
        tag: 'Vectorization · 300-dim Embeddings · Class Weighting',
        body: 'Built an end-to-end preprocessing pipeline on Hugging Face dair-ai/emotion (sadness, joy, love, anger, fear, surprise) with text vectorization, 300-dimensional embeddings, class weighting, dropout, and early stopping.',
      },
      {
        title: 'Four-Architecture RNN Benchmark',
        tag: 'SimpleRNN · LSTM · GRU (92.1%) · BiGRU (90.3%)',
        body: 'Trained and compared four recurrent neural architectures using confusion-matrix evaluation, achieving 92.1% test accuracy with GRU and 90.3% with Bidirectional GRU.',
      },
      {
        title: 'Reusable Inference Artifacts',
        tag: 'Serialization · Model Packaging',
        body: 'Serialized and packaged the trained BiGRU model and text vectorizer together as reusable artifacts ready for downstream inference.',
      },
    ],
  },
];
