# necter-site

Site do NECTER – Núcleo de Estudos em Economia e Território (UFF).

Site estático gerado com [Eleventy](https://www.11ty.dev/) e publicado pelo GitHub Pages (ver `.github/workflows/deploy.yml`).

## Onde editar o conteúdo

| O quê | Arquivo |
|---|---|
| Textos gerais, menu, endereço, e-mail | `src/_data/site.json` |
| Linhas de pesquisa | `src/_data/linhas.json` |
| Equipe e parceiros | `src/_data/equipe.json` (fotos em `src/assets/img/equipe/`) |
| Projetos | `src/_data/projetos.json` |
| Publicações | `src/_data/publicacoes.json` |
| Grupo de leitura (modalidades e calendário) | `src/_data/grupo.json` |
| Dados e recursos | `src/_data/dados.json` |
| Posts do blog | `src/pt/blog/*.md` e `src/en/blog/*.md` |
| Notícias | `src/pt/noticias/*.md` e `src/en/news/*.md` |
| Texto da página Sobre e Contato | `src/_includes/paginas/sobre.njk`, `contato.njk` |

Campos com `{ "pt": "...", "en": "..." }` têm uma versão para cada idioma. Posts têm `alt:` apontando para a versão no outro idioma.

## Rodar localmente

```
npm install
npm start
```

## Domínio

Enquanto `necter.com.br` não estiver apontado para o GitHub Pages, o site é gerado com o prefixo `/necter-site/`. Quando o domínio estiver ativo: criar `src/CNAME` com `necter.com.br` e definir a variável de repositório `PATH_PREFIX` como `/`.
