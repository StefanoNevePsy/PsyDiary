// Helper leggeri per costruire link diretti alle unità A3 (senza caricare i dati statici).
import { eCatalogoA3 } from './meta.js';
import { trova, prossima } from '../programmi.js';

/** Costruisce l'hash URL per aprire direttamente un'unità del Protocollo A3. */
export function hrefUnitaA3({ programmaId, unitaId, sedutaId = '', gruppoId = '', fase = 'aula' }) {
  if (!programmaId || !unitaId) return '';
  const params = new URLSearchParams();
  params.set('unita', unitaId);
  if (sedutaId) params.set('seduta', sedutaId);
  if (gruppoId) params.set('gruppo', gruppoId);
  if (fase) params.set('fase', fase);
  return `#/programma/${encodeURIComponent(programmaId)}?${params.toString()}`;
}

/**
 * Risolve l'azione diretta «Apri in aula» per una seduta (di gruppo o individuale).
 * Restituisce { href, titolo, codice, legata, programmaId, unitaId } oppure null.
 */
export function azioneUnitaA3PerSeduta(s, { gruppo, ragazzo, sedute } = {}) {
  if (!s) return null;
  const soggetto =
    s.tipo === 'gruppo'
      ? gruppo?.(s.gruppoId)
      : s.tipo === 'individuale'
        ? ragazzo?.(s.ragazzoId)
        : null;
  if (!soggetto?.programmi?.length) return null;

  const gruppoId = s.tipo === 'gruppo' ? s.gruppoId || '' : '';

  if (s.programma) {
    if (s.programma.libera) return null;
    const as = soggetto.programmi.find((a) => a.id === s.programma.assegnazione);
    if (!as || !eCatalogoA3(as)) return null;
    const tr = trova(as, s.programma.unita);
    if (!tr || tr.libera) return null;
    return {
      href: hrefUnitaA3({
        programmaId: as.programmaId,
        unitaId: s.programma.unita,
        sedutaId: s.id || '',
        gruppoId,
        fase: 'aula',
      }),
      titolo: tr.unita.titolo || 'Unità A3',
      codice: tr.unita.codice || '',
      legata: true,
      programmaId: as.programmaId,
      unitaId: s.programma.unita,
    };
  }

  const attivaA3 = soggetto.programmi.find((a) => !a.chiusa && eCatalogoA3(a));
  if (!attivaA3) return null;
  const seduteSoggetto = (sedute || []).filter((x) =>
    s.tipo === 'gruppo'
      ? x.tipo === 'gruppo' && x.gruppoId === s.gruppoId
      : x.tipo === 'individuale' && x.ragazzoId === s.ragazzoId
  );
  const pr = prossima(attivaA3, seduteSoggetto, s.id);
  if (!pr) return null;
  return {
    href: hrefUnitaA3({
      programmaId: attivaA3.programmaId,
      unitaId: pr.unita.id,
      sedutaId: s.id || '',
      gruppoId,
      fase: 'aula',
    }),
    titolo: pr.unita.titolo || 'Unità A3',
    codice: pr.unita.codice || '',
    legata: false,
    programmaId: attivaA3.programmaId,
    unitaId: pr.unita.id,
  };
}
