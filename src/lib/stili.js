// Stili visivi dell'app (Taccuino + 27 stili alternativi) e preferenze locali di stile/tema.
// Modulo puro senza stato Svelte: le classi CSS corrispondenti stanno in src/styles/stili.css.

export const STILI = [
  ['taccuino', 'Taccuino', 'carta, inchiostro e matita rossa', ['#f3ece0', '#1f2638', '#c3502f'], "'Gloock'"],
  ['archivio', "Archivio d'atelier", 'cartellini netti e timbri', ['#f1ebe0', '#2a2622', '#b0432b'], "'Big Shoulders Display'"],
  ['erbario', 'Erbario', 'quaderno di botanica', ['#e9efe3', '#4a3628', '#b98b2e'], "'Cormorant Garamond'"],
  ['cianotipia', 'Blu di Prussia', 'cianotipia blu e giallo', ['#16336f', '#eef3fb', '#f1d24a'], "'Playfair Display'"],
  ['svizzera', 'Rivista svizzera', 'griglia e un solo rosso', ['#fafafa', '#141414', '#e0262b'], "'Inter Tight'"],
  ['terracotta', 'Studio terracotta', 'argilla e oliva', ['#f1e1cf', '#5a3423', '#6f8a35'], "'Fraunces'"],
  ['macchina', 'Macchina da scrivere', 'monospazio e nastro rosso', ['#e8e6e0', '#24272f', '#c8302d'], "'Courier Prime'"],
  ['bauhaus', 'Bauhaus', 'forme e primari', ['#f4efe0', '#1d1e24', '#2f5fd0'], "'Jost'"],
  ['notturno', 'Notturno da lettura', 'serif grande, morbido', ['#221d18', '#d7c9b0', '#c58a5b'], "'Literata'"],
  ['riso', 'Risografia', 'rosa e verde acqua sfalsati', ['#f7f4ec', '#36305e', '#ec3f8f'], "'Anton'"],
  ['ufficio70', "Ufficio anni '70", 'beige e arancio bruciato', ['#efdfc0', '#4a3423', '#cf6417'], "'Rubik'"],
  ['miniato', 'Manoscritto miniato', 'capilettera, rosso e oro', ['#f2e6cf', '#4c3523', '#b8352a'], "'UnifrakturMaguntia'"],
  ['brutale', 'Brutalismo web', 'bordi neri, ombre dure', ['#ffffff', '#000000', '#3a3fe0'], "'Archivo Black'"],
  ['wabi', 'Wabi-sabi', 'vuoto, carta di riso, un sigillo', ['#f6f3ec', '#2d2924', '#c8392b'], "'Shippori Mincho'"],
  ['carta-topo', 'Cartografia', 'curve di livello, verde e azzurro', ['#eff3e3', '#2e4a40', '#3f80b8'], "'Alegreya Sans SC'"],
  ['lavagna', 'Lavagna', 'gesso, quadretti, a mano', ['#2d4a3c', '#f2f1ea', '#f1d36b'], "'Cabin Sketch'"],
  ['deco', 'Art déco', 'nero e oro, simmetria', ['#161c19', '#efe6d0', '#c9a24a'], "'Poiret One'"],
  ['giornale', "Giornale d'epoca", 'prima pagina, filetti doppi', ['#f1ede2', '#1e1c19', '#b0302a'], "'Playfair Display'"],
  ['terminale', 'Terminale retrò', 'fosfori verdi, cursore', ['#0f1d14', '#7cf08a', '#f2d36b'], "'VT323'"],
  ['origami', 'Origami', 'angoli piegati, carta colorata', ['#fbf3f1', '#3d3a5c', '#e2766c'], "'Quicksand'"],
  ['vetrata', 'Vetrata', 'piombo e colori pieni', ['#f5efe2', '#1b1d33', '#3346b0'], "'Cinzel'"],
  ['scandinavo', 'Scandinavo', 'legno chiaro, morbido', ['#f8f5ef', '#3e4450', '#6b9c87'], "'Nunito'"],
  ['fumetto', 'Fumetto', 'contorni neri, retino', ['#fdf8df', '#1a1a1a', '#e2342b'], "'Bangers'"],
  ['polaroid', 'Polaroid', 'cornici bianche, didascalie a mano', ['#ece6dd', '#3a3530', '#d0673e'], "'Caveat'"],
  ['pop', 'Pop art', 'primari pieni, retino grande', ['#f8f3df', '#1a1a1a', '#e3262f'], "'Bungee'"],
  ['acquerello', 'Acquerello', 'macchie sfumate, bordi morbidi', ['#f8f6f0', '#3a4568', '#5b86c9'], "'Kalam'"],
  ['tipografia', 'Caratteri mobili', 'legno, inchiostro sfalsato', ['#ece2cf', '#3b2e24', '#c2412f'], "'Alfa Slab One'"],
  ['liberty', 'Liberty', 'linee curve, salvia e oro', ['#f0efe0', '#2e4636', '#bf9a4a'], "'Federo'"],
];

export function leggiStileSalvato() {
  try { return localStorage.getItem('psy:stile') || 'taccuino'; } catch (e) { return 'taccuino'; }
}

export function applicaStileDom(s) {
  if (!s || s === 'taccuino') delete document.documentElement.dataset.stile;
  else document.documentElement.dataset.stile = s;
  try {
    if (!s || s === 'taccuino') localStorage.removeItem('psy:stile');
    else localStorage.setItem('psy:stile', s);
  } catch (e) { /* niente */ }
}

export function applicaTemaDom(t) {
  if (t === 'auto') delete document.documentElement.dataset.tema;
  else document.documentElement.dataset.tema = t;
  try {
    if (t === 'auto') localStorage.removeItem('psy:tema');
    else localStorage.setItem('psy:tema', t);
  } catch (e) { /* niente */ }
}
