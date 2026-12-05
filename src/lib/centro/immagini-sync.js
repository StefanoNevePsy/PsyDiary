// Caricamento e recupero cifrato di immagini e allegati verso il custode.
import * as C from './cifra.js';
import { immaginiDi } from './voci.js';
import { fileImmagine, salvaDaCustode } from '../immagini.js';
import { sync, statoSync, chiave, aad, scriviMeta } from './archivio-sync.svelte.js';
import { chiama } from './rete-sync.svelte.js';

// Il custode conserva solo byte cifrati: il tipo si riconosce dall'inizio del file
export function tipoDaiByte(u8) {
  const testo = new TextDecoder().decode(u8.slice(0, 256)).trimStart();
  if (u8[0] === 0xff && u8[1] === 0xd8) return 'image/jpeg';
  if (u8[0] === 0x89 && u8[1] === 0x50) return 'image/png';
  if (testo.startsWith('GIF8')) return 'image/gif';
  if (testo.startsWith('RIFF') && testo.slice(8, 12) === 'WEBP') return 'image/webp';
  if (testo.startsWith('%PDF')) return 'application/pdf';
  if (testo.startsWith('{') || testo.startsWith('[')) return 'application/json';
  if (/^(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*<svg/i.test(testo)) return 'image/svg+xml';
  return 'application/octet-stream';
}

export async function caricaImmagini(voce) {
  let nuove = false;
  for (const id of immaginiDi(voce.dati)) {
    if (statoSync.caricate.has(id)) continue;
    const f = await fileImmagine(id);
    if (!f) continue;
    const u8 = new Uint8Array(await f.blob.arrayBuffer());
    const busta = await C.cifraByte(chiave(), sync.cfg.kid, u8, aad(voce.ambito, 'img:' + id), false);
    await chiama('immagine.carica', { id, ambito: voce.ambito, busta });
    statoSync.caricate.add(id);
    statoSync.ambitiImmagini[id] = voce.ambito;
    nuove = true;
  }
  if (!nuove) return;
  await scriviMeta('caricate', [...statoSync.caricate]);
  await scriviMeta('ambitiImmagini', statoSync.ambitiImmagini);
}

export async function recuperaImmagine(id) {
  const ambito = statoSync.ambitiImmagini[id];
  if (!ambito || !chiave()) return false;
  try {
    const r = await chiama('immagine.leggi', { id, ambito });
    const u8 = await C.decifraByte(chiave(), r.busta, aad(ambito, 'img:' + id));
    const tipo = tipoDaiByte(u8);
    await salvaDaCustode(id, new Blob([u8], { type: tipo }));
    statoSync.caricate.add(id);
    return true;
  } catch (e) { console.warn('immagine', id, e); return false; }
}

export function ricordaImmagini(ambito, d) {
  for (const id of immaginiDi(d)) statoSync.ambitiImmagini[id] = ambito;
}
