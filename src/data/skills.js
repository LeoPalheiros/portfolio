// Habilidades por categoria. "note" é o texto que aparece ao selecionar a runa.
export const skillCategories = [
  {
    id: 'weapons',
    icon: 'Swords',
    skills: [
      { name: 'HTML5 & CSS3', note: { pt: 'Semântica, Flexbox, Grid e layouts responsivos que funcionam em qualquer tela.', en: 'Semantics, Flexbox, Grid and responsive layouts that work on any screen.' } },
      { name: 'JavaScript', note: { pt: 'ES6+, lógica de programação, manipulação do DOM e consumo de APIs.', en: 'ES6+, programming logic, DOM manipulation and API consumption.' } },
      { name: 'TypeScript', note: { pt: 'Tipagem estática para um código mais robusto e fácil de manter.', en: 'Static typing for sturdier code that is easier to maintain.' } },
      { name: 'React.js', note: { pt: 'Hooks, Context API e componentes reutilizáveis. Minha principal ferramenta no dia a dia.', en: 'Hooks, Context API and reusable components. My main day-to-day tool.' } },
      { name: 'Vue.js', note: { pt: 'Componentes e reatividade na construção de interfaces.', en: 'Components and reactivity for building interfaces.' } },
      { name: { pt: 'Acessibilidade & Performance', en: 'Accessibility & Performance' }, note: { pt: 'Navegação por teclado, contraste, semântica e carregamento enxuto desde o início do projeto.', en: 'Keyboard navigation, contrast, semantics and lean loading from the start of a project.' } },
    ],
  },
  {
    id: 'tools',
    icon: 'Hammer',
    skills: [
      { name: 'Git & GitHub', note: { pt: 'Versionamento, branches e publicação contínua dos projetos.', en: 'Version control, branches and continuous publishing of projects.' } },
      { name: 'Vite', note: { pt: 'Ambiente de desenvolvimento rápido e builds otimizados.', en: 'Fast development environment and optimized builds.' } },
      { name: 'Node.js', note: { pt: 'Noções de back-end e integração entre front e back, incluindo API REST.', en: 'Back-end fundamentals and front-to-back integration, including REST APIs.' } },
      { name: 'Redux', note: { pt: 'Gerenciamento de estado global em aplicações React.', en: 'Global state management in React applications.' } },
      { name: 'SCSS', note: { pt: 'Estilos modulares e organizados com recursos avançados de CSS.', en: 'Modular, organized styles with advanced CSS features.' } },
      { name: 'Grunt & Gulp', note: { pt: 'Automação de tarefas de build e otimização de arquivos.', en: 'Build task automation and file optimization.' } },
    ],
  },
  {
    id: 'arcane',
    icon: 'Sparkles',
    skills: [
      { name: 'Figma', note: { pt: 'Interpretação e adaptação de layouts para código fiel ao design.', en: 'Reading and adapting layouts into code faithful to the design.' } },
      { name: { pt: 'Inteligência Artificial', en: 'Artificial Intelligence' }, note: { pt: 'Aplicações com IA generativa e automações para acelerar o fluxo de trabalho.', en: 'Generative AI applications and automations to speed up the workflow.' } },
      { name: 'Python', note: { pt: 'Noções da linguagem, base para automações e estudos de back-end.', en: 'Language fundamentals, a base for automation and back-end studies.' } },
      { name: 'C++', note: { pt: 'Noções de programação de baixo nível, herança da formação em engenharia.', en: 'Low-level programming basics, a legacy of my engineering studies.' } },
      { name: 'Excel', note: { pt: 'Análise e organização de dados com planilhas.', en: 'Data analysis and organization with spreadsheets.' } },
      { name: 'Canva', note: { pt: 'Criação rápida de peças visuais de apoio.', en: 'Quick creation of supporting visual assets.' } },
    ],
  },
  {
    id: 'virtues',
    icon: 'Shield',
    skills: [
      { name: { pt: 'Trabalho em equipe', en: 'Teamwork' } },
      { name: { pt: 'Comunicação', en: 'Communication' } },
      { name: { pt: 'Resolução de problemas', en: 'Problem solving' } },
      { name: { pt: 'Gestão de tempo', en: 'Time management' } },
      { name: { pt: 'Adaptabilidade', en: 'Adaptability' } },
      { name: { pt: 'Pensamento crítico', en: 'Critical thinking' } },
      { name: { pt: 'Atenção aos detalhes', en: 'Attention to detail' } },
      { name: { pt: 'Criatividade', en: 'Creativity' } },
      { name: { pt: 'Proatividade', en: 'Proactivity' } },
    ],
  },
]
