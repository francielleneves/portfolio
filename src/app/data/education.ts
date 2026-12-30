import { Text } from '../core/i18n';

export interface Degree {
  title: Text;
  school: string;
  status: Text;
}

export interface Certificate {
  title: Text;
  /** Instituição e data de conclusão. */
  detail?: Text;
  /** Link de validação do certificado. */
  url?: string;
  /** Imagem na pasta public, ex.: 'certificados/angular.webp'. */
  image?: string;
}

export const degrees: Degree[] = [
  {
    title: { pt: 'Bacharelado em Ciência e Tecnologia', en: "Bachelor's degree in Science and Technology" },
    school: 'UFMA',
    status: { pt: 'Em formação, conclusão prevista para 06/2028', en: 'In progress, expected completion June 2028' },
  },
  {
    title: { pt: 'Técnico em Eletromecânica', en: 'Technical degree in Electromechanics' },
    school: 'IFMA',
    status: { pt: 'Concluído', en: 'Completed' },
  },
];

const done = (school: string, pt: string, en: string): Text => ({
  pt: `${school}, concluído em ${pt}`,
  en: `${school.replace(' e ', ' and ')}, completed ${en}`,
});

/** Preencha url e/ou image para os botões do certificado aparecerem. */
export const certificates: Certificate[] = [
  { title: { pt: 'Formação Front-End Angular', en: 'Angular Front-End program' }, detail: done('Ada Tech', '11/2025', 'November 2025') },
  { title: { pt: 'Agentes de IA', en: 'AI Agents' }, detail: done('Oracle Next Education e Alura', '2026', '2026') },
  { title: 'Oracle Cloud Infrastructure (OCI)', detail: done('Oracle', '2026', '2026') },
  { title: { pt: 'Git e GitHub', en: 'Git and GitHub' }, detail: done('Alura', '07/2026', 'July 2026') },
  { title: { pt: 'Pensamento Computacional', en: 'Computational Thinking' }, detail: done('Alura', '07/2026', 'July 2026') },
  { title: 'Flash Skills', detail: done('Alura', '07/2026', 'July 2026') },
  { title: { pt: 'Formação em JavaScript', en: 'JavaScript program' } },
  { title: { pt: 'Formação em Inteligência Artificial', en: 'Artificial Intelligence program' } },
  { title: { pt: 'Fundamentos do Mundo da IA', en: 'Fundamentals of the World of AI' } },
];
