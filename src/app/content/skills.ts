import { SkillGroup, StackTile } from './models';

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Java (25/27)', 'Dart (3.14)', 'Go', 'Python', 'SQL', 'TypeScript', 'Kotlin'],
  },
  {
    label: 'Backend',
    items: ['Spring Boot 4.2', 'Spring Security', 'Spring AI', 'Java NIO', 'Virtual Threads', 'FastAPI', 'REST APIs', 'OpenAPI', 'SSE', 'OAuth 2.0', 'JWT'],
  },
  {
    label: 'Data & AI',
    items: ['PostgreSQL 18', 'pgvector (HNSW)', 'Redis 7', 'RAG', 'GraphRAG', 'TensorFlow / Keras', 'Ollama', 'Google Guava / Gson'],
  },
  {
    label: 'Systems & UI',
    items: ['Flutter (signals_flutter)', 'PDFium', 'Angular 22', 'Docker', 'Caddy', 'Error Prone', 'JUnit 6', 'MockMvc', 'AES-256-GCM', 'Ed25519 / X25519'],
  },
];

export const topStack: StackTile[] = [
  { name: 'Java 27', gradient: ['#9A3412', '#EA580C'] },
  { name: 'Spring Boot', gradient: ['#14532D', '#16A34A'] },
  { name: 'Java NIO', gradient: ['#1E3A8A', '#2563EB'] },
  { name: 'PostgreSQL', gradient: ['#0F172A', '#0284C7'] },
  { name: 'Flutter', gradient: ['#7C2D12', '#D97706'] },
  { name: 'RAG / AI', gradient: ['#4C1D95', '#7C3AED'] },
];
