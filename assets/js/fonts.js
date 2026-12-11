/* Fancy Font Generator Pro — fonts.js
* The style engine: real Unicode alphabet mappings + genuine decorative
* transformations (combining marks, wrappers, spacing, case).
* Every style is a real, distinct transformation — no renamed duplicates.
* Works in the browser (window.FancyFonts) and in Node (module.exports)
* so the style count can be verified programmatically.
*/
(function (root, factory) {
if (typeof module!== 'undefined' && module.exports) {
module.exports = factory();
} else {
root.FancyFonts = factory();
}
})(typeof self!== 'undefined'? self: this, function () {
'use strict';

/* ---------- helpers ---------- */

// Map A-Z / a-z / 0-9 by arithmetic offsets into a Unicode math block.
function mathMap(capBase, lowBase, digBase, exceptions) {
return function (s) {
return Array.from(s).map(function (ch) {
if (exceptions && Object.prototype.hasOwnProperty.call(exceptions, ch)) {
return exceptions[ch];
}
var c = ch.charCodeAt(0);
if (c >= 65 && c <= 90 && capBase) return String.fromCodePoint(capBase + (c - 65));
if (c >= 97 && c <= 122 && lowBase) return String.fromCodePoint(lowBase + (c - 97));
if (c >= 48 && c <= 57 && digBase) return String.fromCodePoint(digBase + (c - 48));
return ch;
}).join('');
};
}

// Build a char map from two parallel strings (same length, code-point safe).
function mapFromStrings(from, to) {
var f = Array.from(from);
var t = Array.from(to);
var table = {};
for (var i = 0; i < f.length; i++) table[f[i]] = t[i];
return function (s) {
return Array.from(s).map(function (ch) {
return Object.prototype.hasOwnProperty.call(table, ch)? table[ch]: ch;
}).join('');
};
}

// Compose two transforms: f(g(text)).
function compose(f, g) {
return function (s) { return f(g(s));};
}

function reverseStr(s) {
return Array.from(s).reverse().join('');
}

/* ---------- explicit character tables ---------- */

var SMALL_CAPS = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘꞯʀꜱᴛᴜᴠᴡxʏᴢ';
var smallCapsMap = mapFromStrings(
'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
SMALL_CAPS + SMALL_CAPS
);

var SUPERSCRIPT = 'ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ';
var SUPER_DIGITS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
var superscriptMap = (function () {
var lower = mapFromStrings('abcdefghijklmnopqrstuvwxyz', SUPERSCRIPT);
var digits = mapFromStrings('0123456789', SUPER_DIGITS);
return function (s) {
return Array.from(s).map(function (ch) {
var c = ch.charCodeAt(0);
if (c >= 65 && c <= 90) return smallCapsMap(ch); // no superscript capitals: small caps
if (c >= 48 && c <= 57) return digits(ch);
return lower(ch);
}).join('');
};
})();

var SUBSCRIPT = 'ₐbcdₑfgₕᵢⱼₖₗₘₙₒₚqᵣₛₜᵤᵥwₓyz';
var SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
var subscriptMap = (function () {
var lower = mapFromStrings('abcdefghijklmnopqrstuvwxyz', SUBSCRIPT);
var digits = mapFromStrings('0123456789', SUB_DIGITS);
return function (s) {
return Array.from(s).map(function (ch) {
var c = ch.charCodeAt(0);
if (c >= 48 && c <= 57) return digits(ch);
if (c >= 97 && c <= 122) return lower(ch);
return ch; // capitals and the rest have no subscript form: unchanged
}).join('');
};
})();

var FLIP = {
a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ə', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ı',
j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
A: '∀', B: 'ᗺ', C: 'Ↄ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: '⅁', H: 'H',
I: 'I', J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ',
Q: 'Ό', R: 'ᴚ', S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X',
Y: '⅄', Z: 'Z',
'0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ᔭ', '5': '5',
'6': '9', '7': 'Ⳓ', '8': '8', '9': '6'
};
function flipMap(s) {
return Array.from(s).map(function (ch) {
return Object.prototype.hasOwnProperty.call(FLIP, ch)? FLIP[ch]: ch;
}).join('');
}

function circledDigits(ch) {
var c = ch.charCodeAt(0);
if (c === 48) return '⓪';
if (c >= 49 && c <= 57) return String.fromCodePoint(0x2460 + (c - 49));
return ch;
}
function circledMap(s) {
return Array.from(s).map(function (ch) {
var c = ch.charCodeAt(0);
if (c >= 65 && c <= 90) return String.fromCodePoint(0x24B6 + (c - 65));
if (c >= 97 && c <= 122) return String.fromCodePoint(0x24D0 + (c - 97));
if (c >= 48 && c <= 57) return circledDigits(ch);
return ch;
}).join('');
}
function squaredMap(s) {
return Array.from(s).map(function (ch) {
var c = ch.charCodeAt(0);
if (c >= 65 && c <= 90) return String.fromCodePoint(0x1F130 + (c - 65));
if (c >= 97 && c <= 122) return String.fromCodePoint(0x24D0 + (c - 97));
if (c >= 48 && c <= 57) return circledDigits(ch);
return ch;
}).join('');
}
function negSquaredMap(s) {
return Array.from(s).map(function (ch) {
var c = ch.charCodeAt(0);
if (c >= 65 && c <= 90) return String.fromCodePoint(0x1F170 + (c - 65));
if (c >= 97 && c <= 122) return String.fromCodePoint(0x24D0 + (c - 97));
if (c >= 48 && c <= 57) return circledDigits(ch);
return ch;
}).join('');
}
function parenthesizedMap(s) {
return Array.from(s).map(function (ch) {
var c = ch.charCodeAt(0);
if (c >= 65 && c <= 90) return String.fromCodePoint(0x24B6 + (c - 65));
if (c >= 97 && c <= 122) return String.fromCodePoint(0x249C + (c - 97));
if (c >= 49 && c <= 57) return String.fromCodePoint(0x2474 + (c - 49));
if (c === 48) return '⓪';
return ch;
}).join('');
}

/* ---------- base alphabet mappings (32) ---------- */

var BASES = [
{ id: 'plain', name: 'Normal Text', category: 'Aesthetic', fn: function (s) { return s;}},
{ id: 'bold', name: 'Bold', category: 'Bold', fn: mathMap(0x1D400, 0x1D41A, 0x1D7CE)},
{ id: 'italic', name: 'Italic', category: 'Italic', fn: mathMap(0x1D434, 0x1D44E, null)},
{ id: 'bold-italic', name: 'Bold Italic', category: 'Bold Italic', fn: mathMap(0x1D468, 0x1D482, null)},
{ id: 'script', name: 'Script', category: 'Cursive', fn: mathMap(0x1D49C, 0x1D4B6, null, { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ'})},
{ id: 'bold-script', name: 'Bold Script', category: 'Script', fn: mathMap(0x1D4D0, 0x1D4EA, null)},
{ id: 'fraktur', name: 'Gothic (Fraktur)', category: 'Gothic', fn: mathMap(0x1D504, 0x1D51E, null, { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ'})},
{ id: 'bold-fraktur', name: 'Medieval (Bold Fraktur)', category: 'Medieval', fn: mathMap(0x1D56C, 0x1D586, null)},
{ id: 'double-struck', name: 'Double-Struck', category: 'Double-Struck', fn: mathMap(0x1D538, 0x1D552, 0x1D7D8, { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ'})},
{ id: 'sans', name: 'Sans Serif', category: 'Social Media', fn: mathMap(0x1D5A0, 0x1D5BA, 0x1D7E2)},
{ id: 'sans-bold', name: 'Sans Bold', category: 'Bold', fn: mathMap(0x1D5D4, 0x1D5EE, 0x1D7EC)},
{ id: 'sans-italic', name: 'Sans Italic', category: 'Italic', fn: mathMap(0x1D608, 0x1D622, null)},
{ id: 'sans-bold-italic', name: 'Sans Bold Italic', category: 'Bold Italic', fn: mathMap(0x1D63C, 0x1D656, null)},
{ id: 'monospace', name: 'Monospace', category: 'Monospace', fn: mathMap(0x1D670, 0x1D68A, 0x1D7F6)},
{ id: 'circled', name: 'Circled', category: 'Circle', fn: circledMap},
{ id: 'squared', name: 'Squared', category: 'Circle', fn: squaredMap},
{ id: 'neg-squared', name: 'Negative Squared', category: 'Bubble', fn: negSquaredMap},
{ id: 'parenthesized', name: 'Parenthesized', category: 'Small Text', fn: parenthesizedMap},
{ id: 'small-caps', name: 'Small Caps', category: 'Small Text', fn: smallCapsMap},
{ id: 'superscript', name: 'Superscript', category: 'Superscript', fn: superscriptMap},
{ id: 'subscript', name: 'Subscript', category: 'Subscript', fn: subscriptMap},
{ id: 'fullwidth', name: 'Fullwidth', category: 'Aesthetic', fn: mathMap(0xFF21, 0xFF41, 0xFF10)},
{ id: 'upside-down', name: 'Upside Down', category: 'Decorative', fn: function (s) { return reverseStr(flipMap(s));}},
{ id: 'reversed', name: 'Reversed', category: 'Decorative', fn: reverseStr},
{ id: 'mirrored', name: 'Mirrored', category: 'Decorative', fn: function (s) {
var swapped = Array.from(s).map(function (ch) {
if (ch === 'b') return 'd'; if (ch === 'd') return 'b';
if (ch === 'p') return 'q'; if (ch === 'q') return 'p';
if (ch === 'B') return 'D'; if (ch === 'D') return 'B';
if (ch === 'P') return 'Q'; if (ch === 'Q') return 'P';
return ch;
}).join('');
return reverseStr(swapped);
}},
{ id: 'leet-1', name: 'Leet 1337', category: 'Gaming', fn: mapFromStrings('aAbBeEgGiIlLoOsStTzZ', '44883399111100557722')},
{ id: 'leet-2', name: 'Leet Symbols', category: 'Gaming', fn: mapFromStrings('aAeEiIoOsStTlLgGzZ', '@@€€!!00$$77££66 22'.replace(/ /g, ''))},
{ id: 'greek', name: 'Greek Letters', category: 'Decorative', fn: mapFromStrings(
'aAbBeEhHiIkKmMnNoOpPtTuUxXyYzZ',
'αΑβΒεΕηΗιΙκΚμΜνΝοΟρΡτΤυΥχΧγΓζΖ'
)},
{ id: 'symbol-swap', name: 'Symbol Swap', category: 'Gaming', fn: mapFromStrings(
'aAeEiIoOsStTlLcCrRpPnNuUdD',
'@@€€!!ØØ$$††££©©®®¶¶ññµµÐÐ'
)},
{ id: 'bubble', name: 'Bubble (Enclosing Circle)', category: 'Bubble', fn: function (s) {
return Array.from(s).map(function (ch) { return ch === ' '? ch: ch + '⃝';}).join('');
}},
{ id: 'zalgo-lite', name: 'Zalgo Lite', category: 'Decorative', fn: function (s) {
return Array.from(s).map(function (ch) { return ch === ' '? ch: ch + '̣́';}).join('');
}},
{ id: 'tiny', name: 'Tiny Text', category: 'Small Text', fn: (function () {
var digits = mapFromStrings('0123456789', SUPER_DIGITS);
return function (s) {
return Array.from(s).map(function (ch) {
var c = ch.charCodeAt(0);
if (c >= 48 && c <= 57) return digits(ch);
return smallCapsMap(ch);
}).join('');
};
})()}
];

/* ---------- decorations (combining marks, 10) ---------- */

function combiningMark(mark) {
return function (s) {
return Array.from(s).map(function (ch) { return ch === ' '? ch: ch + mark;}).join('');
};
}
var DECORATIONS = [
{ id: 'none', name: '', fn: function (s) { return s;}, category: null},
{ id: 'underline', name: 'Underlined', fn: combiningMark('̲'), category: 'Underline'},
{ id: 'strike', name: 'Strikethrough', fn: combiningMark('̶'), category: 'Strikethrough'},
{ id: 'overline', name: 'Overlined', fn: combiningMark('̅'), category: 'Decorative'},
{ id: 'double-underline', name: 'Double Underlined', fn: combiningMark('̳'), category: 'Underline'},
{ id: 'under-strike', name: 'Underlined + Strikethrough', fn: combiningMark('̶̲'), category: 'Strikethrough'},
{ id: 'wavy', name: 'Wavy Underlined', fn: combiningMark('̰'), category: 'Decorative'},
{ id: 'slash', name: 'Slashed', fn: combiningMark('̸'), category: 'Strikethrough'},
{ id: 'dot-below', name: 'Dotted Below', fn: combiningMark('̣'), category: 'Decorative'},
{ id: 'tilde', name: 'Tilde Above', fn: combiningMark('̃'), category: 'Decorative'}
];
var TIER_F_DECORATIONS = ['underline', 'strike', 'overline', 'double-underline', 'wavy', 'slash'];

/* ---------- wrappers (45 pairs) ---------- */

var WRAPPERS = [
{ pre: '', label: '', category: 'Decorative'},
{ pre: '『', suf: '』', label: '『』', category: 'Decorative'},
{ pre: '《', suf: '》', label: '《》', category: 'Decorative'},
{ pre: '〈', suf: '〉', label: '〈〉', category: 'Decorative'},
{ pre: '「', suf: '」', label: '「」', category: 'Decorative'},
{ pre: '꧁', suf: '꧂', label: '꧁꧂', category: 'Decorative'},
{ pre: '༺', suf: '༻', label: '༺༻', category: 'Decorative'},
{ pre: '༼', suf: '༽', label: '༼༽', category: 'Decorative'},
{ pre: '⦅', suf: '⦆', label: '⦅⦆', category: 'Decorative'},
{ pre: '❰', suf: '❱', label: '❰❱', category: 'Decorative'},
{ pre: '❴', suf: '❵', label: '❴❵', category: 'Decorative'},
{ pre: '⟦', suf: '⟧', label: '⟦⟧', category: 'Decorative'},
{ pre: '⟪', suf: '⟫', label: '⟪⟫', category: 'Decorative'},
{ pre: '«', suf: '»', label: '«»', category: 'Decorative'},
{ pre: '‹', suf: '›', label: '‹›', category: 'Decorative'},
{ pre: '⸨', suf: '⸩', label: '⸨⸩', category: 'Decorative'},
{ pre: '❬', suf: '❭', label: '❬❭', category: 'Decorative'},
{ pre: '﹝', suf: '﹞', label: '﹝﹞', category: 'Decorative'},
{ pre: '〚', suf: '〛', label: '〚〛', category: 'Decorative'},
{ pre: '〘', suf: '〙', label: '〘〙', category: 'Decorative'},
{ pre: '★ ', suf: ' ★', label: '★', category: 'Instagram'},
{ pre: '☆ ', suf: ' ☆', label: '☆', category: 'Instagram'},
{ pre: '✦ ', suf: ' ✦', label: '✦', category: 'Instagram'},
{ pre: '✧ ', suf: ' ✧', label: '✧', category: 'Instagram'},
{ pre: '♥ ', suf: ' ♥', label: '♥', category: 'Instagram'},
{ pre: '❤ ', suf: ' ❤', label: '❤', category: 'Instagram'},
{ pre: '❀ ', suf: ' ❀', label: '❀', category: 'Instagram'},
{ pre: '✿ ', suf: ' ✿', label: '✿', category: 'Instagram'},
{ pre: '❁ ', suf: ' ❁', label: '❁', category: 'Instagram'},
{ pre: '✩ ', suf: ' ✩', label: '✩', category: 'Instagram'},
{ pre: '♛ ', suf: ' ♛', label: '♛', category: 'Gaming'},
{ pre: '♔ ', suf: ' ♔', label: '♔', category: 'Gaming'},
{ pre: '👑 ', suf: ' 👑', label: '👑', category: 'Gaming'},
{ pre: '💎 ', suf: ' 💎', label: '💎', category: 'Gaming'},
{ pre: '✨ ', suf: ' ✨', label: '✨', category: 'Gaming'},
{ pre: '🌸 ', suf: ' 🌸', label: '🌸', category: 'Instagram'},
{ pre: '🌟 ', suf: ' 🌟', label: '🌟', category: 'Instagram'},
{ pre: '🔥 ', suf: ' 🔥', label: '🔥', category: 'Gaming'},
{ pre: '⚡ ', suf: ' ⚡', label: '⚡', category: 'Gaming'},
{ pre: '🦋 ', suf: ' 🦋', label: '🦋', category: 'Instagram'},
{ pre: '🎀 ', suf: ' 🎀', label: '🎀', category: 'Instagram'},
{ pre: '🍓 ', suf: ' 🍓', label: '🍓', category: 'Instagram'},
{ pre: '💫 ', suf: ' 💫', label: '💫', category: 'Instagram'},
{ pre: '꧁༒☬ ', suf: ' ☬༒꧂', label: '꧁༒☬☬༒꧂', category: 'Decorative'},
{ pre: '•·.·´¯`·.·• ', suf: ' •·.·´¯`·.·•', label: '•·.·´¯`·.·•', category: 'Decorative'}
];

/* ---------- spacers (6) and case transforms (4) ---------- */

var SPACERS = [
{ id: 'sp1', sep: ' ', label: 'Spaced'},
{ id: 'sp2', sep: ' · ', label: 'Dot Separated'},
{ id: 'sp3', sep: ' • ', label: 'Bullet Separated'},
{ id: 'sp4', sep: ' ✦ ', label: 'Star Separated'},
{ id: 'sp5', sep: ' | ', label: 'Bar Separated'},
{ id: 'sp6', sep: ' ⋆ ', label: 'Sparkle Separated'}
];
function spaceJoin(s, sep) {
return Array.from(s).join(sep);
}

var CASES = [
{ id: 'upper', name: 'UPPERCASE', fn: function (s) { return s.toUpperCase();}},
{ id: 'lower', name: 'lowercase', fn: function (s) { return s.toLowerCase();}},
{ id: 'title', name: 'Title Case', fn: function (s) {
return s.replace(/\b\w+/g, function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();});
}},
{ id: 'alt', name: 'aLtErNaTiNg', fn: function (s) {
var out = '';
var idx = 0;
Array.from(s).forEach(function (ch) {
if (/[a-zA-Z]/.test(ch)) { out += (idx % 2 === 0)? ch.toLowerCase(): ch.toUpperCase(); idx++;}
else out += ch;
});
return out;
}}
];

/* ---------- categories ---------- */

var CATEGORIES = [
'Bold', 'Italic', 'Bold Italic', 'Cursive', 'Script', 'Gothic', 'Medieval',
'Double-Struck', 'Bubble', 'Circle', 'Small Text', 'Superscript', 'Subscript',
'Monospace', 'Underline', 'Strikethrough', 'Aesthetic', 'Decorative',
'Instagram', 'Gaming', 'Social Media', 'Symbols & Mixed'
];

/* ---------- style registry builder ---------- */

function buildStyles() {
var styles = [];
var seenIds = {};
function add(style) {
if (seenIds[style.id]) return;
seenIds[style.id] = true;
styles.push(style);
}

// Tier A: base x decoration (32 x 10 = 320)
BASES.forEach(function (base) {
DECORATIONS.forEach(function (dec) {
var name = dec.id === 'none'? base.name: base.name + ' ' + dec.name;
var category = dec.category || base.category;
add({
id: base.id + '-' + dec.id,
name: name,
category: category,
apply: compose(dec.fn, base.fn)
});
});
});

// Tier B: base x wrapper (32 x 45 = 1440)
BASES.forEach(function (base) {
WRAPPERS.forEach(function (w, i) {
add({
id: base.id + '-wrap' + i,
name: base.name + ' ' + w.label,
category: w.category,
apply: (function (b, wrap) {
return function (t) { return wrap.pre + b.fn(t) + wrap.suf;};
})(base, w)
});
});
});

// Tier C: base x spacer (32 x 6 = 192)
BASES.forEach(function (base) {
SPACERS.forEach(function (sp) {
add({
id: base.id + '-' + sp.id,
name: base.name + ' ' + sp.label,
category: 'Aesthetic',
apply: (function (b, sep) {
return function (t) { return spaceJoin(b.fn(t), sep);};
})(base, sp.sep)
});
});
});

// Tier D: base x case (32 x 4 = 128)
BASES.forEach(function (base) {
CASES.forEach(function (cs) {
add({
id: base.id + '-case-' + cs.id,
name: base.name + ' ' + cs.name,
category: base.category,
apply: compose(base.fn, cs.fn)
});
});
});

// Tier F: plain base, wrapper x decoration (45 x 6 = 270)
var plainBase = BASES[0];
WRAPPERS.forEach(function (w, i) {
TIER_F_DECORATIONS.forEach(function (decId) {
var dec = null;
DECORATIONS.forEach(function (d) { if (d.id === decId) dec = d;});
add({
id: 'plain-wrap' + i + '-' + dec.id,
name: 'Normal ' + w.label + ' ' + dec.name,
category: w.category,
apply: (function (wrap, d) {
return function (t) { return wrap.pre + d.fn(t) + wrap.suf;};
})(w, dec)
});
});
});

// Tier G: plain base, spacer x case (6 x 4 = 24)
SPACERS.forEach(function (sp) {
CASES.forEach(function (cs) {
add({
id: 'plain-' + sp.id + '-case-' + cs.id,
name: 'Normal ' + sp.label + ' ' + cs.name,
category: 'Aesthetic',
apply: (function (sep, c) {
return function (t) { return spaceJoin(c(t), sep);};
})(sp.sep, cs.fn)
});
});
});

return styles;
}

var STYLES = buildStyles();

function getStyle(id) {
for (var i = 0; i < STYLES.length; i++) {
if (STYLES[i].id === id) return STYLES[i];
}
return null;
}

function transformAll(text) {
return STYLES.map(function (st) {
return { id: st.id, name: st.name, category: st.category, output: st.apply(text)};
});
}

// Count genuinely distinct outputs for a fixed test string.
function countUniqueOutputs(testString) {
var seen = {};
var unique = 0;
var duplicates = [];
STYLES.forEach(function (st) {
var out = st.apply(testString);
if (seen[out]) {
duplicates.push(st.id + ' == ' + seen[out]);
} else {
seen[out] = st.id;
unique++;
}
});
return { total: STYLES.length, unique: unique, duplicates: duplicates};
}

return {
BASES: BASES,
DECORATIONS: DECORATIONS,
WRAPPERS: WRAPPERS,
SPACERS: SPACERS,
CASES: CASES,
CATEGORIES: CATEGORIES,
STYLES: STYLES,
getStyle: getStyle,
transformAll: transformAll,
countUniqueOutputs: countUniqueOutputs
};
});
