# Danillo Coelho — Portfólio

Site profissional de Danillo Coelho Barbosa, desenvolvedor full stack em João Pessoa, PB. A página apresenta serviços de desenvolvimento web, projetos, experiência e um formulário que monta a mensagem e abre a conversa no WhatsApp para pedidos de orçamento.

## Tecnologias

- [Next.js 16](https://nextjs.org/) (App Router) com React 19 e TypeScript
- Tailwind CSS 4, usado apenas como base. O visual fica em CSS próprio em `app/globals.css`
- `next/font` com Newsreader (títulos), Public Sans (texto) e Geist Mono (rótulos)
- `next/og` para gerar a imagem de compartilhamento
- Ícones do [Lucide](https://lucide.dev/)

## Como rodar

É preciso ter Node.js 20.9 ou superior.

```bash
npm install
npm run dev      # servidor de desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm run start    # serve o build de produção
npm run lint     # ESLint
```

## Estrutura

```
app/
  layout.tsx            fontes, metadados e cor do tema
  page.tsx              página única com as seções e os dados estruturados (JSON-LD)
  globals.css           tokens de cor e tipografia e todos os estilos
  opengraph-image.tsx   imagem de prévia para WhatsApp, LinkedIn etc.
  icon.svg              favicon
  not-found.tsx         página 404
  robots.ts, sitemap.ts
components/             uma seção por componente (Hero, Services, Projects, About...)
data/                   todo o conteúdo editável do site
types/portfolio.ts      tipos dos dados
public/                 foto, currículo em PDF e imagens dos projetos
```

## Editando o conteúdo

Os textos ficam em `data/`, então não é preciso mexer nos componentes para atualizar o conteúdo:

| Arquivo | O que contém |
| --- | --- |
| `data/profile.ts` | Perfil, textos do "Sobre", tecnologias, etapas do processo, projetos e experiência |
| `data/services.ts` | Serviços e a mensagem de WhatsApp de cada um |
| `data/contact.ts` | Telefone, e-mail, GitHub, LinkedIn e o gerador de links do WhatsApp |

Para adicionar um projeto, inclua um item em `projects` em `data/profile.ts` e coloque a imagem em `public/projects/`, de preferência em WebP com proporção 16:10. Projetos com `nextSteps` mostram a lista "Próximos passos".

Para trocar o currículo, substitua o PDF em `public/` e atualize `resume` em `data/profile.ts`.

## Visual

As cores ficam em tokens no topo de `app/globals.css`:

| Token | Cor | Uso |
| --- | --- | --- |
| `--paper` | `#0f1a2b` | Fundo |
| `--paper-deep` | `#0b1422` | Fundo do contato e do rodapé |
| `--ink` | `#eaf0f7` | Texto |
| `--muted` | `#93a3b8` | Texto secundário |
| `--line` | `#22324a` | Linhas divisórias |
| `--accent` | `#ff7a59` | Destaques e botões |

A imagem de compartilhamento (`app/opengraph-image.tsx`), o favicon (`app/icon.svg`) e a cor do tema em `app/layout.tsx` repetem essas cores. Se mudar a paleta, atualize esses arquivos também.

## Variáveis de ambiente

| Variável | Para que serve |
| --- | --- |
| `SITE_URL` | Endereço público do site, por exemplo `https://seudominio.com.br`. Define a URL canônica, o sitemap, o robots.txt e os links absolutos das prévias. |

Na Vercel, se `SITE_URL` não for definida, o site usa `VERCEL_PROJECT_PRODUCTION_URL`, que a própria Vercel preenche. Sem nenhuma das duas, a URL canônica e o sitemap ficam de fora.

## Deploy

O projeto está pronto para a [Vercel](https://vercel.com/). Com o repositório conectado, cada push na `main` gera um novo deploy de produção. Todas as páginas são geradas de forma estática no build.
