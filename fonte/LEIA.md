# O Caso da Cidade: fontes

`detetive-jogo.js` e `detetive.css` na raiz são gerados a partir desta pasta (`forja/juntar.sh`). Não edite os arquivos gerados.

- `regras.js`: regras, agentes e partida (sem tela, roda no Node)
- `planta.js`: ruas e lugares da cidade
- `nucleo.js`, `mesa.js`, `salas.js`, `pecas.js`, `dados.js`: o tabuleiro 3D
- `ui.js`, `jogo.js`: telas da partida
- `rede.js`, `inicio.js`: salas, TV e abertura
- `forja/`: programas que montaram os arquivos de `assets/det/` e os testes

Para gerar: `npx esbuild fonte/inicio.js --bundle --minify --target=es2016 --outfile=detetive-jogo.js` (precisa de `three` e `fflate` instalados).

Modelos livres (CC0): City Builder Bits, de Kay Lousberg (kaylousberg.com), e Mini Characters, Furniture Kit, Mini Shop, Food Kit, Graveyard Kit e Holiday Kit, de Kenney (kenney.nl).
