# PsyDiary — mappa del codice

Stato descritto: **6 dicembre 2026**, branch `miglioramenti-interfaccia` (dopo i commit `2e7c6e2`, `28d49b6`, il refactoring modulare di `dati.svelte.js` / `centro/sync.svelte.js` e l'integrazione nativa Svelte 5 del Protocollo «Taccuino A3»). Questa mappa dice, per ogni cartella e file sorgente, **cosa fa**, **cosa esporta di importante**, **da chi è usato** e **cosa usa** (solo dipendenze interne al progetto), e **dove intervenire** per i compiti tipici. Il quadro generale, le regole di lavoro e lo stato della configurazione esterna sono in `HANDOFF.md`. I nomi di file, funzioni, costanti e chiavi citati sono stati cercati nel codice; i «da chi è usato» dei moduli di `src/lib/` sono stati ricavati con una scansione degli import.

Convenzioni: `c/` = `src/components/`, `v/` = `src/views/`, `lib/` = `src/lib/`. «Puro» = senza DOM né stato Svelte, provabile in Node. I numeri tra parentesi sono le righe del file.

## Indice

1. Schema delle dipendenze e flusso dei dati
2. Radice del progetto e file di configurazione
3. `src/` (entrata e guscio)
4. `src/lib/` (stato e logica)
5. `src/lib/centro/` (centro, custode, sincronizzazione, corsia veloce)
6. `src/lib/editor/`
7. `src/components/` (e `centro/`, `geno/`)
8. `src/views/`
9. `src/styles/`
10. `custode/`
11. `tools/` (test e strumenti)
12. `public/`
13. `.github/workflows/`
14. `docs/`
15. Dove intervenire: ricette per i compiti tipici

---

## 1. Schema delle dipendenze e flusso dei dati

### Livelli (chi può importare chi)

```
 index.html ─ public/tema.js (tema e stile prima del disegno)
     └─ src/main.js  ─ font + CSS (tokens → base → font stili → stili) ─ mount(App)
          └─ src/App.svelte  (guscio, navigazione, scorciatoie)
               ├─ views/*            una per rotta
               │    └─ components/*  (condivisi; centro/ e geno/)
               │         └─ lib/*.svelte.js     STATO
               │              dati.svelte.js (punto d'ingresso e riesportazioni)
               │                ├─ stato.svelte.js ◀── permessi.svelte.js ◀── sedute.svelte.js ◀── diario.svelte.js
               │                └─ stili.js (puro)
               │              └─ lib/*.js (puri) date, serie, agenda, programmi, anagrafica, testo, …
               └─ lib/centro/*       CENTRO
                    sync.svelte.js (orchestratore e riesportazioni)
                      ├─ archivio-sync.svelte.js ◀── rete-sync.svelte.js ◀── immagini-sync.js
                      │     ▲                              ▲                     ▲
                      │     ├── trasferimento-sync.svelte.js ────────────────────┘
                      │     ├── chiave-sync.svelte.js
                      │     ├── accessi-sync.svelte.js
                      │     └── esporta-sync.js ─────────────────────────────────┘
                      ├─ accesso.js ── config.js
                      ├─ cifra.js, voci.js (puro), trasporto.js (puro), misure.js (puro)
                      └─ ganciVeloce ◀── veloce.svelte.js ── veloce.js (puro) ── firebase-sdk.js ──▶ Firestore
```

Regola di direzione: i moduli puri (`date.js`, `serie.js`, `agenda.js`, `stili.js`, `voci.js`, `veloce.js`…) **non importano mai** stato Svelte; i sottomoduli interni di `dati` e `sync` formano un grafo aciclico diretto senza cicli; `dati.svelte.js` (e i suoi sottomoduli) non importano mai `sync.svelte.js` né `veloce.svelte.js` (è `archivio-sync`/`sync` che importa `dati` e vi si aggancia con `ganci.alCambio` e `centro`); `sync.svelte.js` (e i suoi sottomoduli) non importano mai `veloce.svelte.js` (è `veloce.svelte.js` che importa `sync` e si aggancia con `ganciVeloce`/`veloceInterno`). Così non ci sono cicli.

### Moduli importati da più parti (i «nodi centrali»)

| Modulo | Importato da |
|---|---|
| `lib/dati.svelte.js` | quasi tutti i componenti e le viste, `lib/rapido.js`, `lib/allega-geno.svelte.js`, sottomoduli di `lib/centro/*sync*` |
| `lib/date.js` | 25+ file (componenti, viste, `sedute.svelte.js`, `diario.svelte.js`, `accessi-sync.svelte.js`, `sync.svelte.js`, `serie.js`, `demo.js`, `rapido.js`, `esporta.js`) |
| `lib/parole.svelte.js` | `App`, 8 componenti, 6 viste, `editor/tiptap.js` |
| `lib/rotta.svelte.js` | `App`, viste, `Cerca`, `Crea`, `RiceviGenogramma`, `ConsegnaChiave`, `rapido.js` |
| `lib/centro/config.js` | `App`, `archivio.js`, `stato.svelte.js`, `permessi.svelte.js`, `sedute.svelte.js`, `accesso.js`, `archivio-sync.svelte.js`, `rete-sync.svelte.js`, `sync.svelte.js`, `veloce.svelte.js`, `Condivisione`, `EsportaTutto`, `Ingresso`, `StrisciaDemo`, `Gruppo`, `Impostazioni` |
| `lib/centro/sync.svelte.js` | `App`, `Condivisione`, `EsportaTutto`, `RiceviGenogramma`, `AccessiCentro`, `ConsegnaChiave`, `Ingresso`, `StatoSync`, `VelocitaCustode`, `veloce.svelte.js`, `Gruppo`, `Impostazioni` |
| `lib/immagini.js` | `Immagine`, `Md`, `Visore`, `Allegati`, `InBreve`, `EsportaTutto`, `Gruppo`, `Programma`, `Ragazzo`, `tiptap.js`, `immagini-sync.js`, `esporta-sync.js`, `sync.svelte.js`, `allega-geno`, `demo-immagini` |

### Flusso dei dati: UI → stato → archivio locale → sync → custode/Firestore

```
1. UI              un componente chiama salva('note', n) / elimina(...)           (lib/stato.svelte.js via dati.svelte.js)
2. Stato           dati.note[] aggiornato in memoria ($state) → la UI si ridisegna da sola
3. Archivio locale IndexedDB «psydiary-aula» (A.metti, archivio.js)  [in demo «psydiary»: finisce qui]
4. Gancio          ganci.alCambio(tabella, id) → segna() in sync.svelte.js → coda (meta «coda», archivio-sync.svelte.js)
5. Sync            programma(1000 ms; 700 con la corsia) → sincronizza() → invia() [trasferimento-sync.svelte.js]:
                     vociDi(tabella, oggetto) [voci.js] → una o più voci con ambito
                     cifra(chiave, kid, dati, aad) [cifra.js]       (immagini prima: caricaImmagini in immagini-sync.js)
                     chiama('sync', { cursori, impronta, invii }) [rete-sync.svelte.js] → chiamaUnaVolta → inviaAlCustode [trasporto.js]
6. Custode         doPost → gestisci() → azioni['sync'] [custode/core.js]: controlla permessi per ambito,
                   versione (conflitto), scrive su Drive (Dati/…, Storia/…, stato.json), risponde con le novità
6b. Corsia veloce  le voci accettate → ganciVeloce.pubblica → motore.pubblica → Firestore (modifiche/ + buste/)
7. Ritorno         la risposta → ricevi() [trasferimento-sync.svelte.js]: apriVoce (decifra) → applica()/unisci() [voci.js]
                   → salva(tabella, oggetto, true)  (remoto = true: non ri-accoda, non cambia «modificato»)
7b. Ritorno live   Firestore → motore.riceviModifica → applicaLive() [trasferimento-sync.svelte.js] → stessa applicazione
```

La **copia degli accessi** scorre al contrario: il custode (`copiaFirestore` in `core.js`) scrive `accessi/<email>` su Firestore; le regole (`firestore.rules`) la leggono per decidere chi vede quali voci.

---

## 2. Radice del progetto e file di configurazione

| File | Cosa fa |
|---|---|
| `package.json` (84) | Script: `dev`, `build`, `preview`, `test` (catena di 15 test Node, `&&`), `custode` (= `node tools/componi-custode.cjs`), `custode:locale` (= `node tools/custode-locale.cjs 8787 .custode-locale`), `dev:reale` (custode locale + accesso di prova), `custode:installa`, `firebase:prova`. Dipendenze: Svelte 5, Vite 6, `vite-plugin-pwa`, TipTap 3, `docx`, `dompurify`, `marked`, `@zip.js/zip.js`, `firebase` **13.1.0 esatta**, 44 pacchetti `@fontsource*` (i font degli stili). `"type": "module"`. **Per aggiungere un test**: scrivi `tools/test-xxx.mjs` e aggiungilo alla catena `test`. |
| `package-lock.json` | Versioni bloccate. Non modificare a mano. |
| `vite.config.js` (75) | Plugin `svelte()`, plugin `psydiary-csp` (inserisce il `<meta>` della Content Security Policy solo in **build**; legge `VITE_CUSTODE_URL`; `frame-src 'self' https://accounts.google.com` per l'accesso Google e la stampa A4 via `iframe[srcdoc]`), `VitePWA` (manifest, icone, precache `js,css,html,svg,png,woff,woff2` fino a 4 MB, `registerType: 'prompt'`, `navigateFallback`), `base: './'`, `build.target: 'es2022'`. **Qui si aggiornano i domini ammessi dalla CSP.** |
| `svelte.config.js` (1) | `export default {}`. |
| `index.html` (19) | Pagina unica: meta (tema chiaro/scuro, PWA iOS), `<script src="./tema.js">`, `<div id="app">`, `src/main.js`. |
| `.env.esempio` (13) | Modello delle variabili di build (`VITE_CUSTODE_URL`, `VITE_GOOGLE_CLIENT_ID`, `VITE_FIREBASE*`). Si copia in `.env.local` (ignorato). |
| `.gitignore` | `node_modules/`, `dist/`, `.DS_Store`, `*.log`, `custode-pronto/`, `.custode-locale/`, `.env`, `.env.local`, `.clasp.json`, `.clasprc.json`, `.custode-distribuzione`. |
| `firestore.rules` (156) | Regole di Firestore della corsia veloce. Funzioni: `entrato`, `mail`, `accessiDi`, `abilitata`, `operatore`, `vede`, `proprioSe`, `formaVoce`, `puoScrivere`, `leggibile`, `formaRichiesta`, `puoConsegnare`; raccolte `accessi` (nessuna scrittura dai client), `modifiche`, `buste`, `richieste`, `consegne`; tutto il resto negato. Si incollano nella console Firebase (non si pubblicano da qui). Provate da `tools/test-firebase.cjs`. |
| `firebase.json` (8) | Solo per gli emulatori (Firestore 127.0.0.1:8085, Auth 127.0.0.1:9099) e per indicare il file delle regole. |
| `README.md`, `PRODUCT.md`, `HANDOFF.md`, `MAPPA-DEL-CODICE.md` | Documentazione (sezione 14). |

---

## 3. `src/` (entrata e guscio)

- **`src/main.js`** (88): importa i font (`@fontsource…`) e i CSS **in quest'ordine**: `tokens.css`, `base.css`, font degli stili, `stili.css`; `mount(App)`; infine chiede la persistenza dell'archivio (`navigator.storage.persisted()` poi `persist()`). **Per un nuovo stile con un nuovo font: importa il font qui, solo i pesi usati.** Usa `App.svelte` e gli stili. Nessuno lo importa (è l'entrata).
- **`src/App.svelte`** (274): il guscio. Barra in alto snellita: `VOCI_PRINCIPALI` (Calendario, `M('tanti')`, Gruppi, Diario) + menu a tendina `Altro` (`VOCI_ALTRO`: Promemoria / `sospesi` con badge dei promemoria attivi, Percorsi e materiali / `programmi`, Appuntamenti fissi / `ricorrenze`; su desktop `SECONDARIE_DESKTOP`); azioni in alto con ricerca, tema, impostazioni e due pulsanti diretti **`Nota veloce`** (`apriCrea({ tipo: 'nota' })`) e **`Nuova seduta`** (`apriCrea()`). Soglia a `1240 px` (nasconde etichetta ricerca, `kbd` e scritta «Nota veloce»). Barra in basso sul telefono (≤ 720 px) con le 4 voci principali + «Altro» (`SECONDARIE`, incluse Impostazioni) e pulsante flottante «Nuova». Navigazione per `rotta.parti[0]`, scorciatoie globali (`Ctrl/Cmd+K`, `/`, `Esc` per chiudere il menu Altro), scelta fra `Ingresso` e la vista, finestre globali (`Cerca`, `Crea`, `Visore`). In `onMount`: `carica()` → `avvia()` → `avviaVeloce()` (solo `REALE`). Usa: `lib/dati.svelte.js`, `rotta`, `ui`, `parole`, `lib/centro/{config,sync,veloce.svelte}`, tutte le viste, `Aggiorna`, `Cerca`, `Crea`, `Visore`, `Icona`, `RiceviGenogramma`, `centro/{Ingresso,StatoSync,StrisciaDemo}`. **Per una nuova sezione in barra: aggiungi a `VOCI_PRINCIPALI` o `VOCI_ALTRO`, a `attiva()` se ha sottopagine e un ramo `{:else if sezione === '…'}`.**

---

## 4. `src/lib/` (stato e logica)

### Stato Svelte (`*.svelte.js`)

- **`dati.svelte.js`** (40) — punto di ingresso unico per stato dell'app e regole di dominio. **Definisce** `carica()` e `ricominciaDemo()` (orchestrando `caricaBase` e `migraRicorrenze`) e **riesporta al 100%** tutte le 83 esportazioni pubbliche dei cinque sottomoduli sottostanti (`stili.js`, `stato.svelte.js`, `permessi.svelte.js`, `sedute.svelte.js`, `diario.svelte.js`), così ogni import esistente resta invariato. **Usato da**: quasi tutta l'UI, `rapido`, `allega-geno`, e i sottomoduli di `centro/`.
- **`stili.js`** (55) — puro (nessuno stato Svelte): `STILI` (28 stili: Taccuino + 27), `leggiStileSalvato()`, `applicaStileDom(s)`, `applicaTemaDom(t)`. Usato da `stato.svelte.js` e riesportato (`STILI`) da `dati.svelte.js`. **Qui si aggiunge o modifica la definizione di uno stile.**
- **`stato.svelte.js`** (106) — stato reattivo di base e persistenza IndexedDB: `dati` (`$state` con `pronto, ragazzi, gruppi, sedute, note, sospesi, persone, serie, programmi`), `PERSONE_INIZIALI`, `OSPITE`, `sessione` (`$state` tema, stile, `utenteId`), `centro` (`$state`: `io`, `pazienti`, `gruppi`, `programmi`, `pazientiNoti`), `ganci` (`{ alCambio }`), `cambiaUtente`, `impostaStile`, `impostaTema`, `nuovoId`, `caricaBase`, `salva(tabella, oggetto, remoto = false)`, `elimina(tabella, id, remoto = false)`. **Usa**: `archivio`, `centro/config`, `stili` (e `demo`, `demo-immagini` con import dinamico).
- **`permessi.svelte.js`** (121) — permessi, ruoli, visibilità per ambito e ricerche base: `io`, `eAdmin`, `puoGestire`, `puoModificare`, `condiviso`, `accessoDi`, `accessoGruppo`, `nascostoGruppo`, `gruppiVisibili`, `accessoProgramma`, `nascostoProgramma`, `programmiVisibili`, `TIPI_GRUPPO`, `tipoGruppo`, `creaGruppo`, `creaPaziente`, `nascosto`, `TIPI_PERSONALI`, `visibileSeduta`, `visibileNota`, `ragazzo`, `gruppo`, `programma` (risolve anche `ID_A3` → `CATALOGO_A3_META`), `nomeBreve`, `nomeCompleto`, `mappaNomi`, `membriAl`, `gruppiDi`, `ragazziAttivi`, `ragazziCondivisi`, `ragazziVisibili`. In `REALE` legge `centro`, in demo legge `accesso` sull'oggetto. **Usa**: `stato.svelte.js`, `centro/config`, `a3/meta`.
- **`sedute.svelte.js`** (289) — sedute, appuntamenti ricorrenti (serie), presenze, evidenze e promemoria in sospeso: `TIPI`, `CATEGORIE_NOTA`, `soggetto`, `soggettoSerie`, `serieDi`, `serieInCorso`, `serie`, `serieDiSeduta`, `sedutePeriodo`, `seduta`, `creaSerie`, `modificaSerieDa`, `terminaSerie`, `eliminaSerie`, `eccezioneSerie`, `togliEccezione`, `spostaSerieDa`, `spostaSeduta`, `migraRicorrenze`, `materializza`, `aggiornaSeduta`, `titoloSeduta`, `statoSeduta`, `inEvidenza`, `partecipantiSeduta`, `partecipante`, `presente`, `precedente`, `successiva`, `dallaVoltaScorsa`, `sospesiDi`, `usaSospeso`, `aggiungiVoce`. **Usa**: `stato.svelte.js`, `permessi.svelte.js`, `date`, `testo`, `serie`, `centro/config`.
- **`diario.svelte.js`** (99) — diario clinico, storico dei gruppi, conteggio tag e filtri comuni: `diarioRagazzo`, `storicoGruppo`, `diarioAula`, `conteggioTag`, `tuttiTag`, `filtra`. **Usa**: `stato.svelte.js`, `permessi.svelte.js`, `sedute.svelte.js`, `date`, `testo`.
- **`parole.svelte.js`** (26) — `parole`, `scegliParole`, `SCELTE`, `T(k)`, `M(k)`: «paziente/utente» accordati (`psy:parole`). **Usato da** `App`, molti componenti e viste, `editor/tiptap.js`. Per una nuova parola accordata aggiungila al dizionario `PAROLE` in questo file e usa `T('…')`/`M('…')` nell'interfaccia.
- **`rotta.svelte.js`** (16) — `rotta` (`parti`, `query`) da `location.hash`, `vai(percorso)`. Usato da `App`, viste, `Cerca`, `Crea`, `RiceviGenogramma`, `ConsegnaChiave`, `rapido`.
- **`ui.svelte.js`** (6) — `ui` (`cerca`, `crea`, `visore`), `apriCrea`, `chiudiCrea`. Usato da `App`, `Agenda`, `Md`, `Calendario`, `Gruppo`, `Ragazzo`.
- **`allega-geno.svelte.js`** (35) — `conGenogramma(elenco, g)`, `doveAllegato(idGeno)`, `allegaA(chiave, g)`: allega o aggiorna un genogramma come allegato di un paziente o gruppo. Usa `immagini`, `dati`. Usato da `Allegati`, `RiceviGenogramma`, `Gruppo`.

### Archivio e immagini

- **`archivio.js`** (52) — IndexedDB: `TABELLE`, `tutti`, `uno`, `metti`, `togli`, `svuota`, `mettiTutto`. Nome `psydiary-aula` se `REALE`, altrimenti `psydiary`; `VERSIONE = 4`; store aggiuntivo `immagini`. Usa `centro/config`. Usato da `dati.svelte.js` e `immagini.js`. **Aggiungere una tabella: `TABELLE` + incrementare `VERSIONE`.**
- **`immagini.js`** (141) — `salvaImmagine` (riduce a lato lungo 1600 + miniatura 360, WebP o JPEG), `salvaAllegato` (`MAX_ALLEGATO` 5 MB), `testoAllegato`, `urlAllegato`, `urlImmagine`, `fileImmagine`, `salvaDaCustode`, `togliImmagine`, `impostaRecupero`, `scegliImmagine`. Usa `archivio`. Usato da `Immagine`, `Md`, `Visore`, `Allegati`, `InBreve`, `EsportaTutto`, `Gruppo`, `Programma`, `Ragazzo`, `tiptap`, `sync`, `allega-geno`, `demo-immagini`.
- **`maschere.js`** (60) — `maschera(forma, seme)`: tondo irregolare o foglio strappato, sempre uguale per lo stesso seme. Usato da `Immagine`, `Md`, `tiptap`.

### Date, orari, testo

- **`date.js`** (90) — date `AAAA-MM-GG` come stringhe: `iso`, `daIso`, `oggi`, `piu`, `lunedi`, `giornoSettimana`, `primoDelMese`, `meseDopo`, `numeroSettimana`, `nomeGiorno`, `nomeMese`, `lunga`, `breve`, `breveAnno`, `relativa`, `eta`, `fineOra`, `leggiData` (date scritte a mano, per la ricerca), `MESI`. Puro. Usato da ~25 file.
- **`orario.js`** (63) — formato 12/24 ore (`psy:ore12`: `usaOre12`, `impostaOre12`), `oraTesto`, `dataEuropea` (gg/mm/aaaa), `leggiDataEuropea`, `leggiOra`. Usato da `CampoData`, `CampoOra`, `serie`, `Agenda`, `Crea`, `Foglio`, viste. Test `test-orario.mjs`.
- **`testo.js`** (79) — markdown: `RE_TAG`, `RE_MENZIONE`, `RE_IMMAGINE`, `immaginiDi`, `tagDi`, `menzioniDi`, `semplice`, `anteprima`, `daFare`, `html()` (marked + DOMPurify), `spunta`. Usato da `Md`, `dati.svelte.js`, `esporta`, `Calendario`, `Gruppi`, `Gruppo`, `Ragazzo`.
- **`etichette.js`** (31) — `PREDEFINITE`, `MAX` (8), `pulisci`, `aggiungi`, `inUso`, `tinta`. Usato da `Etichette`, `Ragazzi`.
- **`famiglia.js`** (15) — `RUOLI` (ruoli familiari raggruppati), `RAPIDI`, `suggerimentiRuoli`. Usato da `Ragazzo`.
- **`diagnosi.js`** (38) — `diagnosiDi`, `riepilogoDiagnosi`, `DIAGNOSI_COMUNI` (ICD-10). Usato da `DiagnosiElenco`, `InBreve`, `esporta-tutto`, `Ragazzo`.
- **`anagrafica.js`** (35) — `SEZIONI` (campi dell'anagrafica per sezione: `[chiave, etichetta, tipo, opzioni, larga, suggerimento]`), `PROFILO`. Usato da `Ragazzo`, `InBreve`, `esporta-tutto`.

### Agenda e serie

- **`serie.js`** (110) — appuntamenti ricorrenti, puro: `occorrenze(s, da, a)`, `ultima`, `descrivi`, `fine`, `predefinita`, `posizioneNelMese`, `ripetiSpostato`, `ETICHETTE_ORDINALI`, `NOMI_GIORNI`. Usa `orario`, `date`. Usato da `dati.svelte.js`, `Crea`, `ElencoSerie`, `Foglio`, `Ripeti`, `SerieDialogo`, `Gruppi`, `Gruppo`, `Ragazzo`. Test `test-serie.mjs`.
- **`agenda.js`** (62) — vista a ore, puro: `minuti`, `ora`, `intervallo`, `disponi` (sovrapposizioni affiancate), `spazi` (spazi liberi), `durata`. Usato da `Agenda`, `Calendario`. Test `test-agenda.mjs`.
- **`rapido.js`** (34) — `notaVeloce`, `cartelleDi`, `spostaInCartella`, `rinominaCartella`, `annoScolastico`. Usa `dati.svelte.js`, `rotta`, `date`. Usato da `Gruppi`, `Gruppo`, `Ragazzi`, `Ragazzo`.

### Classi, programmi, genogramma

- **`classe.js`** (46) — `SESSI`, `daElenco` (alunni da un elenco incollato), `nuovoAlunno`, `conteggio`, `genogrammaDiClasse`. Puro. Usato da `Alunni`, `Gruppo`. Test `test-classe.mjs`.
- **`programmi.js`** (508) — programmi e protocolli, puro: `nuovoProgramma`, `nuovoModulo`, `nuovaUnita`, `nuovaLibera`, `DESTINATARI`, `adatto`, `assegna` (supporta `catalogo: 'a3'` leggero, `fasciaEta`, `ordineUnita` da modello e `opz.copiaOrdineDa`), `copiaOrdine`, `unitaInOrdine` (supporta `ordineUnita[]` per sequenze libere spezzando i moduli), `inizializzaOrdineUnita`, `spostaUnitaLibera`, `spostaModuloAllaPosizione`, `spostaUnitaAllaPosizione`, `spostaUnitaNelModulo`, `ripristinaOrdineModuli`, `sedutaFatta`, `statoUnita` (supporta `giaFatte[]`, `inCorso[]` e `esito: 'in-corso'`), `alternaGiaFatta`, `alternaInCorso`, `prossima`, `prossimeN`, `avanzamento`, `percorsoConcluso`, `trova`, `sposta`, `anticipa`, `aggiornaDa`, `daAggiornare`, `titoloUnitaPiano`, `rimuoviTestoUnita`, `pianoDi` (arricchito con scaletta 120 min, SST e missioni se passato `unitaA3`), `daTesto`, `aTesto`. Usato da `Assegnazioni`, `OrganizzaPercorsoDialog`, `DalProgramma`, `Foglio`, `VistaProgrammaA3`, `VistaUnitaA3`, `ImportaArchivioA3Dialog`, `a3/importa`, `a3/link`, `demo`, `esporta-tutto`, `Gruppo`, `Programma`, `Programmi`. Test `test-programmi.mjs`.

### `src/lib/a3/` (Protocollo A3 · dati statici lazy, sessione, importazione e stampa)

- **`meta.js`** (255) — leggero e sincrono: `ID_A3` (`'pa3tice01'`), `CATALOGO_A3_META` (struttura leggera 8 moduli / 17 unità con stessi ID di `protocolData.js`), `eCatalogoA3`.
- **`link.js`** (61) — leggero e sincrono: `hrefUnitaA3` e `azioneUnitaA3PerSeduta` per aprire in 1 click l'unità A3 collegata o proposta dalla seduta (usato da `Calendario`, `Agenda`, `Gruppo`, `DalProgramma`, `Programmi`). Test `test-programmi.mjs`.
- **`loader.js`** (63) — caricamento pigro con `import()` in cache: `caricaCatalogoA3()`, `caricaLaboratoriA3()`, `trovaUnitaA3(unitaId)`.
- **`importa.js`** (160) — puro (testabile in Node): `leggiArchivioA3`, `creaModelloA3DaProfilo`, `applicaProfiloA3SuAssegnazione` per importare localmente `Archivio_Protocollo_A3.json` (modelli per fascia d'età e allineamento gruppi reali). Test `test-a3.mjs`.
- **`sessione.js`** (114) — puro (testabile in Node): `GRUPPO_CONDIVISO` (`'@gruppo'`), `chiaveScheda`, `leggiRisposteScheda`, `impostaRispostaScheda`, `leggiVpx`, `registraVpx`, `annullaUltimoVpx`, `azzeraVpx`, `alternaChecklist`, `destinatariGruppo` (membri reali deduplicati + `@gruppo`), `mischiaMazzo`.
- **`stampa.js`** (321) — puro (testabile in Node): `escHtml`, `ILLUSTRAZIONI_LAB_DATA`, `svgIllustrazioneLab`, `svgIconaCarta`, `generaHtmlSchedeA4`, `generaHtmlLaboratorioA4` (HTML A4 escapato per `iframe[srcdoc]`).
- **Dati puri caricati pigramente** (convertiti da `Programmi A3/webapp-a3/src/data/`, nessun React/TS): `protocolData.js` (2109), `teoriaManualeData.js` (1029), `materialiPerAttivita.js` (1111), `materialiRapidi.js` (377), `schedeVisive.js` (2512), e `laboratori/` (`index.js` [35] + `labMod1.js`–`labMod8.js` [283–546]). Test `test-a3.mjs`.
- **`prompt-programma.js`** (83) — `PROMPT_PROGRAMMA` (testo del prompt per l'IA) e `copiaPrompt()`. Usato da `Programma`, `Programmi`.
- **`genogramma.js`** (501) — formato di GenoGram Creator e disegno nel tema: `LEGAMI`, `SESSI`, `famiglia(hex)`, `leggiGenogrammi`, `eGenogramma`, `eta`, `disegna(data, opz)`, `campione`, `scheda`. Puro. Usato da `Allegati`, `InBreve`, `geno/Genogramma`, `ponte-geno`. Test `test-genogramma.mjs`.
- **`ponte-geno.js`** (130) — ponte `postMessage` con GenoGram Creator: `PROTOCOLLO`, `URL_GENOGRAM` (`VITE_GENOGRAM_URL` o predefinito), `ORIGINE_GENOGRAM`, `nonce`, `messaggioValido`, `genogrammaDa`, `chiediAGenoGram`, `apriInGenoGram`, `richiestaInArrivo`, `ricevi`, `conferma`. Usa `genogramma`. Usato da `Allegati`, `RiceviGenogramma`, `Gruppo`. Test `test-ponte.mjs`.

### Esportazioni e demo

- **`esporta.js`** (64) — `stampa()` (`window.print()`), `word(titolo, sottotitolo, voci, nomeFile)` (libreria `docx` caricata al bisogno). Usato da `DiarioElenco`.
- **`esporta-tutto.js`** (384) — esportazione completa, puro: `FORMATO`, `VERSIONE`, `nomeFile`, `csv`, `mdPulito`, `mdHtml`, `componi(dati, file, opz)` (compone indice, JSON, CSV, schede). Usa `anagrafica`, `diagnosi`, `programmi`. Usato da `EsportaTutto`. Test `test-esporta.mjs`.
- **`zip-esporta.js`** (21) — `creaZip(voci, { password, avanza })` con zip.js (password AES-256, niente worker per via della CSP). Usato da `EsportaTutto`.
- **`demo.js`** (259) — `creaDemo()`: dati inventati (gruppi, classi, sedute attorno a oggi, un programma). Usa `date`, `programmi`. Usato da `dati.svelte.js` (import dinamico). **I dati devono restare inventati.**
- **`demo-immagini.js`** (76) — `creaImmaginiDemo()`: copertine e un disegno generati al volo (usa `immagini`).

---

## 5. `src/lib/centro/` (centro, custode, sincronizzazione, corsia veloce)

- **`config.js`** (51) — `CONFIG` (`custodeUrl`, `googleClientId`, `dev`, `firebase`), `DEMO`, `REALE`, `demo(si)`. `leggiFirebase()` ricava la configurazione web del progetto `psydiary-510307` (valori di ripiego nel codice, ogni campo sovrascrivibile con `VITE_FIREBASE_*`; `VITE_FIREBASE=off` la spegne; l'emulatore solo con `VITE_ACCESSO_DEV=1`). Non importa niente di interno. Usato da quasi tutto il «centro». **Qui si cambia il progetto Firebase o si corregge l'`apiKey`.**
- **`accesso.js`** (137) — accesso con Google Identity Services: `inizia`, `pulsante`, `accessoDev`, `prendiToken`, `rinnovaGoogle`, `idTokenGoogle`, `utenteAttuale`, `alCambio`, `invalida`, `esci`, `usaCreaSessione`, `scartaSessione`, `ErroreAccesso`. Gestisce `psy:token` (sessionStorage), `psy:account`, `psy:sessione` (sessione lunga del custode). Usa `config`. Usato da `rete-sync.svelte.js`, `sync.svelte.js`, `veloce.svelte.js`.
- **`cifra.js`** (143) — cifratura nel dispositivo: `generaFrase`, `normalizzaFrase`, `nuovaConfigurazione`, `apriConFrase`, `cifra`, `decifra`, `cifraByte`, `decifraByte`, `consegnaA`, `riceviChiave`, `portachiavi`, `ricordaChiave`, `dispositivo`, `salvaFrase`, `frase`, `dimenticaTutto`, `aB64`, `daB64`. PBKDF2-SHA256 600.000 iterazioni → AES-256-GCM; RSA-OAEP 3072 per la consegna; IndexedDB `psydiary-chiavi`. Usato dai sottomoduli di `sync` (`archivio-sync`, `immagini-sync`, `trasferimento-sync`, `chiave-sync`, `esporta-sync`, `sync.svelte.js`).
- **`voci.js`** (155) — puro: da oggetti a «voci» e ritorno. `CAMPI_PUBBLICI`, `idScheda`, `TABELLA_DI`, `ambitoDi`, `vociDi`, `idVociDi`, `destinazione`, `applica`, `unisci` (fusione a tre vie), `immaginiDi`. Usato dai sottomoduli di `sync` (`archivio-sync`, `immagini-sync`, `trasferimento-sync`, `esporta-sync`, `sync.svelte.js`), `EsportaTutto` (`immaginiDi`). Test `test-voci.mjs`. **Qui si decide in quale ambito sta ogni cosa e come si fondono due versioni.**
- **`trasporto.js`** (33) — puro: `inviaAlCustode(url, corpo, { fetchImpl, pausa })`: POST a Apps Script con i suoi particolari (reindirizzamenti, 404/5xx di consegna → GET senza rifare il POST). Usato da `rete-sync.svelte.js`. Test `test-trasporto.mjs`.
- **`misure.js`** (164) — puro: tempi del custode. `PER_TIPO`, `CHIAVE_MISURE`, `TIPI_MISURA`, `tipoDi`, `aggiungi`, `leggi`, `media`, `mediana`, `riepilogo`, `durata`, `giudizio`, `CHIAVE_FASI`, `FASI_TENUTE`, `pulisciFasi`, `aggiungiFasi`, `leggiFasi`, `operazioniDrive`, `righeFasi`. Usato da `rete-sync.svelte.js`, `VelocitaCustode`. Test `test-misure.mjs`.
- **`archivio-sync.svelte.js`** (170) — stato reattivo condiviso, coda locale e IndexedDB `psydiary-sync` (store `voci`, `meta`, connessione riusata). **Esporta**: `TABELLE_SYNC`, `sync` (fase, errore, negato, lavoro, inCoda, ultima, online, io, cfg, dispositivi, inAttesa, consegna, consegnata, ambiti), `ganciVeloce`, `ganciSync` (ganci interni verso l'orchestratore), `eOperatore`, `statoSync` (`chiavi`, `cursoriMem`, `improntaNota`, `ambitiImmagini`, `caricate`, `accessiCache`, `ultimaRisposta`, `incorso`), `chiave`, `chiavePerKid`, `ricaricaChiavi`, `aad`, `oggettoLocale`, `apriVoce`, `scriviInLocale`, `op`, `voceLocale`, `tutteLocali`, `scriviVoce`, `togliVoce`, `meta`, `scriviMeta`, `svuotaStoreSync`, `coda`, `salvaCoda`, `inCodaVoce`, `gestisceRiservati`, `riservato`, `gestisceGruppi`, `gruppoRiservato`, `programmaRiservato`, `opzVoci`, `elenchiCompleti`, `resetMemoriaSync`. **Usa**: `config`, `cifra`, `voci`, `dati.svelte.js`.
- **`rete-sync.svelte.js`** (122) — trasporto applicativo verso il custode, reinvii sicuri con `rid` e misure di velocità: `velocita` (`$state` con `misure`, `fasi`, `misurando`, `passo`, `ultima`, `errore`), `cancellaMisure`, `ErroreRete`, `ErroreCustode`, `ATTESE` [1500, 4000, 9000, 15000], `attendi`, `nuovoRid`, `chiamaUnaVolta`, `chiama`, `misuraOra`; collega `Auth.usaCreaSessione`. **Usa**: `config`, `accesso`, `trasporto`, `misure`, `archivio-sync.svelte.js`.
- **`immagini-sync.js`** (54) — caricamento e recupero cifrato di immagini e allegati (`caricaImmagini`, `recuperaImmagine`, `ricordaImmagini`, `tipoDaiByte`). **Usa**: `cifra`, `voci`, `immagini`, `archivio-sync`, `rete-sync`.
- **`trasferimento-sync.svelte.js`** (249) — motore di trasferimento e fusione: `invia`, `ricevi` (cursori, impronta, controllo `accesso` e cambio chiave, ripulitura ambiti rimossi), `applicaLive` (voci in tempo reale dalla corsia veloce con `applicaVoceConCoda`). **Usa**: `cifra`, `voci`, `dati.svelte.js`, `archivio-sync`, `rete-sync`, `immagini-sync`.
- **`chiave-sync.svelte.js`** (155) — chiave dell'aula e dispositivi: `nomeDispositivo`, `ottieniChiave`, `aspetta`, `intervalloAttesa` (5 s / 15 s / 60 s), `controllaChiave`, `controllaChiaveSeServe`, `aggiornaFase`, `consegnaChiavi`, `consegnaOra`, `creaChiave`, `inserisciChiave`, `mostraFrase`, `nuovaFrase`, `preparaChiave`, `elencoDispositivi`, `togliDispositivo`, `chiaveRicevuta`. **Usa**: `cifra`, `dati.svelte.js`, `archivio-sync`, `rete-sync`.
- **`accessi-sync.svelte.js`** (107) — accessi e condivisioni per ambito: `accessiNoti`, `leggiAccessi`, `salvaAccessi`, `personaAbilitata`, `gestisceCondivisioni`, `gestisceCondivisioniGruppi`, `gestisceCondivisioniProgrammi`, `condividiProgramma`, `condividiGruppo`, `condividiPaziente`. **Usa**: `dati.svelte.js`, `date`, `archivio-sync`, `rete-sync`.
- **`esporta-sync.js`** (64) — esportazione completa cifrata: `puoEsportareTutto`, `leggiEsportazioni`, `fraseCanonica`, `verificaFrase`, `raccogliTutto`. **Usa**: `cifra`, `voci`, `immagini`, `archivio-sync`, `rete-sync`, `immagini-sync`.
- **`sync.svelte.js`** (268) — punto di ingresso pubblico e orchestratore del ciclo di sincronizzazione: **coordina** `avvia`, `prepara`, `sincronizza`, `segna`, `programma` (`ATTESA_MASSIMA` 6000, `INTERVALLO_GIRO` 30000, `INTERVALLO_VERIFICA` 300000), `gestisciErrore`, `confermaNegato`, `controllaScadenza`, `cancellaDatiAula`, `riprova`, `esci`, `veloceInterno` (`contesto`, `applica` = `applicaLive`, `chiaveRicevuta`, `cifraChiaveA`, `abilitaSuCustode`, `personaAbilitata`, `riallinea`), `accessoDev`, `pulsanteGoogle`, aggancia `ganciSync`; **riesporta al 100%** tutte le 37 esportazioni esistenti (`sync`, `velocita`, `ganciVeloce`, `veloceInterno`, `TABELLA_DI` e tutte le funzioni). **Usato da**: `App`, `veloce.svelte.js` e tutte le schermate del centro.
- **`firebase-sdk.js`** (16) — importa per nome solo ciò che serve della libreria `firebase` (app, auth, firestore) e lo esporta come `sdk`. Viene caricato solo con `import()` pigro da `veloce.js` (pezzo a parte del sito). Per aggiungere una funzione di Firebase: aggiungila qui, non importare «`*`».
- **`veloce.js`** (508) — la corsia veloce, ESM puro in tre parti: (1) funzioni pure (`RITENZIONE_MS`, `RICHIESTA_MS`, `MAX_BUSTA`, `MAX_IN`, `ATTESA_RIPROVA_MS`, `MAX_PUBBLICAZIONI`, `configurata`, `codiceVerifica`, `formatoCodice`, `pianoAscolto`, `costruisciModifica`, `classificaErrore`); (2) `creaMotore(dep)` con un `backend` e `sync` come interfacce (metodi `avvia`, `ferma`, `spegni`, `ricalcola`, `pubblica`, `chiaveArrivata`, `consegna`, `avviaChiave`, `smista`, `attiva`, `stato`, `richieste`); (3) `creaBackendFirebase`, `caricaSdk`, `backendPigro`. Usato da `veloce.svelte.js` e `tools/test-veloce.mjs`. Schema e scelte: `docs/firestore-progetto.md`.
- **`veloce.svelte.js`** (99) — aggancia il motore all'app: stato `veloce` (`presente`, `attiva`, `motivo`, `serveAccesso`, `rete`, `fisso`, `codice`, `richieste`, `pubblicate`, `ricevute`, `manuale`), `avviaVeloce` (chiamato da `App`), `attivaVeloce`, `riprovaVeloce`, `consegnaVeloce`, `impostaManuale`, `formatoCodice`. Un `$effect.root` riallinea il motore quando cambiano `sync.fase`, `sync.io`, `sync.cfg`, `sync.ambiti`. Memoria locale: `psy:consegna-manuale`, `psy:veloce:*`. Usa `config`, `accesso`, `sync`, `veloce.js`. Usato da `App`, `ConsegnaChiave`, `CorsiaVeloce`, `Ingresso`, `Impostazioni`.

---

## 6. `src/lib/editor/`

- **`tiptap.js`** (302) — `creaEditor(parent, opz)`: editor TipTap/ProseMirror con markdown sotto (StarterKit, liste da fare, immagini, menzioni `@`, tag `#`, tendina dei suggerimenti senza librerie, scorciatoie). Usa `parole`, `immagini`, `maschere`. Usato solo da `components/Editor.svelte`. **Per una nuova scorciatoia o estensione: qui; poi aggiorna l'elenco in `Impostazioni.svelte` («Scorciatoie dell'editor»).** Nessuna scorciatoia a lettera singola mentre si scrive.

---

## 7. `src/components/`

### Condivisi (`src/components/*.svelte`)

| File (righe) | Responsabilità · props principali | Usato da | Usa (interno) |
|---|---|---|---|
| `Foglio.svelte` (483) | foglio della seduta: barra superiore (`barra-foglio` con stato salvataggio, prec/succ, «Pagina intera», menu `⋯`, pulsante di chiusura), badge di stato («Resoconto da scrivere», «Oggi»), presenze a pillole (`pill-presenza`), note «Fissato in cima», preparazione, resoconto, appunti sui singoli partecipanti, promemoria; salva dopo 600 ms. `s`, `alCambioId`, `pagina`, `chiudi`, `prec`, `succ`, `apriAltra` | `Calendario`, `SedutaPagina` | `Editor`, `Md`, `CampoData`, `CampoOra`, `SerieDialogo`, `DalProgramma`, `Immagine`, `dati`, `serie`, `date`, `orario` |
| `Editor.svelte` (143) | involucro dell'editor TipTap | `Foglio`, `Gruppo`, `Nota`, `Programma`, `Ragazzo` | `lib/editor/tiptap`, `dati`, `parole` |
| `Md.svelte` (47) | lettura di testo markdown (tag cliccabili, caselle spuntabili, immagini in bicromia) | `Foglio`, `Voce`, `Gruppo`, `Ragazzo` | `testo`, `dati`, `immagini`, `maschere`, `ui` |
| `Crea.svelte` (223) | «Nuova seduta o nota»: punto unico per iniziare nota veloce o seduta (con «Resoconti da completare» e «Primo colloquio») | `App` | `Ripeti`, `Scelta`, `CampoData`, `CampoOra`, `serie`, `rotta`, `date` |
| `Cerca.svelte` (131) | ricerca unica (pazienti, gruppi, tag, testo, date) | `App` | `dati`, `rotta`, `date` |
| `Agenda.svelte` (128) | griglia a ore della settimana con badge stato (`segno-pill`). `giorni`, `perGiorno`, `oggi`, `scelta`, `apri`, `segno`, `piano` | `Calendario` | `agenda`, `dati`, `ui`, `Cerchio` |
| `Cerchio.svelte` (13) | cerchio a matita attorno a «oggi». `seme` | `Agenda`, `Calendario` | — |
| `SerieDialogo.svelte` (140) | crea/modifica/termina una serie. `se`, `nuova`, `chiudi` | `ElencoSerie`, `Foglio` | `dati`, `serie`, `Ripeti`, `Scelta`, `CampoData`, `CampoOra` |
| `ElencoSerie.svelte` (62) | elenco delle ricorrenze di un gruppo/paziente. `gruppoId`, `ragazzoId`, `mostraFinite`, `conTitolo` | `Gruppo`, `Ragazzo`, `Ricorrenze` | `dati`, `serie`, `SerieDialogo` |
| `Ripeti.svelte` (75) | scelta del ritmo e della fine di una serie | `Crea`, `SerieDialogo` | `serie`, `Scelta`, `CampoData` |
| `ElencoSospesi.svelte` (74) | idee in sospeso di un paziente o gruppo. `tipo`, `id`, `titolo` | `Gruppo`, `Ragazzo`, `Sospesi` | `dati`, `date` |
| `DiarioElenco.svelte` (79) | elenco del diario con filtri, export Word e stampa | `Diario`, `Gruppo`, `Ragazzo` | `Filtri`, `Voce`, `esporta`, `dati` |
| `Filtri.svelte` (83) | filtri del diario (tipo, tag, date, testo). `voci`, `filtro` (bindable), `tipi` | `DiarioElenco` | `CampoData`, `dati`, `date` |
| `Voce.svelte` (86) | una voce di diario/storico (data a sinistra, contenuto a destra) | `DiarioElenco` | `Md`, `dati`, `orario`, `date` |
| `InBreve.svelte` (121) | riepilogo in intestazione del paziente: diagnosi, familiari, genogramma, profilo. `r`, `apriAnagrafica` | `Ragazzo` | `anagrafica`, `diagnosi`, `genogramma`, `immagini`, `geno/Genogramma` |
| `DiagnosiElenco.svelte` (81) | diagnosi multiple con codice e suggerimenti. `elenco`, `modificabile`, `alCambio` | `Ragazzo` | `diagnosi` (`DIAGNOSI_COMUNI`) |
| `Allegati.svelte` (237) | allegati dell'anagrafica e import di genogrammi. `elenco`, `gestisce`, `alCambio` | `Gruppo`, `Ragazzo` | `immagini`, `genogramma`, `allega-geno`, `ponte-geno`, `geno/Genogramma` |
| `Alunni.svelte` (97) | alunni di una classe. `alunni`, `gestisce`, `alCambio` | `Gruppo` | `classe`, `parole` |
| `Assegnazioni.svelte` (265) | programmi assegnati (incluso `CATALOGO_A3_META`), miniature SVG A3, copia ordine da altro gruppo, pulsante **«Organizza a tutto schermo»**, dettaglio compatto e «Sequenza libera unità» (`ordineUnita`), unità saltate, versione nuova. `o`, `tipo`, `gestisce`, `alCambio` | `Gruppo`, `Ragazzo` | `programmi`, `a3/meta`, `a3/MiniaturaModuloA3`, `OrganizzaPercorsoDialog`, `dati`, `Scelta`, `Immagine` |
| `OrganizzaPercorsoDialog.svelte` (485) | `<dialog>` a tutto schermo per riorganizzare moduli e unità di un gruppo/paziente con Drag & Drop e frecce («Per moduli» / «Sequenza libera unità»), tasti «In corso» (anche più unità insieme) e «Già fatta», contatori e stati colorati. `aperto`, `a`, `soggettoNome`, `soggettoId`, `sedute`, `gestisce`, `onCambia`, `onChiudi` | `Assegnazioni`, `Programmi` | `programmi`, `a3/meta`, `a3/MiniaturaModuloA3`, `Icona`, `Immagine`, `date` |
| `DalProgramma.svelte` (154) | nel foglio, unità del programma («Usa» inserisce solo il titolo sintetico, «Annulla» scollega e ripulisce l'argomento, «Apri in aula» apre l'unità A3). `s`, `collega`, `scollega`, `esito` | `Foglio` | `programmi`, `a3/meta`, `a3/link`, `a3/MiniaturaModuloA3`, `dati`, `Immagine`, `Icona` |
| `Condivisione.svelte` | «Chi lo vede» di un paziente/gruppo/classe/programma (3 livelli per gruppi e classi con `gruppi-operatori`). `r`, `g`, `p` | `Gruppo`, `Programma`, `Ragazzo` | `dati`, `centro/sync` (`condividi*`, `gestisceCondivisioni*`, `gestisceGruppiOperatori`), `config` |
| `Etichette.svelte` (52) | etichette colorate. `valori`, `modificabile`, `alCambio`, `piccole`, `filtro` | `Ragazzi`, `Ragazzo` | `etichette`, `Suggerimenti`, `dati` |
| `FiltroCartelle.svelte` (116) | cartelle sopra un elenco: crea, trascina (dataTransfer `application/x-psy`), rinomina, archivia | `Gruppi`, `Ragazzi` | `Icona` |
| `Cartella.svelte` (38) | campo «cartella» di un paziente/gruppo. `valore`, `proposte`, `modificabile`, `alCambio` | `Gruppo`, `Ragazzo` | `Icona` |
| `Accessi.svelte` | **solo demo**: assegnazione separata di pazienti, gruppi terapeutici e classi ai tirocinanti | `Impostazioni` | `dati`, `Immagine` |
| `EsportaTutto.svelte` (146) | esportazione completa cifrata (solo operatori) | `Impostazioni` | `centro/sync`, `esporta-tutto`, `zip-esporta`, `immagini`, `voci` |
| `RiceviGenogramma.svelte` (100) | riceve un genogramma da GenoGram Creator e lo allega (sempre montato in `App`) | `App` | `ponte-geno`, `allega-geno`, `dati`, `rotta`, `sync`, `Scelta`, `geno/Genogramma` |
| `Immagine.svelte` (74) | immagine in bicromia dentro una maschera a mano; torna a colori al passaggio. Senza immagine mostra l'iniziale | `Foglio`, `Calendario`, `Gruppi`, `Gruppo`, `Programma`, `Programmi`, `Ragazzi`, `Ragazzo`, `Accessi`, `Assegnazioni`, `DalProgramma` | `immagini`, `maschere` |
| `Visore.svelte` (24) | immagine a colori a tutto schermo (`ui.visore`) | `App` | `immagini` |
| `Scelta.svelte` (158) | menu a tendina nel tema (al posto del `<select>`): `opzioni: [{ valore, etichetta, gruppo?, disattiva? }]`; frecce, Home/End, Invio/Spazio, Esc, lettere | `Crea`, `Ripeti`, `SerieDialogo`, `Assegnazioni`, `RiceviGenogramma`, `AccessiCentro`, `Gruppo`, `Ragazzo` | — |
| `Suggerimenti.svelte` (97) | campo di testo libero con suggerimenti `[{ valore, gruppo? }]` | `Etichette`, `Ragazzo` | — |
| `CampoData.svelte` (48) / `CampoOra.svelte` (42) | campi data (gg/mm/aaaa) e ora (12/24) | molte schermate | `orario` |
| `Icona.svelte` (46) | icone a tratto: mappa `P` di nome → percorso SVG (`trascina`, `espandi`, `proiettore`, `laboratorio`, `spunta`, `play`, `pausa`…). **Per una nuova icona aggiungi il nome qui.** | quasi tutti | — |
| `Aggiorna.svelte` (31) | registra il service worker (non in sviluppo), mostra «C'è una nuova versione → Aggiorna», controlla ogni ora | `App` | — |

### `src/components/centro/` (interfaccia del centro)

| File (righe) | Responsabilità | Usato da | Usa |
|---|---|---|---|
| `Ingresso.svelte` (123) | pagina d'ingresso: accesso Google, creazione/inserimento della chiave, attesa della chiave (con codice di verifica), «Guarda la demo» | `App` | `sync`, `veloce.svelte`, `config` |
| `StatoSync.svelte` (41) | il pallino in alto: stato, ora dell'ultima sincronizzazione, avviso se è ferma; accanto, `ConsegnaChiave` compatto se qualcuno aspetta | `App` | `sync`, `ConsegnaChiave`, `orario` |
| `ConsegnaChiave.svelte` (88) | «Consegna la chiave a chi la aspetta»; richieste in arrivo con codice; scelta consegna manuale. `compatto`, `dopo` | `AccessiCentro`, `StatoSync` | `sync`, `veloce.svelte`, `rotta` |
| `AccessiCentro.svelte` | Persone e accessi: operatori e tirocinanti, scadenze, assegnazione separata di pazienti, gruppi terapeutici e classi, dispositivi | `Impostazioni` | `sync`, `dati`, `ConsegnaChiave`, `Scelta`, `CampoData` |
| `CorsiaVeloce.svelte` (35) | riga «Corsia veloce: attiva / spenta (motivo)», tasti «Attiva la corsia veloce» e «Riprova» | `Impostazioni` | `veloce.svelte` |
| `VelocitaCustode.svelte` (136) | riquadro «Velocità del custode» con «Misura ora» e «Dettagli» delle fasi | `Impostazioni` | `sync`, `misure` |
| `StrisciaDemo.svelte` (29) | striscia «dati di prova» con «Ricomincia dai dati di prova» | `App` | `config`, `dati` |

### `src/components/geno/` (genogrammi)

- **`Genogramma.svelte`** (141): disegna un genogramma nel tema. `data`, `titolo`, `anteprima`. Usa `genogramma` (`disegna`, `campione`, `scheda`, `SESSI`) e `Primitiva`. Usato da `Allegati`, `InBreve`, `RiceviGenogramma`.
- **`Primitiva.svelte`** (16): un segno SVG (ricorsivo). `p`.

### `src/components/a3/` (strumenti d'aula e laboratori Taccuino A3 · caricati pigramente)

Tutto il CSS è in `a3.css` (531 righe, prefisso `.a3-`, solo token di `tokens.css`), importato da `VistaProgrammaA3.svelte` così resta nel chunk lazy:
- **`MiniaturaModuloA3.svelte`** (106): vignette SVG leggere per i moduli `mod-1`..`mod-8` con colore categoria (senza dipendere dai dati statici pesanti; usata anche in `Programmi`, `Assegnazioni`, `OrganizzaPercorsoDialog`, `DalProgramma`).
- **`ImportaArchivioA3Dialog.svelte`** (265): `<dialog>` locale per leggere `Archivio_Protocollo_A3.json`, salvare i profili per fascia d'età come modelli in biblioteca e allineare ordine + `giaFatte`/`saltate` sui gruppi reali.
- **`VistaProgrammaA3.svelte`** (281): ingresso pigro A3 da `Programma.svelte`; supporta sia il catalogo base sia modelli A3 per fascia d'età, assegnazione rapida a un gruppo reale (anche copiando ordine), importazione JSON, 3 schede (*Percorso*, *Laboratori d'aula M1–M8*, *Strumenti rapidi & Cassetta*), apertura diretta unità da `query`.
- **`VistaUnitaA3.svelte`** (414): vista operativa a 4 fasi (`1 · Prepara`, `2 · In aula`, `3 · Materiali`, `4 · Chiudi`), miniatura modulo, timer 120 min sui 5 blocchi, selettore fascia età (`11–13`/`14–16`), salvataggio su `seduta.programma` via `aggiornaSeduta`.
- **`SedutaPreparaA3.svelte`** (225) / **`SedutaInAulaA3.svelte`** (204) / **`SedutaChiudiA3.svelte`** (104): le fasi operative (checklist, teoria/fonti `[FONTE WORKSPACE]`/`[INTEGRAZIONE CLINICA A3]`, lavagna SST, copioni A/B, pause filtrabili, missioni su 3 livelli, tasti V/P/X `>= 74 px`, note).
- **`ProiettoreA3.svelte`** (86): `<dialog>` full-viewport senza regia per Lavagna SST, Copione A/B e Schema visivo.
- **`SchedaPersonaleA3.svelte`** (284): schede operative A4 legate ai membri reali del gruppo/seduta + `@gruppo`, supporti visivi cliccabili e anteprima/stampa A4 in `<dialog>` + `<iframe srcdoc>`.
- **`StrumentiRapidiA3.svelte`** (208), **`PropostaLaboratorioA3.svelte`** (43), **`RiferimentiSchedeA3.svelte`** (39), **`IllustrazioniA3.svelte`** (217).
- **`laboratori/`**: `HubLaboratoriA3.svelte` (46), `LaboratorioInterattivoA3.svelte` (412: tutti i 7 tipi di attività, Rimescola, Nascondi/Mostra immagini, Proiettore `<dialog>`, Stampa A4), `StrumentoModuloWidgetA3.svelte` (239: i 6 widget tattili), `IllustrazioniLabA3.svelte` (14).

---

## 8. `src/views/` (una per rotta)

| File (righe) | Rotta | Responsabilità | Componenti e moduli principali |
|---|---|---|---|
| `Calendario.svelte` (392) | `#/calendario` | settimana come agenda a tutta larghezza o elenco (`psy:cal-forma`), striscia rapida (prossima di oggi, accesso diretto «Apri in aula» A3 e resoconti da scrivere), foglio a cassetto da destra (`>= 960 px`, chiudibile con Esc) | `Agenda`, `Foglio`, `Cerchio`, `Immagine`, `agenda`, `a3/link`, `dati` |
| `SedutaPagina.svelte` (43) | `#/seduta/<id>` | il foglio a tutta pagina (telefono, link diretti); seduta precedente/successiva | `Foglio` |
| `Ragazzi.svelte` (172) | `#/ragazzi` | elenco pazienti, filtri per etichette e cartelle, creazione | `FiltroCartelle`, `Etichette`, `Immagine`, `rapido`, `etichette` |
| `Ragazzo.svelte` (373) | `#/ragazzo/<id>` | pagina del paziente: schede Diario / Anagrafica / Primi colloqui, «In breve», fissato in cima, appuntamenti fissi, note importanti, promemoria, allegati, condivisione, programmi | `InBreve`, `DiagnosiElenco`, `Allegati`, `Etichette`, `Cartella`, `Condivisione`, `Assegnazioni`, `ElencoSerie`, `ElencoSospesi`, `DiarioElenco`, `Editor`, `Md`, `anagrafica`, `famiglia`, `diagnosi` |
| `Gruppi.svelte` | `#/gruppi` · `#/classi` | elenco separato (`modo="terapeutico"` o `"classe"`), cartelle proprie, anno scolastico, creazione | `FiltroCartelle`, `rapido`, `classe`, `Immagine` |
| `Gruppo.svelte` | `#/gruppo/<id>` · `#/classe/<id>` | pagina di un gruppo o classe: membri con date, alunni, prossime sedute (con apertura rapida «Apri in aula» A3), storico, copertina, genogramma di classe, programmi, condivisione | `Alunni`, `Allegati`, `Assegnazioni`, `Condivisione`, `DiarioElenco`, `ElencoSerie`, `ElencoSospesi`, `Editor`, `classe`, `ponte-geno`, `allega-geno`, `a3/link` |
| `Diario.svelte` (38) | `#/diario` | linea del tempo dell'aula (query: tag, filtri) | `DiarioElenco`, `dati` |
| `Sospesi.svelte` (45) | `#/sospesi` | «Promemoria»: tutte le idee e cose da portare senza data | `ElencoSospesi` |
| `Nota.svelte` (105) | `#/nota/<id>` | una nota libera (categoria, data, testo) | `Editor`, `CampoData`, `dati` |
| `Programmi.svelte` (362) | `#/programmi` | «Percorsi e materiali»: tre schede *Avviati* (percorsi attivi di gruppi/classi/individuali con avanzamento, prossima unità, «Apri in aula» e «Organizza»), *Standard* (Protocollo A3 e modelli con griglia moduli a 2 colonne) e *Archiviati* (conclusi/completati consultabili e riapribili); importazione `Archivio_Protocollo_A3.json`, da documento e «Copia il prompt per l'IA» | `programmi`, `a3/meta`, `a3/link`, `a3/MiniaturaModuloA3`, `a3/ImportaArchivioA3Dialog` (lazy), `OrganizzaPercorsoDialog`, `prompt-programma`, `Immagine`, `date` |
| `Programma.svelte` (281) | `#/programma/<id>` | moduli, unità, attività libere, immagini, condivisione; per `eCatalogoA3` carica pigramente `VistaProgrammaA3` | `programmi`, `a3/meta`, `a3/VistaProgrammaA3` (lazy), `immagini`, `Editor`, `Condivisione` |
| `Ricorrenze.svelte` (25) | `#/ricorrenze` | «Appuntamenti fissi»: tutte le serie ricorrenti | `ElencoSerie` |
| `Impostazioni.svelte` (174) | `#/impostazioni` | tema, 28 stili, orari, parole, accesso, chiave, persone e accessi, corsia veloce, velocità, esportazione, scorciatoie; in demo la scelta della persona | `centro/*`, `Accessi`, `EsportaTutto`, `dati` (`STILI`, `impostaStile`, `impostaTema`), `orario`, `parole`, `sync` |

Le viste con id sono avvolte in `{#key rotta.parti[1]}` in `App.svelte`. Nessuna vista è importata da altre viste: solo da `App`.

---

## 9. `src/styles/`

- **`tokens.css`** (145): variabili (tipografia `--f-display` Gloock, `--f-testo` Archivo Variable, `--f-mano` La Belle Aurore; colori OKLCH `--carta*`, `--inchiostro*`, `--matita*`, `--spot*`; scale `--t-*`, `--s-*`; raggi; movimento; colori dei genogrammi `--g-*`). Tema carta (chiaro, di serie) e inchiostro (scuro): il blocco scuro è scritto **due volte** (`:root[data-tema='scuro']` e dentro `@media (prefers-color-scheme: dark)` con `:root:not([data-tema='chiaro'])`): **se cambi un valore scuro, cambialo in entrambi.**
- **`base.css`** (177): reset, tipografia, `.display`, `.eti`, `.mano`, `.sotto`, `.piccolo`, `.vis-nascosto`, `.btn` (`.pieno`, `.spot`, `.nudo`, `.piccolo`), `.ico`, `.campo`, `.input`, `.tag`, `.retino`, testo delle note `.md`, `.menzione`, `prefers-reduced-motion`, stampa (`.no-stampa`), bicromia (`.duo-g`, `.duo-ed`), `.sugg*`.
- **`stili.css`** (528): i **27 stili alternativi** al Taccuino. Ogni stile: un blocco `:root[data-stile='<id>']` (variabili e font), la variante `[data-tema='scuro']`, la variante `@media (prefers-color-scheme: dark)` con `:not([data-tema='chiaro'])`, poi regole su classi globali (`.display`, `.eti`, `.mano`, `.btn`, `.barra`, `.retino`…), spesso con `!important`. In fondo: correzioni per `.barra` (`pop`, `tipografia`) e `.margine` (stili con riquadro o maiuscole). Deve venire **dopo** `base.css`. Gli id sono quelli di `STILI` in `stili.js` (riesportato da `dati.svelte.js`).

---

## 10. `custode/`

- **`core.js`** (1138) — tutta la logica del custode, **nessun servizio Google**; la stessa gira in Apps Script, nel custode locale e nei test. `var PD = IIFE` che esporta `{ SCHEMA, TIPI, RUOLI, SOLO_ADMIN, PERCORSI, RE, creaCustode, stabile }` (anche `module.exports` per Node). `creaCustode(amb)` riceve l'«ambiente» `amb`: `archivio` (`leggiJSON`, `leggiMoltiJSON` facoltativo, `scriviJSON`, `esiste`, `conLock`), `verificaToken`, `creaSessione`, `proprietario`, `ora`, `cache` (`get`/`put`/`remove`), `specchio` (Firestore REST, facoltativo), `misure`, `ricordo` (risposte ripetibili, 10 min). Restituisce `{ gestisci, azioni, revocaScaduti, riscalda, riallinea, erroreSpecchio, copiaFirestore }`. Dentro: validatori (`testoV`, `interoV`, `idV`, `oggettoV`, `listaV`, `b64V`, `bustaV`, `validaCifratura`, `validaAccessi`), `profiloDi`/`utenteDa`, `vedeAmbito`, `conLock`, stato in cache (`statoRapido`, `recupera`, `statoMutato`), letture batch `lettiMolti` / `A.leggiMoltiJSON` (usate da `sync`, `esporta.ambiti`, `recupera`, `scriviStatoCache`), `archiviaStoria`, `improntaDi`, `pubblica`, `revocaChiavi`, `condivisione`, `copiaFirestore`, `specchia`, `specchiaSicuro`, `riallinea`, `pulisciFirestore`, e le **azioni** (`azioni['io']`, `cifratura.leggi/imposta`, `dispositivo.registra/chiave/togli`, `dispositivi.elenco/abilita`, `accessi.leggi/salva`, `sync`, `paziente|gruppo|programma.condivisione`, `voce.storia`, `esporta.inizia/ambiti/immagine`, `esportazioni.leggi`, `immagine.carica/leggi`). Costanti: `TIPI` (`ragazzo, scheda, gruppo, seduta, nota, sospeso, serie, programma`), `SOLO_ADMIN`, `STORIA_PER_VOCE` 15, `BOZZE_MS` 30 min, `RAFFICA_MS` 3 min, `MAX_SPORCHI` 8, `MAX_VOCE` 2 MB, `MAX_IMMAGINE` 8M, percorsi `P` (`_config/…`, `Dati/…`, `Storia/…`, `Immagini/…`). Usato da `Codice.gs` (composto da `tools/componi-custode.cjs`), `tools/custode-locale.cjs`, test. **Non importa niente dell'app.**
- **`Codice.gs`** (731) — collegamento a Google: `doPost`, `doGet` (`versione`, `configurato`, `corsiaVeloce`), `custode_()` (assembla `PD.creaCustode` con i servizi veri), `archivioDrive_()` (layer Google Drive API v3 via `UrlFetchApp.fetch`/`fetchAll` con `ScriptApp.getOAuthToken()` e `supportsAllDrives=true` + fallback automatico su `DriveApp` in caso di `apiFallita`; `leggiMoltiJSON` a blocchi da 15 con listing per cartella e rispetto del lock; `scriviTesto`, `eliminaSubito`, `nomiEIdFile`, `nomiFile`; cache di id `f<gen>:...` e di contenuti `c<gen>:...`, `LockService`), `cacheStato_()`, `cacheServizio_()`, `firestore_()` (REST con `ScriptApp.getOAuthToken()`), `verificaToken_()` (token Google, sessione `s1.…`), `creaSessione_`/`verificaSessione_` (`SESSIONE_GIORNI` 180), `proprietario_()`, `impostazione_()`, `op_()` (conta le operazioni Drive e API REST per le misure), `VERSIONE_CUSTODE` (`'1.3.0'`); funzioni da eseguire a mano nell'editor: `configura`, `attivaRisveglio`, `disattivaRisveglio`, `risveglio` (precarica i 5 config con `leggiMoltiJSON`), `configuraFirebase`, `impostaFirebase('id')`, `riallineaFirebase`, `disattivaFirebase`, `svuotaCache`. Proprietà dello script: `CARTELLA_RADICE`, `GOOGLE_CLIENT_ID`, `PROPRIETARIO`, `SESSIONE_SEGRETO`, `GENERAZIONE_CACHE`, `FIREBASE_PROJECT_ID`. Provato da `tools/test-appsscript.cjs` con servizi simulati.
- **`appsscript.json`** (16): manifesto (fuso Europe/Rome, V8, app web «esegui come me» e accesso «chiunque», scope `datastore`, `drive`, `script.external_request`, `script.scriptapp`, `userinfo.email`; nessun servizio avanzato abilitato).
- **`package.json`** (1): `{ "type": "commonjs" }` (il progetto è ESM, `core.js` è CommonJS).

---

## 11. `tools/` (strumenti e test)

### Strumenti

- **`componi-custode.cjs`** (31): legge `custode/core.js` (toglie l'ultima riga `module.exports`) e `custode/Codice.gs`, scrive `custode-pronto/` (ignorata da git): `Codice.gs`, `Configurazione.gs` (con `GOOGLE_CLIENT_ID` e `PROPRIETARIO` dall'ambiente), `appsscript.json`, **`custode-completo.gs`** (tutto in uno, da incollare a mano). Lanciato da `npm run custode`, dal workflow e da `test-appsscript.cjs`.
- **`custode-locale.cjs`** (129): custode su `http://localhost:8787` con la **stessa `core.js`**, file su disco (`archivioSuDisco` con `leggiMoltiJSON`), cache in memoria (`cacheInMemoria`), accesso finto `dev:<email>|<nome>`. Esporta `creaLocale`, `archivioSuDisco`, `firestoreEmulatore`. Variabili: `PROPRIETARIO`, `GUASTI`, `CONTA`, `FIRESTORE`, `PROGETTO`. Usato dai test e da `npm run custode:locale`.
- **`installa-custode.mjs`** (87): `npm run custode:installa -- <client-id>`: con `clasp@2.4.2` crea/aggiorna il progetto Apps Script, distribuisce e imposta le variabili GitHub se c'è `gh`.
- **`test-firebase.sh`** (18): prepara gli strumenti in `~/.cache/psydiary-firebase` (o `FB_DIR`), lancia `test-veloce.mjs` e poi, con gli emulatori (`firebase emulators:exec`), `test-firebase.cjs` e `test-firebase-browser.cjs`. Serve Java. Mai il progetto vero.

### Test (in `npm test`, in quest'ordine)

| Test | Cosa prova | Modulo provato |
|---|---|---|
| `test-custode.cjs` (671) | permessi, riservati, condivisioni, accessi, conflitti, reinvii, storia, cambio di ambito, immagini, dispositivi, esportazione, accesso a tempo, impronta, raffica, chiamate batch `leggiMoltiJSON` e fallback, operazioni sui file | `custode/core.js` via `custode-locale.cjs` |
| `test-appsscript.cjs` (494) | compone `custode-completo.gs` e lo esegue in una `vm` con Drive, Drive API v3 (`fetch`/`fetchAll`), Cache, Lock, UrlFetch finti; fallback DriveApp su 403; conta le operazioni Drive per tipo; corsia veloce nel collegamento | `custode/Codice.gs` |
| `test-voci.mjs` (102) | ambiti (inclusi gruppi/sedute A3), divisione paziente/scheda, fusione a tre vie (`vpx`, `schede`) | `lib/centro/voci.js` |
| `test-veloce.mjs` (558) | piano degli ascolti, motore con backend finto, **copia degli accessi confrontata con ciò che il custode risponde a ogni persona** | `lib/centro/veloce.js` + `core.js` |
| `test-serie.mjs` (41) | ritmi, eccezioni, «questa e le successive» | `lib/serie.js` |
| `test-trasporto.mjs` (34) | reindirizzamenti e 404 di Apps Script, nessun POST ripetuto | `lib/centro/trasporto.js` |
| `test-misure.mjs` (66) | statistiche dei tempi e fasi | `lib/centro/misure.js` |
| `test-genogramma.mjs` (58) | lettura e disegno dei genogrammi | `lib/genogramma.js` |
| `test-agenda.mjs` (18) | sovrapposizioni e spazi | `lib/agenda.js` |
| `test-ponte.mjs` (28) | validazione dei messaggi `postMessage` | `lib/ponte-geno.js` |
| `test-classe.mjs` (18) | alunni e genogramma di classe | `lib/classe.js` |
| `test-esporta.mjs` (71) | zip e contenuto dell'esportazione completa (**richiede `npm ci`**: usa zip.js) | `lib/esporta-tutto.js`, `lib/zip-esporta.js` |
| `test-programmi.mjs` (163) | assegnazioni (incluso A3 leggero, `fasciaEta`, `giaFatte`), ordine moduli, `ordineUnita`, Drag & Drop a posizione esatta, `copiaOrdine`, avanzamento, import/export testuale, `pianoDi` A3, prompt | `lib/programmi.js`, `lib/prompt-programma.js`, `lib/a3/*` |
| `test-a3.mjs` (118) | loader lazy catalogo/laboratori A3, coerenza ID meta/protocolData, 7 tipi/6 strumenti, `sessione.js`, `importa.js` (JSON Taccuino A3), escaping e HTML stampa A4 | `lib/a3/*` |
| `test-orario.mjs` (28) | date gg/mm/aaaa e orari 12/24 ore | `lib/orario.js` |

### Solo con gli emulatori (`npm run firebase:prova`)

- **`test-firebase.cjs`** (373): regole contro il custode vero (persona × ambito × tipo).
- **`test-firebase-browser.cjs`** (180): tre browser Playwright con Vite, custode locale ed emulatori.

---

## 12. `public/`

- `tema.js`: applica `data-tema` e `data-stile` da `localStorage` (`psy:tema`, `psy:stile`) prima del primo disegno. File a parte perché la CSP vieta gli script inline.
- `favicon.svg`, `icone/` (`icona-192.png`, `icona-512.png`, `mascherabile-512.png`, `apple-180.png`): icone dell'app e del manifest (`vite.config.js`).
- `privacy.html`: informativa privacy (pagina autonoma con la sua CSP), linkata dalla pagina d'ingresso.

---

## 13. `.github/workflows/`

- **`pubblica.yml`** (126), «Pubblica PsyDiary»: a ogni push su qualunque branch e a mano (`workflow_dispatch`). Job `costruisci` (Node 22, `npm ci`, `npm test`, `npm run build` con `CUSTODE_URL`/`GOOGLE_CLIENT_ID`, `node tools/componi-custode.cjs`, artifact **`custode-apps-script`**, riepilogo, verifica di Pages e `upload-pages-artifact` sul branch principale **o** su esecuzione manuale `workflow_dispatch`); job `pubblica` (`deploy-pages`, sul branch principale **o** `workflow_dispatch`, così si può pubblicare manualmente anche da branch secondari); job `custode` (solo branch principale e solo con la variabile `SCRIPT_ID`: `clasp push`/`deploy` se c'è il segreto `CLASPRC_JSON`). Se `npm test` fallisce non si pubblica.

---

## 14. `docs/`

`CONTINUARE-IL-LAVORO.md` (guida tecnica precedente, base di `HANDOFF.md`), `messa-in-servizio.md` (guida passo per passo, in ritardo sui tempi di sincronizzazione), `firebase.md` (corsia veloce, passo per passo), `firestore-progetto.md` (schema e decisioni). Vedi `HANDOFF.md` sezione 1 e 15.

---

## 15. Dove intervenire: ricette per i compiti tipici

### Aggiungere uno stile
1. Voce in `STILI` (`lib/stili.js`, riesportato da `dati.svelte.js`): `[id, nome, descrizione, [carta, inchiostro, spot], 'Font']`. L'id è lo stesso del blocco CSS.
2. In `src/styles/stili.css`: blocco `:root[data-stile='<id>']` (variabili e font), variante `[data-tema='scuro']`, variante `@media (prefers-color-scheme: dark)` con `:not([data-tema='chiaro'])`, poi le regole sulle classi globali.
3. Font: pacchetto `@fontsource/…` in `package.json` e import in `src/main.js` (solo i pesi usati: pesano nel precache).
4. Controlla ogni vista in chiaro e scuro, telefono e computer, e le correzioni in fondo a `stili.css` per gli stili con riquadro o maiuscole (`.barra`, `.margine`). **Proponi all'utente prima di aggiungere stili: ce ne sono già 28.** Il selettore in Impostazioni si costruisce da `STILI`: non serve altro codice.

### Aggiungere una vista (nuova rotta)
1. Nuovo file in `src/views/` (`let { id } = $props()` se ha un id).
2. In `App.svelte`: import, ramo `{:else if sezione === '…'}` (con `{#key rotta.parti[1]}` se ha id) e, se vuoi la voce in barra, una riga in `VOCI_PRINCIPALI` o `VOCI_ALTRO` (e in `attiva()` se ha sottopagine; sul desktop le voci secondarie stanno nel menu «Altro» e in `SECONDARIE_DESKTOP`, sul telefono in `SECONDARIE` dentro «Altro»).
3. Link con `href="#/nome"` o `vai('nome/' + id)` (`lib/rotta.svelte.js`).
4. Testi con `T()`/`M()` per «paziente/utente». Se serve una nuova icona: `Icona.svelte`.

### Un nuovo campo del paziente
1. **Campo dell'anagrafica**: aggiungilo a `SEZIONI` in `lib/anagrafica.js` (`[chiave, etichetta, tipo, opzioni, larga, suggerimento]`): `Ragazzo.svelte` e l'esportazione completa lo leggono da lì. Per vederlo in «In breve» deve stare nella sezione `Profilo` (`PROFILO`) e `InBreve.svelte` lo mostra.
2. **Sincronizzazione**: il paziente è già diviso in due voci; un campo nuovo finisce da solo nella **scheda** (`r:<id>`) perché non è in `CAMPI_PUBBLICI` (`lib/centro/voci.js`). Aggiungilo a `CAMPI_PUBBLICI` **solo** se tutta l'aula deve vederlo anche senza vedere la scheda (cambia chi lo riceve: valuta la privacy). Nessuna migrazione serve per un campo semplice (oggetto libero).
3. **Liste di oggetti** (come `genitori[]`, `allegati[]`): per fonderli bene fra dispositivi ogni elemento deve avere un `id` (`unisci`); senza, vince questo dispositivo.
4. **Ricerca e prompt**: la ricerca (`Cerca.svelte`) e `lib/programmi.js` leggono solo alcuni campi; verifica se il nuovo campo va aggiunto.
5. Prova: `tools/test-voci.mjs`, `tools/test-esporta.mjs`.

### Un nuovo tipo di dato (tabella)
`archivio.js` (`TABELLE` + `VERSIONE`) → `stato.svelte.js` (`dati`, `caricaBase`) → `voci.js` (`TIPO_DI`, `TABELLA_DI`, `ambitoDi`) → `custode/core.js` (`TIPI`, `SOLO_ADMIN` se i tirocinanti non devono crearlo) → `archivio-sync.svelte.js` (`TABELLE_SYNC`, usato da `cancellaDatiAula`, `creaChiave`, `raccogliTutto`) → `firestore.rules` (tipi ammessi) → `esporta-tutto.js` → test (`test-voci`, `test-custode`, `test-veloce`/`test-firebase`) → aggiornare il custode (e le regole) per l'utente.

### Un nuovo tipo di seduta
`TIPI` in `lib/sedute.svelte.js` (riesportato da `dati.svelte.js`), `ambitoDi` in `voci.js` (le sedute non di gruppo vanno in `r:<ragazzoId>`), `Crea.svelte` e `Foglio.svelte` (scelte e testi), `serie.js` se può ricorrere, `Filtri.svelte` (`tipi`). Il tipo di voce per il custode resta `seduta`: custode e regole non cambiano.

### Cambiare il custode
1. Modifica `custode/core.js` (logica) e/o `custode/Codice.gs` (servizi Google). Per una **nuova azione**: `azioni['nome.azione'] = function (u, d) {…}` con validatori, controllo del ruolo e dell'ambito; se è idempotente e va ripetibile, aggiungila a `RIPETIBILI`; per farla rilevare dall'app aggiungi un nome alla lista `funzioni` di `azioni['io']`. Nell'app, chiamala con `chiama('nome.azione', dati)` (`rete-sync.svelte.js`) dal sottomodulo appropriato di `lib/centro/` e **tollera il custode vecchio**.
2. Se cambiano i permessi (`vedeAmbito`, `SOLO_ADMIN`, chi consegna la chiave): aggiorna `firestore.rules` e rifai `npm run firebase:prova`.
3. Test: `tools/test-custode.cjs` (logica), `tools/test-appsscript.cjs` (`Codice.gs`), `tools/test-veloce.mjs` (copia degli accessi).
4. `npm test` (rigenera `custode-pronto/`).
5. **Ricordare all'utente** (a fine risposta): artifact `custode-apps-script` o `npm run custode` → incollare `custode-completo.gs` al posto di `Codice.gs` → Distribuisci › Gestisci distribuzioni › matita › Nuova versione (mai una nuova distribuzione); incollare anche `appsscript.json` se cambiano gli scope; ripubblicare le regole se cambiate. Mai tornare a un custode precedente a Firestore.

### Cambiare i ritmi della sincronizzazione
`ATTESA_MASSIMA`, `INTERVALLO_GIRO`, `INTERVALLO_VERIFICA` e `programma(ganciVeloce.attiva() ? 700 : 1000)` in `lib/centro/sync.svelte.js`; `ATTESE` in `lib/centro/rete-sync.svelte.js`; `intervalloAttesa()` in `lib/centro/chiave-sync.svelte.js`. Aggiorna i testi che li citano (`Ingresso.svelte`, `docs/messa-in-servizio.md`).

### Cambiare la corsia veloce
Logica: `lib/centro/veloce.js` (+ test in `tools/test-veloce.mjs`); aggancio e stato: `veloce.svelte.js`; ganci e orchestratore: `sync.svelte.js` (`veloceInterno`) e `archivio-sync.svelte.js` (`ganciVeloce`, `opzVoci`); applicazione live: `trasferimento-sync.svelte.js` (`applicaLive`); consegna chiave: `chiave-sync.svelte.js` (`chiaveRicevuta`); abilitazione: `accessi-sync.svelte.js` (`personaAbilitata`); progetto/chiavi: `config.js`; copia degli accessi e riallineamento: `custode/core.js` (`copiaFirestore`, `specchia`, `riallinea`); regole: `firestore.rules`. Dopo ogni cambio: `npm run firebase:prova`.

### Aggiungere una chiamata a un dominio esterno
Aggiorna `connect-src` (o la direttiva giusta) nella funzione `csp()` di `vite.config.js`: in produzione, a differenza di `npm run dev`, altrimenti fallisce in silenzio.

### Una nuova scorciatoia da tastiera
Globale: `App.svelte` (controlla il bersaglio come per `/`; **mai a lettera singola mentre si scrive**). Nell'editor: `lib/editor/tiptap.js`, poi l'elenco in `Impostazioni.svelte`.

### Una nuova etichetta predefinita, diagnosi suggerita, ruolo familiare
`etichette.js` (`PREDEFINITE`), `diagnosi.js` (`DIAGNOSI_COMUNI`), `famiglia.js` (`RUOLI`, `RAPIDI`).

### Un nuovo programma o formato di import
`lib/programmi.js` (`daTesto`/`aTesto`) e `lib/prompt-programma.js` (il prompt deve restare coerente con il parser); test `tools/test-programmi.mjs`.

### Una nuova esportazione
Diario in Word: `lib/esporta.js`. Esportazione completa: `lib/esporta-tutto.js` (`componi`) e `components/EsportaTutto.svelte`; se riguarda una nuova tabella, anche `TABELLE_SYNC` (`archivio-sync.svelte.js`) e `raccogliTutto` in `lib/centro/esporta-sync.js`; test `tools/test-esporta.mjs`.

### Una nuova variabile di build o impostazione di rete
`lib/centro/config.js` (lettura), `.env.esempio` (documentazione), `.github/workflows/pubblica.yml` (se viene da una variabile del repository), `vite.config.js` (se influisce sulla CSP).

### Una nuova parola «accordata» (paziente/utente)
`lib/parole.svelte.js` (dizionario `PAROLE`) e `T('…')`/`M('…')` nei testi.

### Icona dell'app, nome, colore del tema del browser
`public/icone/`, `public/favicon.svg`, manifest in `vite.config.js`, `index.html` (`theme-color`).

### Aggiornare la libreria Firebase
`npm i --save-exact firebase@x.y.z` (versione con almeno due settimane), `npm run firebase:prova` (la prova legge la versione da `package.json`), ripubblica; verifica che il pezzo caricato in modo pigro (`firebase-sdk.js`) resti piccolo.
