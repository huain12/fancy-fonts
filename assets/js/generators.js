/* Fancy Font Generator Pro — generators.js
* Special generators: Instagram Bio, WhatsApp Fonts, Gaming Names,
* Facebook Fonts, Symbols & Decorations. All client-side, real output.
*/
(function () {
'use strict';

/* ---------- shared helpers (provided by app.js: window.FFP) ---------- */
function toast(msg) { if (window.FFP && window.FFP.toast) window.FFP.toast(msg);}
function copyText(text, okMsg) { if (window.FFP) window.FFP.copyText(text, okMsg);}

/* ================= INSTAGRAM BIO GENERATOR ================= */

var BIO_TEMPLATES = [
{ id: 'bio1', name: 'Stars', wrap: function (n) { return '✦ ' + n + ' ✦';}, sep: '✦ ───────── ✦'},
{ id: 'bio2', name: 'Hearts', wrap: function (n) { return '♥ ' + n + ' ♥';}, sep: '♥ ───────── ♥'},
{ id: 'bio3', name: 'Crown', wrap: function (n) { return '♛ ' + n + ' ♛';}, sep: '♛ ───────── ♛'},
{ id: 'bio4', name: 'Flowers', wrap: function (n) { return '✿ ' + n + ' ✿';}, sep: '✿ ───────── ✿'},
{ id: 'bio5', name: 'Brackets', wrap: function (n) { return '';}, sep: '• ───────── •'},
{ id: 'bio6', name: 'Fire', wrap: function (n) { return '🔥 ' + n + ' 🔥';}, sep: '🔥 ───────── 🔥'},
{ id: 'bio7', name: 'Butterfly', wrap: function (n) { return '🦋 ' + n + ' 🦋';}, sep: '🦋 ───────── 🦋'},
{ id: 'bio8', name: 'Aesthetic', wrap: function (n) { return '༺ ' + n + ' ༻';}, sep: '༺ ───────── ༻'}
];

function buildBio() {
var nameEl = document.getElementById('bio-name');
var line1El = document.getElementById('bio-line1');
var line2El = document.getElementById('bio-line2');
var outEl = document.getElementById('bio-output');
if (!nameEl ||!outEl) return;
var name = nameEl.value.trim() || 'Your Name';
var line1 = line1El? line1El.value.trim(): '';
var line2 = line2El? line2El.value.trim(): '';
var tpl = BIO_TEMPLATES.find(function (t) { return t.id === getBioTemplate();}) || BIO_TEMPLATES[0];
var lines = [tpl.wrap(name)];
if (line1) lines.push(line1);
if (line2) lines.push(line2);
lines.push(tpl.sep);
lines.push('📩 DM for collabs');
renderBioLines(lines, outEl);
}

function getBioTemplate() {
var sel = document.getElementById('bio-template');
return sel? sel.value: 'bio1';
}

function renderBioLines(lines, outEl) {
outEl.innerHTML = '';
lines.forEach(function (line) {
var row = document.createElement('div');
row.className = 'output-line';
var box = document.createElement('div');
box.className = 'output-box bio-output';
box.textContent = line;
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'btn btn-ghost btn-small';
btn.textContent = 'Copy Line';
btn.addEventListener('click', function () { copyText(line, 'Line copied!');});
row.appendChild(box);
row.appendChild(btn);
outEl.appendChild(row);
});
var copyAll = document.createElement('button');
copyAll.type = 'button';
copyAll.className = 'btn';
copyAll.textContent = 'Copy Bio';
copyAll.addEventListener('click', function () { copyText(lines.join('\n'), 'Bio copied!');});
outEl.appendChild(copyAll);
}

/* ================= WHATSAPP FONT GENERATOR ================= */

function buildWhatsApp() {
var input = document.getElementById('wa-input');
var outEl = document.getElementById('wa-output');
if (!input ||!outEl) return;
var text = input.value;
outEl.innerHTML = '';
if (!text.trim()) {
outEl.innerHTML = '<div class="empty-state">Type something above to see WhatsApp styles.</div>';
return;
}
var FF = window.FancyFonts;
var rows = [
{ label: 'Bold (Unicode)', value: FF.getStyle('bold-none').apply(text)},
{ label: 'Italic (Unicode)', value: FF.getStyle('italic-none').apply(text)},
{ label: 'Bold Italic (Unicode)', value: FF.getStyle('bold-italic-none').apply(text)},
{ label: 'Monospace (Unicode)', value: FF.getStyle('monospace-none').apply(text)},
{ label: 'Script (Unicode)', value: FF.getStyle('script-none').apply(text)},
{ label: 'Fullwidth (Unicode)', value: FF.getStyle('fullwidth-none').apply(text)},
{ label: 'WhatsApp Bold — paste as *text*', value: '*' + text + '*'},
{ label: 'WhatsApp Italic — paste as _text_', value: '_' + text + '_'},
{ label: 'WhatsApp Strikethrough — paste as ~text~', value: '~' + text + '~'},
{ label: 'WhatsApp Monospace — paste as ```text```', value: '```' + text + '```'}
];
rows.forEach(function (row) { addOutputRow(outEl, row.label, row.value);});
}

function addOutputRow(outEl, label, value) {
var row = document.createElement('div');
row.className = 'output-line';
var box = document.createElement('div');
box.className = 'output-box';
var lab = document.createElement('div');
lab.style.cssText = 'font-size:.8rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;';
lab.textContent = label;
var val = document.createElement('div');
val.textContent = value;
box.appendChild(lab);
box.appendChild(val);
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'btn btn-ghost btn-small';
btn.textContent = 'Copy';
btn.addEventListener('click', function () { copyText(value, 'Copied!');});
row.appendChild(box);
row.appendChild(btn);
outEl.appendChild(row);
}

/* ================= GAMING NAME GENERATOR ================= */

var GAME_WORDS = ['Shadow', 'Ghost', 'Viper', 'Blaze', 'Frost', 'Thunder', 'Venom', 'Rogue', 'Hunter', 'Reaper', 'Storm', 'Night', 'Dragon', 'Wolf', 'Eagle', 'Tiger', 'Falcon', 'Cobra', 'Phantom', 'Sniper'];
var GAME_NUMBERS = ['07', '99', '007', '69', 'YT', 'OP', 'X', '1', '2', '47', '77'];
var GAME_FRAMES = [
{ pre: 'xX_', suf: '_Xx'}, { pre: '乂', suf: '乂'}, { pre: '꧁༒', suf: '༒꧂'},
{ pre: '★', suf: '★'}, { pre: '⚡', suf: '⚡'}, { pre: '♛', suf: '♛'},
{ pre: '『', suf: '』'}, { pre: ''}, { pre: '༺', suf: '༻'},
{ pre: '•', suf: '•'}
];

function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)];}

function buildGaming() {
var input = document.getElementById('game-input');
var styleEl = document.getElementById('game-style');
var outEl = document.getElementById('game-output');
if (!input ||!outEl) return;
var base = input.value.trim() || randomItem(GAME_WORDS);
var style = styleEl? styleEl.value: 'random';
var names = [];
if (style === 'attitude') {
names = [
randomItem(GAME_FRAMES).pre + base + randomItem(GAME_FRAMES).suf,
base + ' ' + randomItem(['Killer', 'Destroyer', 'Slayer', 'Boss', 'King', 'Queen']),
'Noob' + base, base + ' OP', 'Dark ' + base, base + ' 007',
randomItem(GAME_FRAMES).pre + base + ' ' + randomItem(GAME_NUMBERS) + randomItem(GAME_FRAMES).suf,
base.toUpperCase() + ' ⚡', 'Itz ' + base, base + ' YT'
];
} else if (style === 'pro') {
names = [
'TTV_' + base, 'iTs ' + base, base + ' YT', 'Pro' + base,
base + 'FN', 'OG ' + base, base + ' Esports', 'Team ' + base,
base + ' Live', 'x' + base + 'x'
];
} else if (style === 'clan') {
names = [
'[CLAN] ' + base, '『CLAN』' + base, 'CLAN • ' + base,
'|' + base + '|', '《' + base + '》', '༺CLAN༻ ' + base,
'[ᴄʟᴀɴ] ' + base, '— ' + base + ' —', '『 ' + base + ' 』',
'♛ CLAN ' + base + ' ♛'
];
} else {
var seen = {};
var baseWord = input.value.trim();
var i = 0;
while (names.length < 10) {
var w = (baseWord && i % 2 === 0) ? baseWord : randomItem(GAME_WORDS);
var n = randomItem(GAME_NUMBERS);
var f = randomItem(GAME_FRAMES);
var cand = f.pre + w + n + f.suf;
if (!seen[cand]) { seen[cand] = true; names.push(cand); }
i++;
}
}
outEl.innerHTML = '';
names.forEach(function (name) { addOutputRow(outEl, 'Gaming Name', name);});
}

/* ================= FACEBOOK FONT GENERATOR ================= */

var FB_CAPTIONS = [
'Just dropped something new 🔥',
'Feeling unstoppable today 💪',
'Good vibes only ✨',
'New chapter, same me 📖',
'Living my best life 🌸',
'Stay tuned… something big is coming 🚀'
];

function buildFacebook() {
var input = document.getElementById('fb-input');
var outEl = document.getElementById('fb-output');
if (!input ||!outEl) return;
var text = input.value;
outEl.innerHTML = '';
if (!text.trim()) {
outEl.innerHTML = '<div class="empty-state">Type something above to see Facebook styles.</div>';
return;
}
var FF = window.FancyFonts;
var rows = [
{ label: 'Bold Post', value: FF.getStyle('bold-none').apply(text)},
{ label: 'Script Name', value: FF.getStyle('script-none').apply(text)},
{ label: 'Fraktur Post', value: FF.getStyle('fraktur-none').apply(text)},
{ label: 'Fullwidth Post', value: FF.getStyle('fullwidth-none').apply(text)},
{ label: 'Circled Name', value: FF.getStyle('circled-none').apply(text)},
{ label: 'Small Caps Caption', value: FF.getStyle('small-caps-none').apply(text)},
{ label: 'Decorative Caption', value: '✦ ' + FF.getStyle('bold-none').apply(text) + ' ✦'},
{ label: 'Caption Idea', value: FB_CAPTIONS[Math.floor(Math.random() * FB_CAPTIONS.length)] + ' — ' + text}
];
rows.forEach(function (row) { addOutputRow(outEl, row.label, row.value);});
}

/* ================= SYMBOLS & DECORATIONS ================= */

var SYMBOLS = [
// Stars
{ ch: '★', name: 'Black Star', cat: 'Stars'}, { ch: '☆', name: 'White Star', cat: 'Stars'},
{ ch: '✦', name: 'Black 4-Pointed Star', cat: 'Stars'}, { ch: '✧', name: 'White 4-Pointed Star', cat: 'Stars'},
{ ch: '✩', name: 'Stress Outlined Star', cat: 'Stars'}, { ch: '✪', name: 'Circled White Star', cat: 'Stars'},
{ ch: '✫', name: 'Open Centre Star', cat: 'Stars'}, { ch: '✬', name: 'Black Centre Star', cat: 'Stars'},
{ ch: '✭', name: 'Outlined Black Star', cat: 'Stars'}, { ch: '✮', name: 'Heavy Outlined Star', cat: 'Stars'},
{ ch: '✯', name: 'Pinwheel Star', cat: 'Stars'}, { ch: '✰', name: 'Shadowed White Star', cat: 'Stars'},
{ ch: '⭐', name: 'Star Emoji', cat: 'Stars'}, { ch: '🌟', name: 'Glowing Star', cat: 'Stars'},
{ ch: '💫', name: 'Dizzy Symbol', cat: 'Stars'}, { ch: '✨', name: 'Sparkles', cat: 'Stars'},
{ ch: '⚝', name: 'Outlined Star', cat: 'Stars'}, { ch: '✵', name: 'Eight-Pointed Star', cat: 'Stars'},
{ ch: '✺', name: 'Twelve-Pointed Star', cat: 'Stars'}, { ch: '✹', name: 'Twelve-Pointed Black Star', cat: 'Stars'},
// Hearts
{ ch: '♥', name: 'Black Heart Suit', cat: 'Hearts'}, { ch: '❤', name: 'Heavy Black Heart', cat: 'Hearts'},
{ ch: '💖', name: 'Sparkling Heart', cat: 'Hearts'}, { ch: '💗', name: 'Growing Heart', cat: 'Hearts'},
{ ch: '💓', name: 'Beating Heart', cat: 'Hearts'}, { ch: '💕', name: 'Two Hearts', cat: 'Hearts'},
{ ch: '💘', name: 'Heart With Arrow', cat: 'Hearts'}, { ch: '💝', name: 'Heart With Ribbon', cat: 'Hearts'},
{ ch: '❣', name: 'Heart Exclamation', cat: 'Hearts'}, { ch: '💞', name: 'Revolving Hearts', cat: 'Hearts'},
{ ch: '💟', name: 'Heart Decoration', cat: 'Hearts'}, { ch: '🤍', name: 'White Heart', cat: 'Hearts'},
{ ch: '🖤', name: 'Black Heart', cat: 'Hearts'}, { ch: '💙', name: 'Blue Heart', cat: 'Hearts'},
{ ch: '💚', name: 'Green Heart', cat: 'Hearts'}, { ch: '💛', name: 'Yellow Heart', cat: 'Hearts'},
{ ch: '🧡', name: 'Orange Heart', cat: 'Hearts'}, { ch: '💜', name: 'Purple Heart', cat: 'Hearts'},
{ ch: '❤️‍🔥', name: 'Heart On Fire', cat: 'Hearts'}, { ch: '💔', name: 'Broken Heart', cat: 'Hearts'},
// Arrows
{ ch: '→', name: 'Right Arrow', cat: 'Arrows'}, { ch: '←', name: 'Left Arrow', cat: 'Arrows'},
{ ch: '↑', name: 'Up Arrow', cat: 'Arrows'}, { ch: '↓', name: 'Down Arrow', cat: 'Arrows'},
{ ch: '↔', name: 'Left Right Arrow', cat: 'Arrows'}, { ch: '↕', name: 'Up Down Arrow', cat: 'Arrows'},
{ ch: '➔', name: 'Heavy Wide-Headed Right Arrow', cat: 'Arrows'}, { ch: '➜', name: 'Heavy Round-Tipped Arrow', cat: 'Arrows'},
{ ch: '➤', name: 'Triangle-Headed Right Arrow', cat: 'Arrows'}, { ch: '➢', name: 'Triangle-Headed Right Arrow', cat: 'Arrows'},
{ ch: '➣', name: 'Black Right Arrowhead', cat: 'Arrows'}, { ch: '➥', name: 'Heavy Black Curved Down Right Arrow', cat: 'Arrows'},
{ ch: '➦', name: 'Heavy Black Curved Up Right Arrow', cat: 'Arrows'}, { ch: '➧', name: 'Squiggle Arrow', cat: 'Arrows'},
{ ch: '➨', name: 'Heavy Black Concave Arrow', cat: 'Arrows'}, { ch: '➩', name: 'Right Shaded Arrow', cat: 'Arrows'},
{ ch: '➪', name: 'Rightwards Arrow With Hook', cat: 'Arrows'}, { ch: '➫', name: 'Rightwards Arrow With Loop', cat: 'Arrows'},
{ ch: '➬', name: 'Leftwards Arrow With Loop', cat: 'Arrows'}, { ch: '➭', name: 'Rightwards Arrow', cat: 'Arrows'},
// Crowns
{ ch: '♔', name: 'White Chess King', cat: 'Crowns'}, { ch: '♕', name: 'White Chess Queen', cat: 'Crowns'},
{ ch: '♖', name: 'White Chess Rook', cat: 'Crowns'}, { ch: '♗', name: 'White Chess Bishop', cat: 'Crowns'},
{ ch: '♘', name: 'White Chess Knight', cat: 'Crowns'}, { ch: '♚', name: 'Black Chess King', cat: 'Crowns'},
{ ch: '♛', name: 'Black Chess Queen', cat: 'Crowns'}, { ch: '♜', name: 'Black Chess Rook', cat: 'Crowns'},
{ ch: '👑', name: 'Crown Emoji', cat: 'Crowns'}, { ch: '🤴', name: 'Prince', cat: 'Crowns'},
{ ch: '👸', name: 'Princess', cat: 'Crowns'}, { ch: '💎', name: 'Gem Stone', cat: 'Crowns'},
// Gaming
{ ch: '🎮', name: 'Video Game Controller', cat: 'Gaming'}, { ch: '🕹️', name: 'Joystick', cat: 'Gaming'},
{ ch: '🎯', name: 'Direct Hit Target', cat: 'Gaming'}, { ch: '🏆', name: 'Trophy', cat: 'Gaming'},
{ ch: '🥇', name: '1st Place Medal', cat: 'Gaming'}, { ch: '🥈', name: '2nd Place Medal', cat: 'Gaming'},
{ ch: '🥉', name: '3rd Place Medal', cat: 'Gaming'}, { ch: '⚔️', name: 'Crossed Swords', cat: 'Gaming'},
{ ch: '🛡️', name: 'Shield', cat: 'Gaming'}, { ch: '🎲', name: 'Game Die', cat: 'Gaming'},
{ ch: '🎰', name: 'Slot Machine', cat: 'Gaming'}, { ch: '👾', name: 'Alien Monster', cat: 'Gaming'},
{ ch: '🤖', name: 'Robot', cat: 'Gaming'}, { ch: '💀', name: 'Skull', cat: 'Gaming'},
{ ch: '☠️', name: 'Skull And Crossbones', cat: 'Gaming'}, { ch: '🎖️', name: 'Military Medal', cat: 'Gaming'},
{ ch: '🏅', name: 'Sports Medal', cat: 'Gaming'}, { ch: '🗡️', name: 'Dagger', cat: 'Gaming'},
{ ch: '🔫', name: 'Water Pistol', cat: 'Gaming'}, { ch: '🎪', name: 'Circus Tent', cat: 'Gaming'},
// Brackets
{ ch: '〈〉', name: 'Angle Brackets', cat: 'Brackets'}, { ch: '《》', name: 'Double Angle Brackets', cat: 'Brackets'},
{ ch: '「」', name: 'Corner Brackets', cat: 'Brackets'}, { ch: '『』', name: 'White Corner Brackets', cat: 'Brackets'},
{ ch: '', name: 'Black Lenticular Brackets', cat: 'Brackets'}, { ch: '〔〕', name: 'Tortoise Shell Brackets', cat: 'Brackets'},
{ ch: '〘〙', name: 'White Tortoise Shell Brackets', cat: 'Brackets'}, { ch: '〚〛', name: 'Square Brackets', cat: 'Brackets'},
{ ch: '⦅⦆', name: 'White Parenthesis', cat: 'Brackets'}, { ch: '❰❱', name: 'Heavy Angle Brackets', cat: 'Brackets'},
{ ch: '❴❵', name: 'Heavy Curly Brackets', cat: 'Brackets'}, { ch: '⟦⟧', name: 'Mathematical Brackets', cat: 'Brackets'},
{ ch: '⟪⟫', name: 'Mathematical Angle Brackets', cat: 'Brackets'}, { ch: '⸨⸩', name: 'Double Parentheses', cat: 'Brackets'},
{ ch: '❬❭', name: 'Medium Angle Brackets', cat: 'Brackets'}, { ch: '﹝﹞', name: 'Small Brackets', cat: 'Brackets'},
{ ch: '꧁꧂', name: 'Javanese Brackets', cat: 'Brackets'}, { ch: '༺༻', name: 'Tibetan Brackets', cat: 'Brackets'},
{ ch: '༼༽', name: 'Tibetan Parentheses', cat: 'Brackets'}, { ch: '«»', name: 'Guillemets', cat: 'Brackets'},
// Separators
{ ch: '─', name: 'Box Drawings Light Horizontal', cat: 'Separators'}, { ch: '━', name: 'Box Drawings Heavy Horizontal', cat: 'Separators'},
{ ch: '│', name: 'Box Drawings Light Vertical', cat: 'Separators'}, { ch: '┃', name: 'Box Drawings Heavy Vertical', cat: 'Separators'},
{ ch: '┄', name: 'Box Drawings Light Triple Dash Horizontal', cat: 'Separators'}, { ch: '┅', name: 'Box Drawings Heavy Triple Dash Horizontal', cat: 'Separators'},
{ ch: '┈', name: 'Box Drawings Light Quadruple Dash Horizontal', cat: 'Separators'}, { ch: '┉', name: 'Box Drawings Heavy Quadruple Dash Horizontal', cat: 'Separators'},
{ ch: '═', name: 'Box Drawings Double Horizontal', cat: 'Separators'}, { ch: '║', name: 'Box Drawings Double Vertical', cat: 'Separators'},
{ ch: '•', name: 'Bullet', cat: 'Separators'}, { ch: '·', name: 'Middle Dot', cat: 'Separators'},
{ ch: '✦', name: 'Black Star Separator', cat: 'Separators'}, { ch: '❖', name: 'Black Diamond Minus White X', cat: 'Separators'},
{ ch: '✧', name: 'White Star Separator', cat: 'Separators'}, { ch: '❀', name: 'White Florette Separator', cat: 'Separators'},
{ ch: '✿', name: 'Black Florette Separator', cat: 'Separators'}, { ch: '❁', name: 'Eight Petalled Outlined Florette', cat: 'Separators'},
{ ch: '·•·', name: 'Dot Bullet Dot', cat: 'Separators'}, { ch: '—', name: 'Em Dash', cat: 'Separators'},
// Aesthetic
{ ch: '𓆩', name: 'Aesthetic Bracket Left', cat: 'Aesthetic'}, { ch: '𓆪', name: 'Aesthetic Bracket Right', cat: 'Aesthetic'},
{ ch: '˚', name: 'Ring Above', cat: 'Aesthetic'}, { ch: '₊', name: 'Subscript Plus', cat: 'Aesthetic'},
{ ch: '·', name: 'Aesthetic Dot', cat: 'Aesthetic'}, { ch: '❥', name: 'Rotated Floral Heart Bullet', cat: 'Aesthetic'},
{ ch: '♡', name: 'White Heart Suit', cat: 'Aesthetic'}, { ch: 'ღ', name: 'Georgian Letter', cat: 'Aesthetic'},
{ ch: 'ʚ', name: 'Aesthetic Bracket Open', cat: 'Aesthetic'}, { ch: 'ɞ', name: 'Aesthetic Bracket Close', cat: 'Aesthetic'},
{ ch: '۵', name: 'Aesthetic Five', cat: 'Aesthetic'}, { ch: '꒰', name: 'Aesthetic Parenthesis Left', cat: 'Aesthetic'},
{ ch: '꒱', name: 'Aesthetic Parenthesis Right', cat: 'Aesthetic'}, { ch: '✧･ﾟ', name: 'Sparkle Text', cat: 'Aesthetic'},
{ ch: '˗ˏˋ', name: 'Aesthetic Quote Left', cat: 'Aesthetic'}, { ch: 'ˎˊ˗', name: 'Aesthetic Quote Right', cat: 'Aesthetic'},
{ ch: '｡', name: 'Aesthetic Period', cat: 'Aesthetic'}, { ch: 'ﾟ', name: 'Aesthetic Degree', cat: 'Aesthetic'},
{ ch: 'ꕤ', name: 'Aesthetic Flower', cat: 'Aesthetic'}, { ch: '✿', name: 'Aesthetic Florette', cat: 'Aesthetic'},
// Special
{ ch: '©', name: 'Copyright Sign', cat: 'Special'}, { ch: '®', name: 'Registered Sign', cat: 'Special'},
{ ch: '™', name: 'Trade Mark Sign', cat: 'Special'}, { ch: '§', name: 'Section Sign', cat: 'Special'},
{ ch: '¶', name: 'Pilcrow Sign', cat: 'Special'}, { ch: '†', name: 'Dagger', cat: 'Special'},
{ ch: '‡', name: 'Double Dagger', cat: 'Special'}, { ch: '…', name: 'Horizontal Ellipsis', cat: 'Special'},
{ ch: '′', name: 'Prime', cat: 'Special'}, { ch: '″', name: 'Double Prime', cat: 'Special'},
{ ch: '※', name: 'Reference Mark', cat: 'Special'}, { ch: '÷', name: 'Division Sign', cat: 'Special'},
{ ch: '±', name: 'Plus-Minus Sign', cat: 'Special'}, { ch: '∞', name: 'Infinity', cat: 'Special'},
{ ch: '≠', name: 'Not Equal To', cat: 'Special'}, { ch: '≤', name: 'Less-Than Or Equal To', cat: 'Special'},
{ ch: '≥', name: 'Greater-Than Or Equal To', cat: 'Special'}, { ch: 'π', name: 'Greek Pi', cat: 'Special'},
{ ch: 'Ω', name: 'Greek Omega', cat: 'Special'}, { ch: '∆', name: 'Increment', cat: 'Special'}
];

var SYMBOL_CATEGORIES = ['All', 'Stars', 'Hearts', 'Arrows', 'Crowns', 'Gaming', 'Brackets', 'Separators', 'Aesthetic', 'Special'];

function renderSymbols(filterText, category) {
var grid = document.getElementById('symbols-grid');
if (!grid) return;
var q = (filterText || '').toLowerCase().trim();
grid.innerHTML = '';
var shown = 0;
SYMBOLS.forEach(function (sym) {
if (category && category!== 'All' && sym.cat!== category) return;
if (q && sym.name.toLowerCase().indexOf(q) === -1 && sym.ch.indexOf(q) === -1) return;
var btn = document.createElement('button');
btn.type = 'button';
btn.className = 'symbol-btn';
btn.textContent = sym.ch;
btn.title = sym.name + ' — click to copy';
btn.setAttribute('aria-label', sym.name + ', click to copy');
btn.addEventListener('click', function () { copyText(sym.ch, sym.ch + ' copied!');});
grid.appendChild(btn);
shown++;
});
var countEl = document.getElementById('symbols-count');
if (countEl) countEl.textContent = shown + ' of ' + SYMBOLS.length + ' symbols';
if (shown === 0) {
grid.innerHTML = '<div class="empty-state">No symbols match your search.</div>';
}
}

/* ---------- public API + wiring ---------- */

window.FancyGenerators = {
buildBio: buildBio,
buildWhatsApp: buildWhatsApp,
buildGaming: buildGaming,
buildFacebook: buildFacebook,
renderSymbols: renderSymbols,
SYMBOLS: SYMBOLS,
SYMBOL_CATEGORIES: SYMBOL_CATEGORIES
};

function wire() {
['bio-name', 'bio-line1', 'bio-line2'].forEach(function (id) {
var el = document.getElementById(id);
if (el) el.addEventListener('input', buildBio);
});
var bioTpl = document.getElementById('bio-template');
if (bioTpl) { bioTpl.addEventListener('input', buildBio); bioTpl.addEventListener('change', buildBio); }
var wa = document.getElementById('wa-input');
if (wa) wa.addEventListener('input', buildWhatsApp);
var fb = document.getElementById('fb-input');
if (fb) fb.addEventListener('input', buildFacebook);
var gameBtn = document.getElementById('game-generate');
if (gameBtn) gameBtn.addEventListener('click', buildGaming);
var gameInput = document.getElementById('game-input');
if (gameInput) gameInput.addEventListener('input', buildGaming);
var gameStyle = document.getElementById('game-style');
if (gameStyle) gameStyle.addEventListener('change', buildGaming);
var symSearch = document.getElementById('symbols-search');
if (symSearch) symSearch.addEventListener('input', function () {
renderSymbols(symSearch.value, currentSymbolCategory());
});
var symCats = document.getElementById('symbols-categories');
if (symCats) {
SYMBOL_CATEGORIES.forEach(function (cat) {
var b = document.createElement('button');
b.type = 'button';
b.className = 'pill';
b.textContent = cat;
b.setAttribute('aria-pressed', cat === 'All'? 'true': 'false');
b.addEventListener('click', function () {
symCats.querySelectorAll('.pill').forEach(function (p) { p.setAttribute('aria-pressed', 'false');});
b.setAttribute('aria-pressed', 'true');
var s = document.getElementById('symbols-search');
renderSymbols(s? s.value: '', cat);
});
symCats.appendChild(b);
});
}
buildBio();
buildWhatsApp();
buildFacebook();
buildGaming();
renderSymbols('', 'All');
}

function currentSymbolCategory() {
var symCats = document.getElementById('symbols-categories');
if (!symCats) return 'All';
var active = symCats.querySelector('.pill[aria-pressed="true"]');
return active? active.textContent: 'All';
}

if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', wire);
} else {
wire();
}
})();
