# Gravação do tutorial do ObraCertaPRO

O vídeo da seção **Tutorial** (`../obracertapro-tutorial.*`) sai destes scripts, com o mesmo método do LivreSim
(`apps/docs/contacerta/tutoriais/gravacao/`): o Playwright dirige o app numa tela de celular, o screencast vira MP4, WebM,
poster e legendas WebVTT, e cada legenda é narrada pela voz neural `pt-BR-FranciscaNeural` (edge-tts).

`gravar.mjs` e `montar-secao.mjs` são cópias de lá. O `gravador.mjs` mostra o círculo do toque também dentro das janelas do
app, e o `narrador.mjs` pede duas falas por vez e tenta de novo quando o serviço de voz falha. O roteiro, com obra, cliente e valores inventados, é o `roteiro-obracertapro.mjs`.

## Regravar

Requisitos: Node, ffmpeg, Microsoft Edge, Python com `edge-tts` e o repositório `kimepro-app` ao lado (o `playwright-core` vem dele).
O texto das falas vai para o serviço de voz da Microsoft: escreva só texto do tutorial, nunca dados de alguém.

```bash
# 1. Na raiz do site: o app publicado em app/ é o que aparece no vídeo
python -m http.server 5192 &

# 2. Grave numa pasta temporária e confira o resultado
cd tutoriais/gravacao
node gravar.mjs roteiro-obracertapro.mjs /tmp/tutorial

# 3. Copie os arquivos e gere os capítulos e a transcrição
cp /tmp/tutorial/obracertapro-tutorial* ..
node montar-secao.mjs .. obracertapro-tutorial
```

Os horários dos capítulos (`data-tempo`) no `index.html` mudam a cada gravação: atualize-os com a saída do passo 3.
Mudou a oferta (dias grátis) ou uma tela do roteiro? O vídeo precisa ser regravado.
