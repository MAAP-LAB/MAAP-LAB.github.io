export interface Project {
  title: string
  blurb: string
  status: 'active' | 'published' | 'archived'
  links?: Array<{ label: string; href: string }>
}

export const projects: Project[] = [
  {
    title: 'M0TET',
    blurb: 'One pitch track per singer from a vocal-ensemble recording, without voice-role labels. AAAI 2027 ⭐ Oral Presentation.',
    status: 'published',
    links: [
      { label: 'arXiv',       href: 'https://arxiv.org/abs/2612.08680' },
      { label: 'Project',     href: 'https://junst.github.io/M0TET/' },
      { label: 'Code',        href: 'https://github.com/Junst/M0TET' },
      { label: 'HuggingFace', href: 'https://huggingface.co/solbon1212/m0tet' },
    ],
  },
  {
    title: 'VESPA',
    blurb: 'Separating every singer of an a cappella ensemble with a pitch-informed mask on top of a frozen multi-pitch estimator. AAAI 2027 (Poster).',
    status: 'published',
    links: [
      { label: 'arXiv',       href: 'https://arxiv.org/abs/2612.13907' },
      { label: 'Project',     href: 'https://junst.github.io/VESPA/' },
      { label: 'Code',        href: 'https://github.com/Junst/VESPA' },
      { label: 'HuggingFace', href: 'https://huggingface.co/solbon1212/vespa' },
    ],
  },
  {
    title: 'Jamendo-MT-QA',
    blurb: 'A benchmark for multi-track comparative music question answering. 36K+ comparative QA pairs over 12K Jamendo track pairs.',
    status: 'published',
    links: [
      { label: 'arXiv',       href: 'https://arxiv.org/abs/2604.09721' },
      { label: 'Code',        href: 'https://github.com/MAAP-LAB/Jamendo-MT-QA' },
      { label: 'HuggingFace', href: 'https://huggingface.co/datasets/m-a-a-p/Jamendo-MT-QA' },
      { label: 'Project',     href: 'https://maap-lab.github.io/Jamendo-MT-QA/' },
      { label: 'Poster',      href: '/assets/poster/Jamendo-MT-QA_Poster.pdf' },
      { label: 'Video',       href: 'https://youtu.be/yRbXoxEzl7s' },
    ],
  },
]
