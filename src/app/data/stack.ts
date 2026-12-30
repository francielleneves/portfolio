import { Text } from '../core/i18n';

export interface Tool {
  name: Text;
  /** Arquivo em public/icons. */
  icon: string;
}

export interface StackGroup {
  title: Text;
  tools: Tool[];
  /** Conhecimentos sem logotipo próprio. */
  topics?: Text[];
}

const tool = (name: Text, icon: string): Tool => ({ name, icon: `icons/${icon}` });

export const stack: StackGroup[] = [
  {
    title: { pt: 'IA e Automação', en: 'AI and Automation' },
    tools: [
      tool('n8n', 'n8n.svg'),
      tool('Make', 'make.svg'),
      tool('LangChain', 'langchain.svg'),
      tool('Flowise', 'flowise.webp'),
      tool('Dify', 'dify.svg'),
      tool('OpenAI', 'openai.svg'),
    ],
    topics: ['AI Agents', 'RAG', 'LLM', 'Prompt Engineering'],
  },
  {
    title: { pt: 'Linguagens e Desenvolvimento Web', en: 'Languages and Web Development' },
    tools: [
      tool('JavaScript', 'javascript.svg'),
      tool('Node.js', 'nodejs.svg'),
      tool('Express.js', 'express.svg'),
      tool('TypeScript', 'typescript.svg'),
      tool('Python', 'python.svg'),
      tool('Angular', 'angular.svg'),
      tool('HTML5', 'html5.svg'),
      tool('CSS3', 'css3.svg'),
    ],
  },
  {
    title: { pt: 'Dados e Análise', en: 'Data and Analysis' },
    tools: [
      tool('Python', 'python.svg'),
      tool('Power BI', 'powerbi.svg'),
      tool('Pandas', 'pandas.svg'),
      tool('NumPy', 'numpy.svg'),
      tool({ pt: 'Excel Avançado', en: 'Advanced Excel' }, 'excel.svg'),
    ],
    topics: [{ pt: 'Análise de Dados', en: 'Data Analysis' }, 'Dashboards', 'KPIs'],
  },
  {
    title: { pt: 'Bancos de Dados', en: 'Databases' },
    tools: [
      tool('PostgreSQL', 'postgresql.svg'),
      tool('SQL Server', 'sqlserver.svg'),
      tool('MySQL', 'mysql.svg'),
      tool('Supabase', 'supabase.svg'),
    ],
  },
  {
    title: { pt: 'Cloud e Ferramentas', en: 'Cloud and Tools' },
    tools: [
      tool('AWS', 'aws.svg'),
      tool('Git', 'git.svg'),
      tool('GitHub', 'github.svg'),
      tool('GitHub Actions', 'githubactions.svg'),
      tool('Visual Studio Code', 'vscode.svg'),
      tool('Oracle Cloud (OCI)', 'oracle.svg'),
    ],
    topics: [{ pt: 'APIs REST', en: 'REST APIs' }],
  },
  {
    title: { pt: 'Testes', en: 'Testing' },
    tools: [
      tool('Postman', 'postman.svg'),
      tool('Playwright', 'playwright.svg'),
      tool('Cypress', 'cypress.svg'),
    ],
  },
];
