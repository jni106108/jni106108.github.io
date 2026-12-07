# Como publicar uma versão no GitHub — Lancer Club 67

O app roda no **GitHub Pages**: o que está no repositório é o que abre no celular. Tudo é testado antes aqui no PC;
só sobe para o GitHub quando fechamos uma **versão cheia** (várias funcionalidades juntas).

## Antes de subir (o Claude faz)

1. Testar no navegador do PC (servidor `lancer-garagem`, porta 8080), em pé e deitado.
2. Definir o número da versão: ajuste pequeno = +0.1 (10.15 → 10.16); pacote grande = próximo inteiro (10 → 11).
3. Atualizar `NOVIDADES[0]` no começo de `js/main.js` (o que mudou, em linguagem de usuário) e `CODIGO` em `sw.js`.
4. Passar ao usuário a **lista de arquivos**, com o caminho de cada um a partir da pasta `lancer-garagem`.

## Subir (o usuário faz, pelo site do GitHub)

1. Abrir o repositório e entrar na pasta do arquivo (ex.: `js/`, `modelo/rodas/`).
2. **Add file → Upload files**, arrastar os arquivos da pasta correspondente do PC. Arquivo com o mesmo nome é substituído.
   Para pastas novas, arraste a pasta inteira a partir da raiz do repositório (o caminho é mantido).
3. Escrever na mensagem a versão (ex.: "v11") e clicar **Commit changes**.
4. **`sw.js` sempre por último** (ou no mesmo envio): é ele que avisa os celulares que há versão nova.
5. Arquivos que deixaram de existir: abrir no GitHub → menu `…` → **Delete file**.
6. Esperar 1 a 2 minutos (aba **Actions** fica verde) e abrir o app no celular. Se não atualizar, fechar e abrir de novo.

## Cuidados

- Arquivos em `modelo/`, `docs/` e `data/diagramas/` ficam guardados no celular para sempre (cache "pesado"). Ao trocar um
  deles, o código precisa mudar o `rev` (rodas) ou o nome; o Claude cuida disso e avisa.
- Nunca subir nada de `../lancer-ferramentas` nem de `../lancer-garagem-originais`. 
