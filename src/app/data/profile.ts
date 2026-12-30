import { Text } from '../core/i18n';

/** DADOS PESSOAIS E LINKS: edite aqui. Campo vazio ('') aparece como "em breve". */
export const profile = {
  name: 'Franciele Rodrigues Neves',
  photo: 'franciele.webp',
  photoSmall: 'franciele-560.webp',

  email: 'francieleneves23@gmail.com',
  resumeUrl: 'curriculo-franciele-neves.pdf', // arquivo na pasta public
  github: 'https://github.com/francielleneves',
  linkedin: 'https://www.linkedin.com/in/franciele-r-0b91a7206/',

  headline: {
    pt: 'Estágio em Desenvolvimento | Front‑End Angular | Python | IA e Dados',
    en: 'Software Development Intern | Angular Front‑End | Python | AI and Data',
  } as Text,

  intro: {
    pt: 'Estudante de Ciência e Tecnologia na UFMA, busco estágio em desenvolvimento front-end, software, IA ou dados. Trago experiência com processos industriais, programação de manutenção, análise de dados e melhoria contínua.',
    en: 'Science and Technology student at UFMA, looking for an internship in front-end development, software, AI or data. I bring experience in industrial processes, maintenance scheduling, data analysis and continuous improvement.',
  } as Text,

  background: {
    pt: 'Tenho experiência com sistemas corporativos, indicadores de desempenho, estruturação de dados, dashboards e otimização de fluxos operacionais.',
    en: 'I have experience with corporate systems, performance indicators, data structuring, dashboards and the optimization of operational workflows.',
  } as Text,

  goal: {
    pt: 'Meu objetivo é unir conhecimento de negócio, tecnologia e inteligência artificial para desenvolver soluções que resolvam problemas reais.',
    en: 'My goal is to combine business knowledge, technology and artificial intelligence to build solutions that solve real problems.',
  } as Text,

  availability: {
    pt: 'Disponível para estágio remoto ou híbrido',
    en: 'Available for remote or hybrid internships',
  } as Text,
};

export const pillars: { title: Text; text: Text; href: string; color: string }[] = [
  {
    title: { pt: 'Experiência corporativa', en: 'Corporate experience' },
    text: {
      pt: 'Vale, SAP, manutenção e processos industriais.',
      en: 'Vale, SAP, maintenance and industrial processes.',
    },
    href: '#experiencia',
    color: 'var(--blue)',
  },
  {
    title: { pt: 'Tecnologia', en: 'Technology' },
    text: {
      pt: 'Desenvolvimento web, Python, bancos de dados e APIs.',
      en: 'Web development, Python, databases and APIs.',
    },
    href: '#stack',
    color: 'var(--violet)',
  },
  {
    title: { pt: 'Próximo passo', en: 'What comes next' },
    text: {
      pt: 'Agentes de IA, automação, RAG e análise de dados.',
      en: 'AI agents, automation, RAG and data analysis.',
    },
    href: '#projetos',
    color: 'var(--pink)',
  },
];
