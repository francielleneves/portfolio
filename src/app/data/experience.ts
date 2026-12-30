import { Text } from '../core/i18n';

export interface Role {
  title: Text;
  /** Opcional, ex.: '2021 a 2022'. */
  period?: Text;
  tasks: Text[];
}

export const company = {
  name: 'Vale',
  context: {
    pt: 'Experiência em ambiente industrial e tecnologia',
    en: 'Experience in an industrial and technology environment',
  } as Text,
};

export const roles: Role[] = [
  {
    title: {
      pt: 'Auxiliar Técnico de Programação de Manutenção',
      en: 'Maintenance Scheduling Technical Assistant',
    },
    period: { pt: '2023 a 2026', en: '2023 to 2026' },
    tasks: [
      { pt: 'Programação e acompanhamento de manutenção de componentes ferroviários.', en: 'Scheduling and tracking maintenance of railway components.' },
      { pt: 'Utilização dos módulos SAP PM e MM.', en: 'Use of the SAP PM and MM modules.' },
      { pt: 'Análise de disponibilidade de equipamentos e indicadores operacionais.', en: 'Analysis of equipment availability and operational indicators.' },
      { pt: 'Desenvolvimento e acompanhamento de dashboards em Power BI.', en: 'Development and monitoring of Power BI dashboards.' },
      { pt: 'Automação e otimização de fluxos de trabalho.', en: 'Workflow automation and optimization.' },
      { pt: 'Tratamento e análise de dados utilizando Excel Avançado.', en: 'Data preparation and analysis with advanced Excel.' },
      { pt: 'Acompanhamento de KPIs, MTBF e MTTR.', en: 'Tracking of KPIs, MTBF and MTTR.' },
      { pt: 'Aplicação de metodologias PDCA, Ishikawa e 5 Porquês.', en: 'Application of PDCA, Ishikawa and 5 Whys.' },
      { pt: 'Interface com equipes técnicas, liderança e planejamento.', en: 'Liaison with technical teams, leadership and planning.' },
    ],
  },
  {
    title: { pt: 'Auxiliar Técnico em Controle', en: 'Control Technical Assistant' },
    period: '2023',
    tasks: [
      { pt: 'Monitoramento de processos e indicadores.', en: 'Monitoring of processes and indicators.' },
      { pt: 'Padronização e otimização de atividades.', en: 'Standardization and optimization of activities.' },
      { pt: 'Acompanhamento de prazos e produtividade.', en: 'Tracking of deadlines and productivity.' },
      { pt: 'Aplicação de metodologias de melhoria contínua.', en: 'Application of continuous improvement methods.' },
      { pt: 'Foco em segurança, qualidade e eficiência operacional.', en: 'Focus on safety, quality and operational efficiency.' },
    ],
  },
  {
    title: { pt: 'Operadora Mantenedora – Usinagem', en: 'Operator and Maintainer – Machining' },
    period: { pt: '2022 a 2023', en: '2022 to 2023' },
    tasks: [
      { pt: 'Atuação em processos industriais.', en: 'Work in industrial processes.' },
      { pt: 'Conhecimento de equipamentos, componentes mecânicos e rotinas de manutenção.', en: 'Knowledge of equipment, mechanical components and maintenance routines.' },
    ],
  },
  {
    title: { pt: 'Trainee Operacional', en: 'Operations Trainee' },
    period: { pt: '2021 a 2022', en: '2021 to 2022' },
    tasks: [
      { pt: 'Vivência no sistema de gestão VPS (Vale Production System) e nos processos operacionais industriais.', en: 'Hands-on experience with the Vale Production System (VPS) and industrial operations.' },
    ],
  },
];
