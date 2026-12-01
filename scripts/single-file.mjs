// Inlines the built JS into one self-contained HTML page (dist-single/unclaimed.html),
// handy for sharing a playable preview without a web server.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';

const js = readdirSync('dist/assets').filter((f) => f.endsWith('.js'));
if (js.length !== 1) throw new Error(`Expected one JS bundle, found ${js.length}`);
const code = readFileSync(`dist/assets/${js[0]}`, 'utf8').replace(/<\/script/gi, '<\\/script');
const html = `<title>Unclaimed</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>html,body{height:100%;margin:0;background:#050608;overflow:hidden}#game{width:100%;height:100%}</style>
<div id="game"></div>
<script type="module">${code}</script>
`;
mkdirSync('dist-single', { recursive: true });
writeFileSync('dist-single/unclaimed.html', html);
console.log(`Wrote dist-single/unclaimed.html (${(html.length / 1024).toFixed(0)} KB)`);
