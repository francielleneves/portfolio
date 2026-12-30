import { Text } from '../core/i18n';
import { profile } from './profile';

export interface Project {
  title: Text;
  description: Text;
  /** Tecnologias usadas. Vazio: a linha não aparece. */
  tech: Text[];
  /** Ex.: { pt: 'Em desenvolvimento', en: 'In development' }. Opcional. */
  status?: Text;
  /** Link do repositório. Vazio: aparece "Repositório em breve". */
  github: string;
  /** Endereço do projeto no ar. Opcional. */
  demo?: string;
}

export interface Repo {
  title: Text;
  description: Text;
  language: string;
  /** Vazio: o nome aparece sem link. */
  github: string;
}

export interface RepoGroup {
  title: Text;
  description: Text;
  repos: Repo[];
}

/** Monta o endereço a partir do nome exato do repositório. */
const link = (name: string): string => `${profile.github}/${name}`;

const repo = (name: string, language: string, title: Text, pt: string, en: string): Repo => ({
  title,
  language,
  description: { pt, en },
  github: link(name),
});

/** Cards em destaque. O primeiro da lista ganha o card grande. */
export const projects: Project[] = [
  {
    title: 'FechaTurno',
    description: {
      pt: 'Aplicação para entregadores e motoristas de aplicativo verem quanto sobrou de verdade no turno, já sem combustível e manutenção. Projeto em dupla na Ada, em que fiz o front-end.',
      en: 'App that shows delivery and ride-hailing drivers what they really earned in a shift, after fuel and maintenance. Pair project at Ada, where I built the front end.',
    },
    tech: ['Python', 'Flask', 'pytest'],
    github: link('fechaturno'),
  },
  {
    title: { pt: 'Agente Vitrinifarne', en: 'Vitrinifarne Agent' },
    description: {
      pt: 'Agente de IA com RAG que responde perguntas sobre a documentação de uma loja fictícia. Lê oito formatos de arquivo e cita o documento e a versão consultados. Desafio final do curso de Agentes de IA da Alura.',
      en: 'AI agent with RAG that answers questions about the documentation of a fictional store. It reads eight file formats and cites the document and version used. Final challenge of the Alura AI Agents course.',
    },
    tech: ['Python', 'LangChain', 'Gemini', 'FAISS', 'Gradio', 'OCI'],
    github: link('vitrinifarne-agente'),
  },
  {
    title: 'FlowStock',
    description: {
      pt: 'Sistema para expedição industrial: mostra qual material deve sair primeiro e escolhe um veículo compatível. Projeto em grupo na Ada, em que fiz o front-end.',
      en: 'Industrial dispatch system: shows which material should ship first and picks a suitable vehicle. Group project at Ada, where I built the front end.',
    },
    tech: ['JavaScript', 'Node.js', 'Express', 'PostgreSQL'],
    github: link('Projeto-ada-grupo2'),
    demo: 'https://flowstock-mfhp.onrender.com',
  },
  {
    title: 'TechTalk AI',
    description: {
      pt: 'Plataforma de inteligência artificial para treinamento de conversação em inglês e preparação para entrevistas técnicas na área de tecnologia.',
      en: 'Artificial intelligence platform for practicing English conversation and preparing for technical interviews in the technology field.',
    },
    tech: ['Angular', 'FastAPI', 'PostgreSQL', 'Ollama'],
    status: { pt: 'Em desenvolvimento', en: 'In development' },
    github: '',
  },
  {
    title: { pt: 'Sistema de Gestão de Materiais', en: 'Materials Management System' },
    description: {
      pt: 'Aplicação para identificação, consulta e controle de materiais industriais, com foco em evitar solicitações duplicadas e melhorar a gestão de suprimentos.',
      en: 'Application to identify, look up and control industrial materials, focused on avoiding duplicate requests and improving supply management.',
    },
    tech: [],
    github: '',
  },
];

/** Demais repositórios públicos, por assunto. */
export const repoGroups: RepoGroup[] = [
  {
    title: { pt: 'Automação com Agentes de IA', en: 'Automation with AI Agents' },
    description: {
      pt: 'Agentes inteligentes para atendimento, organização de processos e automação de tarefas empresariais.',
      en: 'Intelligent agents for customer service, process organization and automation of business tasks.',
    },
    repos: [
      repo('n8n-telegram-ai-agent', 'n8n', { pt: 'Agente de IA no Telegram', en: 'Telegram AI Agent' },
        'Responde mensagens com IA, consulta um banco MySQL, guarda o contexto da conversa e faz busca semântica.',
        'Replies to messages with AI, queries a MySQL database, keeps the conversation context and runs semantic search.'),
      repo('automacao-n8n', 'n8n', { pt: 'Fluxos com base vetorial', en: 'Vector store workflows' },
        'Dois fluxos: um carrega conteúdo em uma base vetorial e o outro conversa por chat usando essa base.',
        'Two workflows: one loads content into a vector store and the other is a chat agent that uses it.'),
    ],
  },
  {
    title: { pt: 'Aplicações Web', en: 'Web Applications' },
    description: {
      pt: 'Projetos de Front-End com Angular, JavaScript, TypeScript e integração com APIs.',
      en: 'Front-end projects with Angular, JavaScript, TypeScript and API integration.',
    },
    repos: [
      repo('Projeto-Angular-Modulo-03', 'TypeScript', { pt: 'Loja virtual com área administrativa', en: 'Online store with admin area' },
        'Loja em Angular com login, cadastro, carrinho, checkout, gestão de produtos e textos em dois idiomas.',
        'Angular store with login, sign-up, cart, checkout, product management and texts in two languages.'),
      repo('Loja-Angular', 'TypeScript', { pt: 'Loja em Angular', en: 'Angular Store' },
        'Catálogo por categoria, detalhe do produto, carrinho e checkout, com produtos vindos de uma API.',
        'Catalog by category, product details, cart and checkout, with products loaded from an API.'),
      repo('todolist-angular', 'TypeScript', { pt: 'Lista de tarefas em Angular', en: 'Angular To-do List' },
        'Lista de tarefas dividida em componentes e serviço.',
        'To-do list split into components and a service.'),
      repo('Cart-o-Visita', 'TypeScript', { pt: 'Cartão de visita digital', en: 'Digital Business Card' },
        'Cartão em Angular com foto, apresentação, habilidades e links de contato.',
        'Angular card with photo, introduction, skills and contact links.'),
      repo('Projeto-Modulo-03-ADA', 'JavaScript', 'Milha Loja',
        'Loja com login, vitrine e painel para criar, editar e excluir produtos por uma API.',
        'Store with login, storefront and a panel to create, edit and delete products through an API.'),
      repo('projeto-modelo-1433', 'JavaScript', { pt: 'Loja com painel administrativo', en: 'Store with admin panel' },
        'Loja em JavaScript puro com login, vitrine e gestão de produtos por uma API.',
        'Plain JavaScript store with login, storefront and product management through an API.'),
      repo('LOJA-ONLINE', 'JavaScript', { pt: 'Minha loja online', en: 'My Online Store' },
        'Vitrine que carrega produtos de uma API e permite adicionar novos.',
        'Storefront that loads products from an API and lets you add new ones.'),
      repo('Loja-de-moveis-', 'HTML', 'ARMAF Móveis Planejados',
        'Página de apresentação de uma marcenaria de móveis planejados em São Luís.',
        'Landing page for a custom furniture workshop in São Luís, Brazil.'),
      {
        title: { pt: 'Site para profissional de saúde', en: 'Website for a healthcare professional' },
        description: {
          pt: 'Site responsivo de 11 seções feito para cliente, com menu para celular, modo escuro automático e boas práticas de SEO.',
          en: 'Responsive 11-section website built for a client, with mobile menu, automatic dark mode and SEO best practices.',
        },
        language: 'HTML',
        github: '',
      },
      repo('Coffer---page', 'HTML', { pt: 'Página de cafeteria', en: 'Coffee Shop Page' },
        'Página de uma cafeteria com apresentação, cardápio e avaliações.',
        'Coffee shop page with introduction, menu and reviews.'),
    ],
  },
  {
    title: { pt: 'Lógica e Programação', en: 'Logic and Programming' },
    description: {
      pt: 'Projetos de curso e da faculdade com algoritmos, orientação a objetos e testes.',
      en: 'Course and university projects with algorithms, object orientation and tests.',
    },
    repos: [
      repo('projeto-mps-velozmart', 'Python', 'VelozMart Priority Sorter',
        'Simulação que compara quatro regras para decidir qual pedido embalar primeiro. Projeto final do Coding Tank.',
        'Simulation comparing four rules to decide which order to pack first. Coding Tank final project.'),
      repo('Fundamentos-da-Computa-o-P3', 'Python', { pt: 'Monitor de Consumo de Energia', en: 'Energy Consumption Monitor' },
        'Calcula o consumo e o custo mensal de cada aparelho e monta um ranking. Trabalho em grupo na UFMA.',
        'Calculates the monthly consumption and cost of each appliance and ranks them. Group work at UFMA.'),
      repo('Projeto-Modulo2-ADA', 'TypeScript', { pt: 'E-commerce com POO', en: 'E-commerce with OOP' },
        'Clientes, produtos, carrinho e pedidos modelados com orientação a objetos.',
        'Customers, products, cart and orders modeled with object-oriented programming.'),
      repo('projeto-ada-m2-g5', 'Python', { pt: 'FechaTurno, primeira versão', en: 'FechaTurno, first version' },
        'Início do FechaTurno: requisitos, design, cálculos do turno e testes.',
        'Early stage of FechaTurno: requirements, design, shift calculations and tests.'),
    ],
  },
  {
    title: { pt: 'Exercícios e Estudos', en: 'Exercises and Studies' },
    description: {
      pt: 'Pequenas aplicações para praticar condicionais, repetição, validação e manipulação da página.',
      en: 'Small applications to practice conditionals, loops, validation and page manipulation.',
    },
    repos: [
      repo('Controle-Despesas-Mes', 'JavaScript', { pt: 'Controle de Despesas do Mês', en: 'Monthly Expense Tracker' },
        'Soma as despesas e mostra o total em um cupom fiscal.', 'Adds up expenses and shows the total on a receipt.'),
      repo('Controle-de-Presen-a-On-Eventos', 'JavaScript', { pt: 'Presença em Eventos Online', en: 'Online Event Attendance' },
        'Identifica quem assistiu ao evento inteiro para receber o agradecimento.', 'Finds who attended the whole event and should get a thank-you email.'),
      repo('Taxa-Entrega', 'JavaScript', { pt: 'Calculadora de Taxa de Entrega', en: 'Delivery Fee Calculator' },
        'Calcula a taxa pela distância e pela chuva.', 'Calculates the fee from distance and rain.'),
      repo('Calculando-Pedidos-', 'JavaScript', { pt: 'Pedido da Lanchonete', en: 'Snack Bar Order' },
        'Monta o pedido e calcula subtotais e total.', 'Builds the order and calculates subtotals and total.'),
      repo('Boletim-Escolar', 'JavaScript', { pt: 'Boletim Escolar', en: 'School Report Card' },
        'Mostra a situação do estudante pela média final.', "Shows the student's result from the final average."),
      repo('Verifica-o-Desconto', 'JavaScript', { pt: 'Bilheteria com Meia-entrada', en: 'Ticket Office with Half Price' },
        'Verifica o direito à meia-entrada e emite o ingresso.', 'Checks half-price eligibility and issues the ticket.'),
      repo('to-do-list', 'JavaScript', { pt: 'Lista de Tarefas', en: 'To-do List' },
        'Adiciona tarefas a uma lista, com validação.', 'Adds tasks to a list, with validation.'),
      repo('contador', 'JavaScript', { pt: 'Contador e Cadastro', en: 'Counter and Sign-up' },
        'Contador e formulário com lista de usuários.', 'Counter and form with a list of users.'),
      repo('Cadastro-', 'JavaScript', { pt: 'Formulário de Cadastro', en: 'Sign-up Form' },
        'Formulário com validação de todos os campos.', 'Form that validates every field.'),
      repo('diverse-dev-1794', 'JavaScript', { pt: 'Cartão Dev', en: 'Dev Card' },
        'Cartão de apresentação impresso no console.', 'Introduction card printed to the console.'),
    ],
  },
];
