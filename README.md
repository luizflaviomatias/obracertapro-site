# ObraCertaPRO: site

Página pública do ObraCertaPRO, app de gestão de empreitadas. HTML, CSS e JavaScript puros, sem build.

**No ar:** <https://luizflaviomatias.github.io/obracertapro-site/>

## Rodar localmente

```sh
python -m http.server 5192
```

Abra <http://localhost:5192>. Abrir o `index.html` direto do disco não funciona: os módulos JavaScript precisam de um servidor.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A página, com os textos em português |
| `textos.js` | Traduções para português de Portugal, espanhol e inglês |
| `idioma.js` | Troca de idioma, com a escolha guardada no navegador |
| `atualizacao.json` | Versão nova do app Android: os celulares instalados leem este arquivo. Gerado no `obracertapro-app` com `npm run atualizacao` |
| `carrossel.js` | Setas e marcadores das telas do app |
| `estilo.css` | Aparência |
| `tutoriais/` | Vídeo do tutorial, legendas e os scripts que o gravam (`tutoriais/gravacao/README.md`) |
| `app/` | O app compilado. Não edite: é gerado por `npm run publicar` no repositório do app |
| `assets/` | Ícone, telas do app em cada idioma e imagem de compartilhamento |
| `playstore/` | Imagens da Play Store e o ZIP. Não edite: são geradas por `loja/gerarImagens.mjs` no repositório do app |
| `fonts/` | Inter, com a licença |

## Mudar um texto

1. Português: edite o `index.html`.
2. Outros idiomas: edite a mesma chave (`data-i18n`) no `textos.js`.

Para mandar o link já em um idioma, use `?lang=es`, `?lang=en`, `?lang=pt` ou `?lang=pt-PT`.

## Mudou CSS ou JavaScript? Suba o `?v=`

O navegador guarda os arquivos por 10 minutos. Sem trocar o número, quem já visitou recebe a página nova com o estilo velho. Troque o mesmo `?v=N` no `index.html`, no `idioma.js` e no `playstore/index.html`.

## Publicar (GitHub Pages)

O Pages publica a raiz da branch `main`. Todo push na `main` vai ao ar em poucos minutos.

Para configurar em outro repositório: **Settings > Pages > Deploy from a branch > `main` / `(root)`**. O arquivo `.nojekyll` faz o GitHub servir os arquivos como estão.
