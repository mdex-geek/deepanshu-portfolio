import { EducationItem, ExperienceItem } from './models';

export const experience: ExperienceItem[] = [
  {
    title: 'Independent Systems & AI Builder',
    company: 'Open-Source & Personal Engineering Portfolio',
    period: '2025 – Present',
    summary:
      'Architecting production-style backend, networking, mobile streaming, and Generative AI systems with automated tests, compile-time static analysis, and threat modeling.',
    points: [
      'Engineered API Monitor (Java 27, Spring Boot 4.2, PostgreSQL 18, Redis 7) with Virtual Threads, 8-step API discovery, deterministic SHA-256 diffing, and dial-time DNS-pinning SSRF protection.',
      'Built LocalSend (Java 27 NIO) supporting 20 GB+ E2E encrypted P2P transfers, a 25 GiB off-heap Direct-NIO relay, 0%-retransmit ChunkBitmap crash recovery, Error Prone (-Werror), and 11/11 JUnit 6 tests.',
      'Shipped OctoKit (Flutter, Dart 3.14, Kotlin, PDFium) delivering 151 air-gapped on-device PDF/image tools with a 64 KB disk-to-disk streaming PDF assembler and 12 MP Isolate pixel governor.',
      'Published research paper: "Systematic Review of GAN for Enhancing Efficiency in AI in Gaming".',
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA), Computer Science',
    school: 'J.C. Bose University of Science and Technology (YMCA), Faridabad',
    year: '2025 – 2027',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Manav Rachna International Institute of Research & Studies',
    year: '2022 – 2025',
  },
];
