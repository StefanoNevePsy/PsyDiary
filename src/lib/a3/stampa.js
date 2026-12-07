// Generatori puri di HTML A4 escapato (schede operative e laboratori interattivi)
// e helper di stampa tramite <iframe> nascosto con srcdoc (compatibile con CSP).

export function escHtml(testo) {
  return String(testo ?? '').replace(/[&<>"']/g, (c) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[c] || c;
  });
}

export const ILLUSTRAZIONI_LAB_DATA = {
  chat: {
    etichetta: 'Fumetti di una chat digitale',
    svgInner:
      '<rect x="14" y="18" width="110" height="38" rx="10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M30 56l-8 12 18-12" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="28" y1="33" x2="104" y2="33" stroke="currentColor" stroke-width="2.2"/><line x1="28" y1="44" x2="82" y2="44" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2"/><rect x="76" y="72" width="110" height="38" rx="10" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2"/><line x1="90" y1="88" x2="168" y2="88" stroke="currentColor" stroke-width="2.2"/><line x1="90" y1="99" x2="146" y2="99" stroke="currentColor" stroke-width="2.2"/>',
  },
  barattolo: {
    etichetta: 'Barattolo di matite chiuso e mani vicine',
    svgInner:
      '<rect x="64" y="34" width="72" height="72" rx="10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="58" y="20" width="84" height="14" rx="4" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.4"/><line x1="84" y1="48" x2="84" y2="92" stroke="currentColor" stroke-width="2"/><line x1="100" y1="44" x2="100" y2="92" stroke="var(--lab-spot,#b23a23)" stroke-width="2"/><line x1="116" y1="50" x2="116" y2="92" stroke="currentColor" stroke-width="2"/>',
  },
  turno: {
    etichetta: 'Foglio a righe con segno di ripresa alla seconda riga',
    svgInner:
      '<rect x="44" y="16" width="112" height="92" rx="8" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="60" y1="38" x2="140" y2="38" stroke="currentColor" stroke-width="2"/><line x1="60" y1="56" x2="140" y2="56" stroke="var(--lab-spot,#b23a23)" stroke-width="3"/><circle cx="52" cy="56" r="4" fill="var(--lab-spot,#b23a23)"/><line x1="60" y1="74" x2="132" y2="74" stroke="currentColor" stroke-width="2"/><line x1="60" y1="92" x2="112" y2="92" stroke="currentColor" stroke-width="2"/>',
  },
  ghiaccio: {
    etichetta: 'Cubetto o lastra di ghiaccio che si fende',
    svgInner:
      '<polygon points="48,32 132,24 156,52 142,96 58,100 38,68" fill="none" stroke="currentColor" stroke-width="2.4"/><polyline points="98,27 88,54 106,68 92,98" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.8"/><line x1="62" y1="46" x2="78" y2="48" stroke="currentColor" stroke-width="1.8"/>',
  },
  torre: {
    etichetta: 'Blocchi di una torre da costruzione',
    svgInner:
      '<rect x="44" y="84" width="46" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="96" y="84" width="46" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="64" y="56" width="52" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="88" y="28" width="46" height="22" rx="3" transform="rotate(14 111 39)" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.4"/>',
  },
  telefono: {
    etichetta: 'Schermo di smartphone con notifica',
    svgInner:
      '<rect x="68" y="14" width="64" height="96" rx="10" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="90" y1="23" x2="110" y2="23" stroke="currentColor" stroke-width="2"/><rect x="78" y="38" width="44" height="24" rx="5" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2"/><circle cx="100" cy="96" r="4" fill="currentColor"/>',
  },
  stop: {
    etichetta: 'Segnale ottagonale di pausa e stop',
    svgInner:
      '<polygon points="78,18 122,18 148,44 148,80 122,106 78,106 52,80 52,44" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.8"/><line x1="88" y1="44" x2="88" y2="80" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><line x1="112" y1="44" x2="112" y2="80" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
  },
  timer: {
    etichetta: 'Cronometro da 30 secondi',
    svgInner:
      '<circle cx="100" cy="66" r="40" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="86" y1="16" x2="114" y2="16" stroke="currentColor" stroke-width="2.6"/><line x1="100" y1="16" x2="100" y2="26" stroke="currentColor" stroke-width="2.4"/><line x1="100" y1="66" x2="100" y2="38" stroke="var(--lab-spot,#b23a23)" stroke-width="2.8" stroke-linecap="round"/><line x1="100" y1="66" x2="122" y2="66" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="100" cy="66" r="4" fill="var(--lab-spot,#b23a23)"/>',
  },
  semaforo: {
    etichetta: 'Semaforo a tre luci per il timing',
    svgInner:
      '<rect x="78" y="14" width="44" height="96" rx="12" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="100" cy="36" r="10" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.4"/><circle cx="100" cy="62" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="100" cy="88" r="10" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="2.2"/>',
  },
  bolla: {
    etichetta: 'Bolla di spazio personale e distanza comoda',
    svgInner:
      '<circle cx="80" cy="62" r="42" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2" stroke-dasharray="6 5"/><circle cx="80" cy="48" r="10" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M64 82c0-10 32-10 32 0" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="148" cy="48" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M134 80c0-9 28-9 28 0" fill="none" stroke="currentColor" stroke-width="2"/>',
  },
  batteria: {
    etichetta: 'Batteria energetica con tacche di carica',
    svgInner:
      '<rect x="34" y="34" width="122" height="56" rx="8" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="158" y="50" width="9" height="24" rx="2" fill="currentColor"/><rect x="44" y="44" width="24" height="36" rx="3" fill="var(--lab-spot,#b23a23)"/><rect x="74" y="44" width="24" height="36" rx="3" fill="currentColor" opacity="0.75"/><rect x="104" y="44" width="24" height="36" rx="3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3"/>',
  },
  iceberg: {
    etichetta: 'Iceberg con punta emersa e base sommersa',
    svgInner:
      '<line x1="18" y1="54" x2="182" y2="54" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2" stroke-dasharray="6 4"/><polygon points="78,54 100,20 124,54" fill="none" stroke="currentColor" stroke-width="2.4"/><polygon points="78,54 54,84 82,108 134,104 146,74 124,54" fill="none" stroke="currentColor" stroke-width="2.2" stroke-dasharray="4 3"/>',
  },
  dado: {
    etichetta: 'Dado con tre punti visibili per piste alternative',
    svgInner:
      '<rect x="56" y="20" width="84" height="84" rx="14" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="78" cy="42" r="6" fill="var(--lab-spot,#b23a23)"/><circle cx="98" cy="62" r="6" fill="var(--lab-spot,#b23a23)"/><circle cx="118" cy="82" r="6" fill="var(--lab-spot,#b23a23)"/>',
  },
  party: {
    etichetta: 'Quattro ruoli complementari intorno a un tavolo',
    svgInner:
      '<rect x="64" y="38" width="72" height="48" rx="8" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="100" cy="22" r="8" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2"/><circle cx="100" cy="102" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="44" cy="62" r="8" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="156" cy="62" r="8" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2"/>',
  },
  scudo: {
    etichetta: 'Scudo protettivo per confini e sicurezza',
    svgInner:
      '<path d="M100 16L150 34v32c0 24-22 40-50 48-28-8-50-24-50-48V34z" fill="none" stroke="currentColor" stroke-width="2.4"/><polyline points="82,62 96,76 122,48" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  cerchi: {
    etichetta: 'Cerchi concentrici di condivisione e confini',
    svgInner:
      '<circle cx="100" cy="62" r="46" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/><circle cx="100" cy="62" r="30" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="62" r="14" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.6"/><circle cx="100" cy="62" r="4" fill="var(--lab-spot,#b23a23)"/>',
  },
  bussola: {
    etichetta: 'Bussola di orientamento e valori',
    svgInner:
      '<circle cx="100" cy="62" r="42" fill="none" stroke="currentColor" stroke-width="2.2"/><polygon points="100,28 110,62 100,96 90,62" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="100,28 108,62 92,62" fill="var(--lab-spot,#b23a23)"/>',
  },
  cassetta: {
    etichetta: 'Cassetta degli attrezzi tascabile',
    svgInner:
      '<rect x="40" y="42" width="120" height="62" rx="8" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M76 42V28a6 6 0 0 1 6-6h36a6 6 0 0 1 6 6v14" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="40" y1="68" x2="160" y2="68" stroke="var(--lab-spot,#b23a23)" stroke-width="2.4"/><rect x="92" y="62" width="16" height="12" rx="2" fill="var(--lab-spot,#b23a23)"/>',
  },
  patto: {
    etichetta: 'Foglio di accordo condiviso con spunte',
    svgInner:
      '<rect x="50" y="18" width="100" height="88" rx="8" fill="none" stroke="currentColor" stroke-width="2.2"/><polyline points="66,44 74,52 88,36" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.6"/><line x1="98" y1="44" x2="134" y2="44" stroke="currentColor" stroke-width="2"/><polyline points="66,70 74,78 88,62" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.6"/><line x1="98" y1="70" x2="134" y2="70" stroke="currentColor" stroke-width="2"/>',
  },
  riparazione: {
    etichetta: 'Pezzi che si riavvicinano dopo un attrito',
    svgInner:
      '<rect x="34" y="42" width="54" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="112" y="42" width="54" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M88 62h24" stroke="var(--lab-spot,#b23a23)" stroke-width="3" stroke-dasharray="4 3"/><polyline points="104,54 112,62 104,70" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.4"/>',
  },
  consenso: {
    etichetta: 'Due scelte libere e concordate',
    svgInner:
      '<circle cx="72" cy="62" r="28" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="128" cy="62" r="28" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.2"/><polyline points="62,62 70,70 84,54" fill="none" stroke="currentColor" stroke-width="2.4"/><polyline points="118,62 126,70 140,54" fill="none" stroke="var(--lab-spot,#b23a23)" stroke-width="2.4"/>',
  },
};

export function svgIllustrazioneLab(chiave, className = 'photo-print') {
  const dato = ILLUSTRAZIONI_LAB_DATA[chiave];
  if (!dato) return '';
  return `<svg class="${escHtml(className)}" viewBox="0 0 200 124" role="img" aria-label="${escHtml(dato.etichetta)}">${dato.svgInner}</svg>`;
}

const ICONA_CARTA_PATH = {
  aula: 'M4 20h16M6 20V9l6-4 6 4v11M10 20v-5h4v5',
  chat: 'M4 5h16v11H9l-5 4V5z',
  pausa: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 9v6M14 9v6',
  entro: 'M15 4h4v16h-4M10 17l5-5-5-5M15 12H4',
  scambio: 'M5 6h10v7H8l-3 3V6zM12 13h7v5l-2-2h-5',
  saluto: 'M9 4H5v16h4M14 17l5-5-5-5M19 12H9',
  libro: 'M5 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H5V4zM19 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7V4z',
  gioco: 'M6 9h12a3 3 0 0 1 3 3v4a2 2 0 0 1-3 1.7L15 15H9l-3 2.7A2 2 0 0 1 3 16v-4a3 3 0 0 1 3-3zM8 12h2M9 11v2M15.5 12h.5M17.5 13h.5',
  musica: 'M9 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM19 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM9 18V6l10-2v12',
  cuore: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  scudo: 'M12 3l7 3v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3z',
  matita: 'M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5 4 20z',
  mano: 'M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7M17 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-2a5 5 0 0 1-5-5v-3a1.5 1.5 0 0 1 3 0',
  suono: 'M5 10h4l5-4v12l-5-4H5zM17 9a4 4 0 0 1 0 6M19.5 7a7 7 0 0 1 0 10',
  occhio: 'M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  lista: 'M9 7h11M9 12h11M9 17h11M4 7l1.5 1.5L7.5 6M4 12l1.5 1.5L7.5 11M4 17l1.5 1.5L7.5 16',
  aiuto: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM5.6 5.6l4.2 4.2M14.2 14.2l4.2 4.2M18.4 5.6l-4.2 4.2M9.8 14.2l-4.2 4.2',
  batteria: 'M3 8h16v8H3zM19 10h2v4h-2zM6 10.5v3M10 10.5v3',
  timer: 'M12 20a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15zM10 2.5h4M12 12.5V8.5',
  distanza: 'M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3',
  sole: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 3v2M12 19v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3 12h2M19 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  corpo: 'M12 6.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 10.5h10M12 10.5v6M9.5 21l2.5-4.5L14.5 21',
  mappa: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6zM9 4v14M15 6v14',
  users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19c.6-3 2.7-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16.5 10.5a2.5 2.5 0 1 0-1-4.8M17.5 14.8c2 .5 3 2 3.4 4.2',
};

export function svgIconaCarta(icona, size = 28) {
  const d = ICONA_CARTA_PATH[icona] || ICONA_CARTA_PATH.libro;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
}

const STILE_SCHEDE_A4 = `
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 18px; background: #e8dfcd; color: #1a2131; font: 13px/1.55 Arial, system-ui, sans-serif; }
  .foglio-attivita { background: #fbf8f2; border: 1px solid #d2c7b5; border-radius: 10px; padding: 24px 28px; max-width: 182mm; margin: 0 auto 20px; break-after: page; page-break-after: always; }
  .foglio-attivita:last-child { break-after: auto; page-break-after: auto; }
  .foglio-firma { display: flex; justify-content: space-between; font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #4f5563; border-bottom: 1px solid #b8ad9a; padding-bottom: 8px; }
  .foglio-titolo { display: flex; align-items: center; gap: 14px; margin: 14px 0 8px; }
  .foglio-titolo svg { color: #b23a23; flex: none; }
  .foglio-titolo h2 { font: 400 24px/1.15 Georgia, serif; margin: 0; }
  .foglio-consegna { font-size: 13px; color: #4f5563; margin: 0 0 12px; }
  .foglio-destinatario { display: flex; flex-wrap: wrap; gap: 10px 26px; padding: 10px 0; border-top: 1px solid #b8ad9a; border-bottom: 1px solid #b8ad9a; font-size: 12.5px; }
  .foglio-passi { display: flex; flex-wrap: wrap; gap: 10px; margin: 12px 0; font-size: 11px; color: #4f5563; }
  .foglio-passi span { flex: 1; min-width: 120px; }
  .foglio-passi b { color: #b23a23; margin-right: 4px; font-size: 13px; }
  .supporto-visivo { margin: 12px 0; break-inside: avoid; }
  .supporto-visivo h3 { font: 600 13.5px/1.35 Arial, sans-serif; margin: 0 0 4px; }
  .supporto-visivo > p { font-size: 11.5px; margin: 0 0 8px; color: #4f5563; }
  .carte-visive { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .carta-visiva { border: 1px dashed #b8ad9a; background: #fffdf8; border-radius: 6px; padding: 8px; display: flex; flex-direction: column; gap: 6px; }
  .carta-visiva svg { color: #b23a23; }
  .carta-visiva strong { font-size: 12px; }
  .fumetto-frase { font-size: 11px; line-height: 1.45; border-top: 1px solid #d2c7b5; padding-top: 5px; }
  .zone-carte { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
  .zone-carte > div { min-height: 22mm; padding: 8px; border: 1px dashed #b8ad9a; border-radius: 6px; }
  .zone-carte strong { display: block; font-size: 11.5px; }
  .zone-carte span { display: block; font-size: 10px; color: #4f5563; margin-top: 8px; }
  .foglio-domanda { margin: 0 0 14px; break-inside: avoid; page-break-inside: avoid; }
  .foglio-domanda h3 { font: 600 13px/1.4 Arial, sans-serif; margin: 0 0 6px; }
  .foglio-numero { color: #b23a23; font: 400 17px/1 Georgia, serif; margin-right: 8px; }
  .foglio-scelte-stampa { font-size: 11.5px; line-height: 1.6; margin-bottom: 6px; }
  .foglio-scelte-stampa span { display: inline-block; margin-right: 14px; }
  .foglio-risposta { white-space: pre-wrap; overflow-wrap: anywhere; min-height: 18mm; padding: 4px 0; border-bottom: 1px solid #b8ad9a; font-size: 12.5px; }
  .foglio-righe span { display: block; height: 7.5mm; border-bottom: 1px solid #c6bca9; }
  .foglio-piede { margin-top: 16px; padding-top: 8px; border-top: 1px solid #b8ad9a; font-size: 10px; color: #4f5563; }
  @media print {
    html, body { padding: 0; background: white; }
    .foglio-attivita { border: 0; border-radius: 0; padding: 0; margin: 0; max-width: none; }
  }
`;

export function generaHtmlSchedeA4({ scheda, gruppoNome, data, destinatari, rispostePerDestinatario = {}, vuota = false }) {
  const dataIt = data ? data.split('-').reverse().join('/') : '____/____/______';
  const fogli = (destinatari || [{ id: '', nome: '' }]).map((dest) => {
    const risposte = vuota ? {} : (rispostePerDestinatario[dest.id] || {});
    const sv = scheda.supportoVisivo
      ? `<section class="supporto-visivo">
          <h3>${escHtml(scheda.supportoVisivo.titolo)}</h3>
          <p>${escHtml(scheda.supportoVisivo.consegna)}</p>
          <div class="carte-visive">${(scheda.supportoVisivo.carte || [])
            .map(
              (c) => `<div class="carta-visiva">
                ${svgIconaCarta(c.icona, 24)}
                ${
                  c.livello !== undefined
                    ? `<svg viewBox="0 0 110 38" width="90" height="30" role="img" aria-label="Energia ${escHtml(c.livello)}%"><rect x="1" y="1" width="100" height="36" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><rect x="104" y="12" width="5" height="14" rx="1" fill="currentColor"/><rect x="5" y="5" width="${Number(c.livello) * 0.92}" height="28" rx="1" fill="currentColor"/></svg>`
                    : ''
                }
                <strong>${escHtml(c.titolo)}</strong>
                <span class="fumetto-frase">${escHtml(c.testo)}</span>
              </div>`
            )
            .join('')}</div>
          ${
            scheda.supportoVisivo.zone?.length
              ? `<div class="zone-carte">${scheda.supportoVisivo.zone
                  .map((z) => `<div><strong>${escHtml(z)}</strong><span>Scrivi i titoli o appoggia qui le carte</span></div>`)
                  .join('')}</div>`
              : ''
          }
        </section>`
      : '';
    const passi = (scheda.tracciaCognitiva || [])
      .map((p, i) => `<span><b>${i + 1}.</b>${escHtml(p)}</span>`)
      .join('');
    const domande = (scheda.campi || [])
      .map((c, i) => {
        const val = vuota ? '' : risposte[c.id] || '';
        const opzioni = c.opzioni?.length ? c.opzioni : c.tipo === 'scala_1_5' ? ['1', '2', '3', '4', '5'] : [];
        const sel = val.split(' · ');
        const opHtml = opzioni.length
          ? `<div class="foglio-scelte-stampa">${opzioni.map((o) => `<span>${!vuota && sel.includes(o) ? '☑' : '□'} ${escHtml(o)}</span>`).join('')}</div>`
          : '';
        const rispHtml = val
          ? `<div class="foglio-risposta">${escHtml(val)}</div>`
          : '<div class="foglio-righe"><span></span><span></span><span></span></div>';
        return `<section class="foglio-domanda"><h3><span class="foglio-numero">${i + 1}</span>${escHtml(c.etichetta)}</h3>${opHtml}${rispHtml}</section>`;
      })
      .join('');

    return `<article class="foglio-attivita">
      <div class="foglio-firma"><span>Il mio taccuino · Aula 3</span><span>${escHtml(scheda.codice)}</span></div>
      <div class="foglio-titolo">${svgIconaCarta('scheda', 42)}<h2>${escHtml(scheda.titolo)}</h2></div>
      <p class="foglio-consegna">${escHtml(scheda.sottotitolo)}</p>
      <div class="foglio-destinatario">
        <span><b>Nome:</b> ${escHtml(dest.nome) || '________________________'}</span>
        <span><b>Data:</b> ${escHtml(dataIt)}</span>
        <span><b>Gruppo:</b> ${escHtml(gruppoNome || 'Aula 3')}</span>
      </div>
      ${sv}
      <div class="foglio-passi">${passi}</div>
      ${domande}
      <footer class="foglio-piede"><strong>Centro TICE · Protocollo A3</strong> · Fonte: ${escHtml(scheda.fonteDettaglio || '')}</footer>
    </article>`;
  }).join('');

  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>${escHtml(scheda.codice)} · ${escHtml(scheda.titolo)}</title><style>${STILE_SCHEDE_A4}</style></head><body>${fogli}</body></html>`;
}

export function generaHtmlLaboratorioA4({ lab, mostraImmagini = true, mazziPerAttivita = {}, selezioneCassetta = [] }) {
  const sezioniHtml = (lab.attivita || [])
    .map((att) => {
      const casi = mazziPerAttivita?.[att.id] || att.casi || [];
      const cardsHtml = casi
        .map((c) => {
          const img = mostraImmagini && c.illustrazione ? svgIllustrazioneLab(c.illustrazione, 'photo-print') : '';
          const header = c.chat?.length
            ? `<strong>${escHtml(c.chat.join(' → '))}</strong>`
            : c.citazione
              ? `<strong>${escHtml(c.citazione)}</strong>`
              : '';
          const scena = c.scena ? `<p>${escHtml(c.scena)}</p>` : '';
          const confronto =
            c.sinistraTesto || c.destraTesto
              ? `<p><b>${escHtml(c.sinistraTitolo || 'Lato A')}:</b> ${escHtml(c.sinistraTesto || '')}</p><p><b>${escHtml(c.destraTitolo || 'Lato B')}:</b> ${escHtml(c.destraTesto || '')}</p>`
              : '';
          const listaCarte = (c.carte || c.opzioni || c.anelli || c.piste || [])
            .map((item) => `<p class="carta-voce">□ ${escHtml(item)}</p>`)
            .join('');
          const indizio = c.indizio ? `<p class="indizio-stampa"><b>Indizio:</b> ${escHtml(c.indizio)}</p>` : '';
          return `<div class="carta-stampa">${img}${header}${scena}${confronto}${listaCarte}${indizio}</div>`;
        })
        .join('');
      return `<section class="print-group"><h2>${escHtml(att.tab)} · ${escHtml(att.titolo)}</h2><p class="consegna-stampa">${escHtml(att.durata)} · ${escHtml(att.consegna)}</p><div class="print-cards">${cardsHtml}</div></section>`;
    })
    .join('');

  const cassettaHtml =
    selezioneCassetta?.length > 0
      ? `<section class="print-group"><h2>La mia Cassetta Tascabile scelta</h2><p>${selezioneCassetta.map((s) => `✓ ${escHtml(s)}`).join(' · ')}</p></section>`
      : '';

  return `<!doctype html><html lang="it"><head><meta charset="utf-8"><title>${escHtml(lab.codice)} · ${escHtml(lab.titolo)} · Stampa A4</title><style>
    @page { size: A4; margin: 13mm; }
    * { box-sizing: border-box; }
    body { margin: 0; background: white; color: #1a2131; font: 10.5pt/1.38 Arial, system-ui, sans-serif; }
    h1 { font: 400 20pt/1.15 Georgia, serif; margin: 0 0 4px; }
    .sotto { margin: 0 0 12px; color: #494f5b; font-size: 9.5pt; }
    .print-group { border-top: 1px solid #8a8173; padding: 8px 0 12px; }
    .print-group h2 { margin: 0 0 4px; font: 700 12.5pt/1.25 system-ui, sans-serif; break-after: avoid; }
    .consegna-stampa { margin: 0 0 8px; color: #494f5b; font-size: 9.5pt; }
    .print-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .carta-stampa { border: 1px dashed #8a8173; border-radius: 6px; padding: 8px; break-inside: avoid; page-break-inside: avoid; background: #fffefb; }
    .carta-stampa strong { display: block; margin-bottom: 4px; font-size: 9.5pt; }
    .carta-stampa p { margin: 3px 0; font-size: 8.8pt; }
    .indizio-stampa { color: #982e1c; }
    .photo-print { display: block; width: 100%; max-height: 54px; margin: 0 0 6px; color: #1a2131; --lab-spot: #b23a23; }
    .write { min-height: 11mm; border-bottom: 1px solid #888; margin-top: 6px; }
  </style></head><body>
    <h1>${escHtml(lab.codice)} · ${escHtml(lab.titolo)}</h1>
    <p class="sotto">Centro TICE · Aula 3 · Carte operative da osservare, scegliere, ritagliare o compilare (vale sempre il diritto di passare)</p>
    ${sezioniHtml}${cassettaHtml}
    <section class="print-group" style="break-inside: avoid;"><h2>Una cosa da portare con me</h2><p>Situazione o carta scelta → segnale che noto → passo o richiesta che posso usare (oppure scelgo di osservare)</p><div class="write"></div><div class="write"></div></section>
  </body></html>`;
}
