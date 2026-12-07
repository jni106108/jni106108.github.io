# Lancer Club 67 — guia para o Claude

App de manutenção do Mitsubishi Lancer GT 2.0 (CY4A): carro 3D clicável, catálogo de peças, livro de bordo, abastecimentos,
alertas e personalização. PWA estático (HTML/CSS/JS puro, sem build), publicado no **GitHub Pages**; o usuário sobe os arquivos
pelo site do GitHub e testa no **Android**. O que o app já faz está no `README.md`.

## Regras do projeto (sempre)

- **Desenvolver aqui, publicar em lote:** o que é feito nesta pasta é testado primeiro no PC (servidor 8080) e **não vai
  para o GitHub a cada mudança**. O usuário prefere juntar várias funcionalidades numa versão cheia a criar várias versões
  pequenas. Enquanto não for publicada, a mudança fica marcada no `PENDENCIAS.md` como "no PC (próxima versão)".
- **Avisar quando valer uma versão:** de tempos em tempos (ou quando o pacote acumulado for relevante), diga ao usuário que
  compensa fechar uma versão. Ao fechar: número novo (ajuste pequeno = +0.1; pacote grande = próximo inteiro), `NOVIDADES[0]`
  em `js/main.js` com tudo o que foi acumulado e `CODIGO` em `sw.js`, e a **lista de arquivos a substituir no GitHub**,
  seguindo o `GITHUB.md`.
- Conceitos de tela: simule na tela real do app (sem alterar arquivos) e registre no `PENDENCIAS.md` na hora (legenda lá).
- **Nunca mude a chave `lancer-garagem.v1`** do localStorage (`js/dados.js`): são os dados do usuário. Preferências de tela
  ficam em `lancer-club-67.ui`.
- Sem dependências novas de CDN: só three.js 0.160 (importmap no `index.html`).
- Pendências e ideias ficam em `PENDENCIAS.md` com códigos `L##` (nunca reaproveitar). Registre lá o que for feito/decidido.
- Quando o usuário pedir só para discutir ou simular, não altere arquivos do app.
- Mudanças visuais: confira no navegador antes de entregar (servidor `lancer-garagem`, porta 8080) e diga que falta ver no celular.

## Mapa do código

| Arquivo | Conteúdo |
|---|---|
| `index.html` | estrutura, importmap, tela de abertura |
| `js/main.js` | interface inteira (~240 KB): telas, livro de bordo, personalização, `NOVIDADES`, `RODAS_MODELOS` |
| `js/carro3d.js` | cena 3D (classe `Carro3D`): carregamento de `modelo/lancer.glb`, zonas, câmera, pneus, rodas (`DESENHOS_RODA`, `_gerarRodaGLB`) |
| `js/zonas.js` | zonas do carro e filtros de camadas |
| `js/dados.js` | estado salvo (localStorage), catálogo, regras de manutenção |
| `css/app.css` | estilos (a regra geral `svg {stroke: currentColor}` afeta qualquer SVG) |
| `sw.js` | service worker: código = rede primeiro; `modelo/`, `data/diagramas/`, `docs/` e CDN = cache "pesado" permanente |
| `data/`, `docs/`, `modelo/`, `marca/` | catálogo e diagramas, PDFs do manual, modelos 3D, identidade visual |
| `ferramentas/` | geração do `lancer.glb`, divisão do manual e do ícone (não são usadas pelo app) |

Depuração no navegador: `window.lancer = { carro, ui, dados }` (ex.: `lancer.carro.setModeloRoda('gt16')`,
`lancer.carro.irPara(pos, dir, dist, { imediato: true })`, `lancer.carro.folgaRoda('FD')` = folga da pinça de freio).

## Rodas 3D

Rodas da personalização são GLBs em `modelo/rodas/` (`v2-18` = 18″ versão 2, `hl-16` = 16″; não originais `oz`, `enkei`,
`sport5`, `rotiform`), preparados em `../lancer-ferramentas` com `rodas-preparar.py` (ver o `LEIA-ME.md` de lá). O app põe o
tambor, as porcas e a calota iguais em todas as rodas; a miniatura é o PNG de mesmo nome. **Ao refazer um GLB ou PNG, suba o
`rev` em `DESENHOS_RODA`**, senão o cache "pesado" mantém o arquivo antigo no celular. Todas as rodas seguem o mesmo padrão de
acabamento (nenhuma com mais qualidade visual que as outras) e só entram rodas com licença que permita uso e redistribuição (CC BY).
Diâmetro (L40): é o aro do pneu; rodas de fábrica têm aro fixo, as outras uma faixa (`RODAS_MODELOS`, `PNEU_IDEAL` em `js/main.js`).
