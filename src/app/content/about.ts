import { Chapter, Testimonial } from './models';

export const chapters: Chapter[] = [
  {
    label: 'Now',
    title: 'Backend & Systems Engineer (MCA)',
    body: 'Pursuing my MCA in Computer Science at YMCA Faridabad while building high-concurrency Java 27 backends, encrypted NIO networking engines, and RAG applications.',
  },
  {
    label: 'What I care about',
    title: 'The parts users never see',
    body: 'Bounded virtual-thread concurrency, dial-time DNS pinning against SSRF, 0%-retransmit crash recovery, and 64 KB low-RAM streaming—the engineering that makes software trustworthy under real load.',
  },
  {
    label: 'Research & AI',
    title: 'Measured AI engineering',
    body: 'Published a systematic review on GANs for AI in gaming and built AskDB & DevPilot to ground LLMs in real schemas and source code with held-out benchmark metrics.',
  },
];

export const testimonials: Testimonial[] = [];
