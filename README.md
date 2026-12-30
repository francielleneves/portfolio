# Portfólio de Franciele Rodrigues Neves

Site em Angular e TypeScript, em português e inglês.

## Rodar no computador

Precisa do Node.js 24 (24.15 ou mais novo).

```bash
npm install
npm start
```

Abra http://localhost:4200.

## O que editar

Todo o conteúdo fica em `src/app/data`. Os textos têm uma versão `pt` e uma `en`.

| Quero mudar | Arquivo |
| --- | --- |
| E-mail, currículo, links, apresentação | `profile.ts` |
| Experiência na Vale | `experience.ts` |
| Tecnologias | `stack.ts` |
| Projetos | `projects.ts` |
| Formação e certificados | `education.ts` |
| Competências | `skills.ts` |

- **Currículo:** para atualizar, substitua `public/curriculo-franciele-neves.pdf` mantendo o mesmo nome.
- **Certificado:** coloque a imagem em `public/certificados` e preencha `image` e/ou `url` em `education.ts`.
- **Projeto:** em `projects.ts`, `projects` são os cards em destaque e `repoGroups` é a lista por assunto. Para incluir um repositório, copie uma linha `repo(...)` e use o nome exato dele no GitHub.
- **Rastro do cursor:** cores, tamanho e duração ficam no início de `src/app/ui/cursor-trail.ts`. Para remover, apague `<app-cursor-trail />` de `app.ts`. Adaptado do projeto `githubuniverse-cursor-trail`.
- **Link direto em inglês:** acrescente `?lang=en` ao endereço do site.

## Publicar

**Vercel:** importe o repositório. A configuração já está em `vercel.json`.

O endereço do site aparece em `src/index.html` (`canonical`, `og:url`, `og:image` e `twitter:image`). Se ele mudar, atualize os quatro. Os cabeçalhos de segurança ficam em `vercel.json`.

## Estrutura

- `src/app/data`: conteúdo
- `src/app/sections`: seções da página
- `src/app/ui`: componentes reutilizáveis
- `src/app/core`: idioma

Os logotipos em `public/icons` vêm das bibliotecas Devicon, LobeHub Icons, Gil Barbera Logos, VSCode Icons e do pacote do Flowise. Alguns estão em branco para ter leitura no fundo escuro. As marcas pertencem a seus donos.
