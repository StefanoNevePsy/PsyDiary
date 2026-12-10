// Punto di ingresso unico per stato dell'app e regole del dominio.
// Riesporta tutte le API dei sottomoduli coesi (stato, stili, permessi, sedute, diario)
// per mantenere al 100% la compatibilità di tutti gli import esistenti.
import * as A from './archivio.js';
import { dati, caricaBase } from './stato.svelte.js';
import { migraRicorrenze } from './sedute.svelte.js';

export async function carica() {
  await caricaBase(migraRicorrenze);
  dati.pronto = true;
}

export async function ricominciaDemo() {
  await A.svuota();
  dati.pronto = false;
  await carica();
}

export { STILI } from './stili.js';
export {
  dati, PERSONE_INIZIALI, sessione, centro, ganci, cambiaUtente, impostaStile, impostaTema,
  nuovoId, salva, elimina,
} from './stato.svelte.js';
export {
  io, eAdmin, puoGestire, puoModificare, condiviso, accessoDi, accessoGruppo, nascostoGruppo,
  gruppiVisibili, gruppiTerapeutici, classiVisibili, hrefGruppo, programma, accessoProgramma, nascostoProgramma, programmiVisibili,
  TIPI_GRUPPO, tipoGruppo, creaGruppo, creaPaziente, nascosto, TIPI_PERSONALI,
  visibileSeduta, visibileNota, ragazzo, gruppo, nomeBreve, nomeCompleto, mappaNomi,
  membriAl, gruppiDi, ragazziCondivisi, ragazziVisibili, ragazziAttivi,
} from './permessi.svelte.js';
export {
  TIPI, etichettaSeduta, CATEGORIE_NOTA, soggetto, soggettoSerie, serieDi, serieInCorso, serie, serieDiSeduta,
  sedutePeriodo, seduta, creaSerie, modificaSerieDa, terminaSerie, eliminaSerie,
  eccezioneSerie, togliEccezione, spostaSerieDa, spostaSeduta, materializza, aggiornaSeduta,
  titoloSeduta, statoSeduta, inEvidenza, partecipantiSeduta, partecipante, presente,
  precedente, successiva, dallaVoltaScorsa, sospesiDi, usaSospeso, aggiungiVoce,
} from './sedute.svelte.js';
export {
  diarioRagazzo, storicoGruppo, diarioAula, conteggioTag, tuttiTag, filtra,
} from './diario.svelte.js';
