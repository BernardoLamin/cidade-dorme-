# gera detetive-jogo.js (three + regras + telas) a partir de fonte/
cd /home/claude/forja && npx esbuild ../cidade-dorme-/fonte/inicio.js --bundle --minify --target=es2016 --outfile=../cidade-dorme-/detetive-jogo.js --log-level=warning --charset=utf8 "$@" && ls -la ../cidade-dorme-/detetive-jogo.js | awk '{print $5}' && gzip -c ../cidade-dorme-/detetive-jogo.js | wc -c
