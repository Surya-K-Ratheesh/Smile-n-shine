cd "$(dirname "$0")" && npx esbuild main.js --bundle --minify --format=esm --outfile=../site/assets/hero.js --log-level=error
