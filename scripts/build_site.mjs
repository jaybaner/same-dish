// Builds the website in docs/: the landing page, the text pages and the app itself for browsers.
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { DISHES, results } from '../src/dishes.ts';
import { FOODS } from '../src/foods.ts';

const OUT = 'docs', TMP = 'dist/web';
execSync(`npx expo export -p web --output-dir ${TMP}`, { stdio: 'inherit' });
rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/app`, { recursive: true });
let js = readFileSync(`${TMP}/_expo/static/js/web/${readdirSync(`${TMP}/_expo/static/js/web`)[0]}`, 'utf8');
for (const w of ['500Medium', '700Bold', '800ExtraBold']) {
  const dir = `${TMP}/assets/node_modules/@expo-google-fonts/bricolage-grotesque/${w}`;
  const file = readdirSync(dir)[0];
  cpSync(`${dir}/${file}`, `${OUT}/app/${w}.ttf`);
  js = js.replaceAll(`/assets/node_modules/@expo-google-fonts/bricolage-grotesque/${w}/${file}`, `/same-dish/app/${w}.ttf`);
}
if (js.includes('/assets/node_modules/@expo-google')) throw new Error('font path not rewritten');
writeFileSync(`${OUT}/app/app.js`, js);
cpSync('assets/icon.png', `${OUT}/icon.png`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const head = (title, desc, base = '') => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#FFC233">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="https://jaybaner.github.io/same-dish/icon.png">
<link rel="icon" href="${base}icon.png"><link rel="apple-touch-icon" href="${base}icon.png">`;

writeFileSync(`${OUT}/app/index.html`, `${head('Same Dish', 'Keep the dish. Change one thing.', '../')}
<style>html,body{height:100%;margin:0;background:#fff}body{overflow:hidden}#root{display:flex;height:100%;flex:1}</style></head>
<body><noscript>Same Dish needs JavaScript to run in the browser.</noscript><div id="root"></div><script src="app.js" defer></script></body></html>`);

const css = `<style>
@font-face{font-family:B;src:url(app/500Medium.ttf);font-weight:500;font-display:swap}@font-face{font-family:B;src:url(app/700Bold.ttf);font-weight:700;font-display:swap}@font-face{font-family:B;src:url(app/800ExtraBold.ttf);font-weight:800;font-display:swap}
*{box-sizing:border-box}body{margin:0;font:500 18px/1.55 B,system-ui,sans-serif;color:#2B1036;background:#fff}a{color:inherit;text-underline-offset:3px}a:focus-visible{outline:3px solid #D63A1E;outline-offset:3px}
h1,h2{font-weight:800;letter-spacing:-.03em;line-height:1.02;text-wrap:balance;margin:0}h2{font-size:clamp(28px,4vw,42px)}h3{font-weight:800;font-size:21px;margin:28px 0 4px}p{margin:10px 0;max-width:62ch}
.w{max-width:1080px;margin:auto;padding:0 24px}.y{background:#FFC233}.btn{display:inline-block;background:#2B1036;color:#fff;font-weight:700;text-decoration:none;padding:15px 24px;border-radius:16px;margin-top:14px}
footer{border-top:1px solid #E4DAE8;margin-top:64px;padding:26px 0 40px;font-size:16px}footer a{margin-right:20px;display:inline-block;padding:8px 0}
table{border-collapse:collapse;width:100%;font-size:16px}th,td{text-align:left;padding:9px 12px 9px 0;border-bottom:1px solid #E4DAE8;vertical-align:top}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.scroll{overflow-x:auto}
</style></head><body>`;
const foot = `<footer><div class="w"><a href="./">Same Dish</a><a href="method.html">Method</a><a href="privacy.html">Privacy</a><a href="support.html">Help</a><a href="https://github.com/jaybaner/same-dish">Code on GitHub</a><p>General information about food, not medical advice. Made by <a href="https://www.linkedin.com/in/jaybanerjee1/" style="margin:0">Jay Banerjee</a>, built with Claude.</p></div></footer></body></html>`;
const page = (file, title, desc, body) => writeFileSync(`${OUT}/${file}`, `${head(title, desc)}${css}<div class="y"><div class="w" style="padding-top:40px;padding-bottom:36px"><a href="./" style="font-weight:700">Same Dish</a><h1 style="font-size:clamp(36px,6vw,60px);margin-top:14px">${title.replace(' | Same Dish', '')}</h1></div></div><main class="w" style="padding-top:22px">${body}</main>${foot}`);

const pick = ['chicken-shawarma', 'butter-chicken', 'caesar-salad', 'granola-yogurt', 'bubble-tea', 'full-breakfast'].map((id) => DISHES.find((d) => d.id === id));
writeFileSync(`${OUT}/index.html`, `${head('Same Dish: keep the dish, change one thing', 'Pick what you are about to eat. See the one change that makes the biggest difference, and the words to order it.')}${css}
<style>.hero{display:grid;grid-template-columns:1.1fr 1fr;gap:48px;align-items:center;padding-top:56px;padding-bottom:56px}.hero h1{font-size:clamp(46px,7.4vw,92px)}.hero p{font-size:21px;max-width:34ch}
.phone{justify-self:center;width:min(390px,100%);height:760px;border:10px solid #2B1036;border-radius:46px;overflow:hidden;background:#fff}.phone iframe{width:100%;height:100%;border:0;display:block}
.list{list-style:none;padding:0;margin:22px 0}.list a{display:grid;grid-template-columns:44px 1fr auto;gap:14px;align-items:center;padding:15px 0;border-bottom:1px solid #E4DAE8;text-decoration:none}.list a:hover b{text-decoration:underline}.list span{display:block;color:#6A5573;font-size:16px}.list em{font-style:normal;font-weight:800;color:#D63A1E;white-space:nowrap}
.two{display:grid;grid-template-columns:1fr 1fr;gap:48px;padding-top:64px}@media(max-width:820px){.hero,.two{grid-template-columns:minmax(0,1fr);gap:32px}.hero{padding-top:36px}.phone{height:680px}}</style>
<div class="y"><div class="w hero"><div><h1>Keep the dish. Change one thing.</h1>
<p>Pick what you are about to eat. Same Dish shows the one change that makes the biggest difference, and gives you the words to order it.</p>
<a class="btn" href="app/">Open it in your browser</a><p style="font-size:17px">Free. No account, no ads, nothing to install. An iPhone version is being prepared.</p></div>
<div class="phone"><iframe src="app/" title="Same Dish, running live" loading="lazy"></iframe></div></div></div>
<main class="w"><div class="two"><section><h2>One change at a time</h2><ul class="list">${pick.map((d) => { const r = results(d)[0]; return `<li><a href="app/?dish=${d.id}&change=${r.index}"><i style="font-style:normal;font-size:30px">${d.emoji}</i><div><b>${d.name}</b><span>${r.change.title}</span></div><em>about ${r.saved} fewer</em></a></li>`; }).join('')}</ul><p>${DISHES.length} dishes so far, from karak to ramen.</p></section>
<section><h2>What it leaves out</h2><h3>Logging</h3><p>You use it before you eat, when you can still change the order. There is no diary to fill in.</p><h3>Targets and streaks</h3><p>It does not know your weight and never asks. You can also turn the calorie numbers off.</p><h3>False precision</h3><p>Every figure is a typical serving, rounded to the nearest 10. <a href="method.html">See how each one is worked out.</a></p></section></div></main>${foot}`);

page('method.html', 'How the numbers work | Same Dish', 'Every dish, ingredient and source behind Same Dish.', `
<p>Each dish is a list of ingredients with typical cooked amounts. We chose the amounts. The calories per 100 g come from the USDA National Nutrient Database for Standard Reference, Release 28, which is public domain. We multiply, add up, apply the change and round to the nearest 10.</p>
<h3>Where this can be wrong</h3><p>Portions and recipes vary a lot, and restaurant food often has more oil than a home kitchen would use. Your plate could be a few hundred calories away from ours. Read the difference between the two numbers, and treat the total as a rough guide. No dietitian has reviewed the dishes yet.</p>
<p>Some foods are not in that release, so we used the nearest match: whole-milk mozzarella for paneer, lentils for peas, cabbage for bean sprouts, and mayonnaise for garlic sauce and creamy dips.</p>
<h3>Dishes</h3><div class="scroll"><table><tr><th>Dish</th><th>What we counted (grams)</th><th class="n">Usual</th><th>Change</th><th class="n">After</th></tr>${DISHES.flatMap((d) => results(d).map((r, i) => `<tr><td>${i ? '' : `<b>${esc(d.name)}</b><br>${esc(d.serving)}`}</td><td>${i ? '' : Object.entries(d.parts).map(([f, g]) => `${f.replace(/([A-Z])/g, ' $1').toLowerCase()} ${g}`).join(', ')}</td><td class="n">${i ? '' : r.before}</td><td>${esc(r.change.title)}</td><td class="n">${r.after}</td></tr>`)).join('')}</table></div>
<h3>Ingredients</h3><div class="scroll"><table><tr><th>Ingredient</th><th>USDA record</th><th class="n">kcal per 100 g</th></tr>${Object.entries(FOODS).map(([k, [id, n, c]]) => `<tr><td>${k.replace(/([A-Z])/g, ' $1').toLowerCase()}</td><td>${id} ${esc(n)}</td><td class="n">${c}</td></tr>`).join('')}</table></div>`);

page('privacy.html', 'Privacy | Same Dish', 'Same Dish collects nothing about you.', `
<p>Last updated 29 December 2026.</p><p><b>Same Dish does not collect any personal data.</b> There is no account, no advertising, no analytics and no tracking.</p>
<h3>What stays on your device</h3><p>The app saves your usual changes, whether you want calorie numbers shown, and whether it has already asked for a rating. This is stored on your device only. We never receive it.</p>
<h3>Deleting it</h3><p>Open “About” and tap “Clear everything saved”, or delete the app. In a browser, clearing site data does the same. If your phone makes backups, those are handled by your phone’s maker.</p>
<h3>Sharing</h3><p>If you share a card or a link, it goes where you send it. It contains the dish and the change, and nothing about you.</p>
<h3>This website</h3><p>The site is hosted by GitHub Pages. GitHub may log visitors’ IP addresses for security, as described in <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">its privacy statement</a>. We add no cookies.</p>
<h3>Children</h3><p>Same Dish is written for adults. It collects no data from anyone, including children.</p>
<h3>Questions</h3><p>Ask at <a href="support.html">the help page</a>. If this policy changes, the new version will be posted here with a new date.</p>`);

page('support.html', 'Help | Same Dish', 'Get help with Same Dish or report a mistake.', `
<p>Found a wrong number, a strange suggestion or a missing dish? <a href="https://github.com/jaybaner/same-dish/issues/new">Open an issue on GitHub</a>. If you do not use GitHub, message <a href="https://www.linkedin.com/in/jaybanerjee1/">Jay Banerjee on LinkedIn</a>.</p>
<h3>Why is my dish different from yours?</h3><p>We use one typical serving for each dish. Yours may be bigger or cooked with more oil. <a href="method.html">The method page</a> lists exactly what we counted.</p>
<h3>Can I hide the calories?</h3><p>Yes. Open “About” and turn off “Show calorie numbers”. The app switches to words.</p>
<h3>Can it tell me how much to eat?</h3><p>No. It does not know you. A doctor or registered dietitian can help with that.</p>
<h3>Allergies</h3><p>Some changes add an ingredient, such as yogurt or tomato. Always check with whoever is cooking.</p>
<h3>Food is causing me stress</h3><p>You deserve proper support with that, and an app like this one is not it. A doctor is a good first person to tell.</p>`);
console.log('site built');
