# Leonardo Palheiros — Portfólio

Portfólio de desenvolvedor front-end com estética de fantasia medieval sombria: tema escuro (padrão) e claro, português e inglês, totalmente responsivo.

**Site:** https://SEU-LINK.vercel.app

<!-- Depois de salvar as capturas em docs/, apague esta linha e a última deste bloco:
![Abertura](docs/home.png)
![Projetos](docs/projetos.png)
-->

## O que tem

- **Abertura** com brasas animadas em canvas, pintura de fundo e luz de tocha que acompanha o cursor (tema escuro)
- **Tema escuro e claro** ("luz de tocha" e "pergaminho"), com o escuro como padrão e a escolha salva
- **Português e inglês** com troca em um clique, também salva
- **Jornada** em linha do tempo cuja linha dourada acende conforme a rolagem
- **Arsenal** interativo: categorias e "runas" com a explicação de cada habilidade
- **Crônicas**: projetos com filtro e "pergaminho" (diálogo acessível) com detalhes, tecnologias e links
- **Ofício**: serviços e processo para trabalhos freelance
- **Contato**: formulário que abre o e-mail já escrito, botão de copiar e download do currículo
- Acessibilidade: link "pular para o conteúdo", foco visível, navegação por teclado, `prefers-reduced-motion` e contraste revisado nos dois temas

## Tecnologias

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Lucide](https://lucide.dev/) (ícones)
- Fontes: Cinzel Decorative, Cinzel, EB Garamond e Pinyon Script
- Publicado na [Vercel](https://vercel.com/)

## Como rodar

Requisitos: Node.js 20.19+ ou 22.12+.

```bash
git clone https://github.com/LeoPalheiros/portfolio.git
cd portfolio
npm install
npm run dev
```

Abra `http://localhost:5173`.

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Links, e-mail e currículo | `src/config/profile.js` |
| Textos da interface (PT e EN) | `src/i18n/ui.js` |
| Linha do tempo | `src/data/journey.js` |
| Habilidades | `src/data/skills.js` |
| Projetos (e links de código) | `src/data/projects.js` |
| Serviços freelance | `src/data/services.js` |
| Cores dos dois temas | `src/index.css` (blocos `:root` e `[data-theme="light"]`) |
| Imagens | `public/images/` |
| Currículo em PDF | `public/curriculo/` |

## Estrutura

```
src/
├── config/       perfil, seções e navegação
├── context/      tema e idioma (SettingsContext)
├── i18n/         textos da interface em PT e EN
├── data/         jornada, habilidades, serviços e projetos
├── hooks/        useInView, useActiveSection, useScrollProgress
├── components/   effects, layout, sections e ui
└── App.jsx
```

## Autor

Leonardo Palheiros — [GitHub](https://github.com/LeoPalheiros) · [LinkedIn](https://www.linkedin.com/in/leonardo-palheiros/)
