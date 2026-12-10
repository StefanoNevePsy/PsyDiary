# PsyDiary — documento di passaggio (handoff)

Stato descritto: **10 dicembre 2026**, branch `miglioramenti-interfaccia` (dopo il potenziamento del custode con Google Drive API v3, la restrizione della chiave API Firebase su Google Cloud e la **separazione completa tra Gruppi terapeutici e Classi** su navigazione, permessi a 3 livelli, condivisione e app), a partire dal ramo principale fino al commit `77a3739`.

Questo file serve a chi (persona o assistente) riprende lo sviluppo **senza aver visto le sessioni precedenti**. Deve bastare questo file più il codice. Per sapere **dove sta cosa** (ogni cartella e file, cosa esporta, chi lo usa, dove intervenire per i compiti tipici) c'è il documento gemello **`MAPPA-DEL-CODICE.md`**. Ogni nome di file, funzione, costante, chiave e comando citato qui è stato cercato nel codice; dove i documenti esistenti dicevano cose diverse dal codice ho seguito il codice e l'ho segnalato nella sezione 15.

---

## 1. Come usare questo documento + indice

**Se hai poco tempo, leggi nell'ordine:** sezione 3 (chi è l'utente e le regole), sezione 4 (architettura), sezione 10 (come si prova), sezione 14 (lista di controllo prima di consegnare). Il resto è di consultazione.

**Convenzioni.** Percorsi sempre relativi alla radice del repository (`/home/user/psydiary` nella sessione che ha scritto questo file). «Il custode» = il programma Google Apps Script che fa da portinaio al Drive. «La corsia veloce» = la strada in tempo reale su Firestore. «Voce» = l'unità cifrata che viaggia verso il custode (una per oggetto, due per il paziente). «Ambito» = chi può ricevere una voce (`aula`, `r:<id>`, `g:<id>`, `p:<id>`). «Puro» per un file JS = modulo senza DOM né stato Svelte, provabile in Node.

### Indice

1. Come usare questo documento + indice
2. Cos'è l'app, per chi, filosofia
3. Utente, regole di lavoro e di comunicazione
4. Architettura (diagramma, avvio, stato Svelte, rotte, PWA e precache)
5. Mappa dei file (rimando a `MAPPA-DEL-CODICE.md`)
6. Modello dei dati e archiviazione locale
7. Funzioni per area (agenda e sedute, note ed editor, pazienti, gruppi e classi, programmi, genogramma, cartelle, esportazioni, stili e temi, impostazioni)
8. Il centro: cifratura, chiave, ruoli, custode, sincronizzazione
9. La corsia veloce (Firestore)
10. Test e verifica
11. Pubblicazione e configurazione esterna (con lo stato attuale)
12. Storia delle decisioni e alternative valutate
13. Problemi noti, limiti, idee aperte
14. Lista di controllo prima di consegnare un lavoro
15. Incongruenze trovate tra documenti e codice

### Altri documenti nel repository (e quanto fidarsi)

| File | Contenuto | Affidabilità |
|---|---|---|
| `docs/CONTINUARE-IL-LAVORO.md` | la guida tecnica precedente, di cui questo file è la riorganizzazione aggiornata | buona, ma ferma a prima dei commit `8b9ee17`/`77a3739` in alcuni punti (sezione 15) |
| `docs/messa-in-servizio.md` | guida passo per passo (Pages, client ID, custode, variabili, primo accesso, tirocinanti, aggiornamento, esportazione completa) | **in ritardo** sui tempi di sincronizzazione e sulla consegna della chiave (sezione 15) |
| `docs/firebase.md` | guida per l'utente alla corsia veloce | buona; la sezione «API key not valid» è superata dal commit `77a3739` |
| `docs/firestore-progetto.md` | schema, regole e decisioni della corsia veloce | buona, da leggere prima di toccare regole o motore |
| `README.md` | panoramica e comandi | buona |
| `PRODUCT.md` | utenti, scopo, personalità visiva, principi di design e accessibilità | fonte per ogni scelta estetica; la parte «Users» è più stretta della realtà (sezione 15) |
| `public/privacy.html` | informativa privacy, linkata dalla pagina d'ingresso | non ho verificato il testo nel dettaglio |

---

## 2. Cos'è l'app, per chi, filosofia

**PsyDiary** è il **diario clinico** di uno psicologo: una PWA (si installa su telefono e computer, funziona anche senza rete) per tenere **pazienti/ragazzi**, **gruppi terapeutici**, **classi scolastiche**, **sedute** (di gruppo, individuali, con i genitori, colloqui di conoscenza) anche **ricorrenti**, **note**, **programmi e protocolli**, **genogrammi**, **cartelle** stile file manager, **diagnosi** multiple con codice facoltativo, esportazioni, **stili e temi**. Si può usare **da solo** (un dispositivo, o più dispositivi con un custode personale) oppure **con un «centro»**: un custode condiviso, colleghi (operatori) e tirocinanti, ognuno con i permessi giusti.

È nato **separato** dall'app di presa dati del Centro TICE (altra aula, altri accessi, altro Drive, altra chiave, altra identità visiva) ma ne riusa le fondamenta tecniche: custode su Apps Script, cifratura con chiave consegnata ai dispositivi, sincronizzazione offline con fusione, accesso Google, PWA, tema «Taccuino», corsia veloce su Firestore. Il codice è però **riscritto** (Svelte 5 + Vite). L'app gemella **Centro TICE** (`StefanoNevePsy/centro-tice`, branch `claude/quaderno-tice`, JS senza framework) **non va toccata da chi lavora su PsyDiary**.

### Filosofia (in ordine)

1. **La scrittura prima di tutto.** L'editor è il cuore: si apre subito, si scrive senza attrito, le scorciatoie funzionano come ci si aspetta. «Aprire, scrivere, ritrovare» (`PRODUCT.md`).
2. **Ritrovare in pochi secondi.** Tag, date, ricerca (Ctrl/Cmd+K o `/`), filtri e linea del tempo.
3. **Il futuro è una nota come le altre.** Pianificare una seduta e ricordarla è lo stesso gesto: un argomento libero su una data, che poi diventa il resoconto.
4. **Riservatezza silenziosa.** I dati sono clinici e cifrati end-to-end. Ogni paziente, gruppo/classe e programma nuovo è **di chi lo crea** e lo vede solo lui finché non lo condivide. La sicurezza si sente come fiducia, non come burocrazia.
5. **Carattere senza attrito.** Tipografia di pregio, carta e stampa (grana, bicromia, inchiostro) vivono nelle superfici, mai nei controlli o nel testo delle note, e non costano leggibilità né velocità.
6. **Uso offline.** Si lavora sempre sul database locale; la coda parte al ritorno della rete.
7. **Onestà sui limiti.** Mai dichiarare «fatto» ciò che non si è potuto provare.

Anti-riferimenti (da `PRODUCT.md`): il gestionale sanitario (tabelle grigie, icone da cartella clinica, colori «medicali»), l'app di produttività generica (fondo bianco, accento blu, card tutte uguali), il diario infantile (pastelli, illustrazioni carine).

---

## 3. Utente, regole di lavoro e di comunicazione

### Chi è l'utente

Uno **psicologo**, non sviluppatore. Scrive in italiano e **vuole risposte in italiano, chiare e senza gergo**, che spieghino l'effetto per chi usa l'app e non il meccanismo. Usa **telefono, tablet e computer**. Su un **vecchio MacBook** la PWA non si installa (browser Chrome): per questo l'app, all'avvio, chiede la conservazione persistente dei dati (`navigator.storage.persist()` in `src/main.js`, a ogni avvio finché non è concessa). Gli utenti dell'app sono **operatori** (ruolo `admin`: lo psicologo, una collega) e **tirocinanti**. I ragazzi non usano l'app.

### Regole di lavoro (vincolanti per chi continua)

1. **Il lavoro si orchestra.** L'agente principale delega ai sotto-agenti economici i lavori ampi e **verifica sempre** il risultato prima di dire che è fatto: lettura del diff, `npm test`, `npm run build`, prova nel browser con Playwright e custode locale (sezione 10).
2. **Commit e push dopo la verifica**, sul branch `claude/prototipo`. **Il push pubblica l'app** (GitHub Pages) solo se i test passano (`pubblica.yml`). **Mai push su altri branch**, mai push forzati. Non committare lavoro a metà di un sotto-agente.
3. **Messaggi di commit** in italiano, descrittivi (cosa cambia per chi usa l'app, come quelli già nella storia). **Nessun identificativo di modello** nel testo, salvo le righe di attribuzione finali che la sessione richiede (`Co-Authored-By` e `Claude-Session` per i commit; il testo indicato dalla sessione per le descrizioni delle PR).
4. **Mai committare** credenziali, token, chiavi, frasi di cifratura, `.env*`, `.clasp.json`, `.clasprc.json`, `.custode-distribuzione`, `.custode-locale/`, `custode-pronto/`, **dati clinici veri** o esportazioni di dati reali (quasi tutto è in `.gitignore`, ma verifica con `git status`). Nei test e nella demo solo persone, scuole ed email **inventate** (come `proprietario@esempio.it`). Gli id dei progetti Firebase/Cloud (`psydiary-510307`, `838795760240`) invece si possono citare: non sono segreti.
5. **Mai chiedere né accettare in chat chiavi, passphrase, token.** La frase dell'aula non va mai scritta in file, log, test o chat: per le prove si usa quella generata al momento.
6. **Quando cambia il custode** (`custode/core.js` o `custode/Codice.gs`) **ricordalo all'utente in modo chiaro a fine risposta**, con i passi: artifact **`custode-apps-script`** dell'ultima esecuzione di «Pubblica PsyDiary» (oppure `npm run custode` → `custode-pronto/custode-completo.gs`) → incollarlo al posto di `Codice.gs` nel progetto «PsyDiary · custode» → **Distribuisci › Gestisci distribuzioni › matita › Versione: «Nuova versione» › Distribuisci**. **Mai una «Nuova distribuzione»**: l'URL `/exec` deve restare lo stesso. Di' anche se l'app nuova funziona con il custode vecchio.
7. **Dopo il primo collegamento a Firestore non tornare a un custode vecchio.** I numeri di revisione (`rev`) che i dispositivi ricordano sono già avanti; un custode precedente al passaggio ripartirebbe da numeri più bassi e i dispositivi non riceverebbero più le novità. Il custode può essere solo aggiornato in avanti.
8. **Cambi estetici importanti: prima una proposta** (anteprime, schermate, varianti) e si aspetta il parere; i ritocchi piccoli (allineamenti, spaziature, un colore) si fanno direttamente. Non aggiungere stili nuovi (ce ne sono già 28) se l'utente non li chiede.
9. **Onestà** su ciò che non si è potuto provare (accesso Google vero, Apps Script reale, Safari/iOS, un dispositivo fisico, Firestore vero): distingui «verificato» da «presumibilmente funziona».
10. **Configurazioni di console esterne** (Google Cloud, Firebase, GitHub Settings…): l'utente le fa con **ChatGPT**. Prepara **istruzioni passo-passo da incollare a ChatGPT**, con **punti di conferma prima di ogni operazione che interrompe il servizio** (per esempio cambiare progetto Cloud, tipo di schermata di consenso, regole di Firestore, distribuzione del custode).
11. **Rispondere in italiano**, senza emoji nei documenti, spiegando l'effetto per chi usa l'app.
12. **Non rimuovere funzioni** per semplificare. **Non rinominare** chiavi `psy:*`, nomi di store IndexedDB, campi dei dati, id dei file sul Drive **senza una migrazione** (come `migraRicorrenze`): ci sono dati veri nei dispositivi e sul Drive.
13. **Privacy prima di tutto**: ogni nuova funzione che tocca dati clinici rispetta la riservatezza per ambito; niente analytics, niente servizi esterni, niente dati verso terzi.
14. **Non toccare Centro TICE.**

### Come comunicare

- Dire **che cosa cambia per chi usa l'app** («ora le modifiche degli altri arrivano in circa un secondo»), non come è fatto il codice.
- Dire sempre se serve un'azione dell'utente: aggiornare il custode, pubblicare le regole di Firestore, premere «Aggiorna» nell'app installata.
- Segnalare ciò che non si è provato.

---

## 4. Architettura

### Diagramma testuale

```
 INTERFACCIA (Svelte 5, src/App.svelte, views/, components/)
        │ legge e scrive
        ▼
 STATO   src/lib/dati.svelte.js (punto d'ingresso) ──► stato.svelte.js, stili.js, permessi.svelte.js, sedute.svelte.js, diario.svelte.js
        │  salva()/elimina()                              dati = $state({ragazzi, gruppi, sedute, note, sospesi, persone, serie, programmi})
        │       └─ ganci.alCambio ──────────────────────────────────────┐ (solo modifiche fatte qui)
        ▼                                                               ▼
 ARCHIVIO LOCALE  src/lib/archivio.js (IndexedDB «psydiary» demo / «psydiary-aula» reale)
                  src/lib/immagini.js (store «immagini»)               SYNC  src/lib/centro/sync.svelte.js (orchestratore)
                                                                        │ archivio-sync (coda) → trasferimento-sync (vociDi + cifra)
                                                                        │ → rete-sync (chiama) → trasporto.js → fetch POST
                                                                        ▼
                    ┌───────────────────────────────┬───────────────────────────┐
                    ▼                               ▼                           │
   CUSTODE (Apps Script)                 CORSIA VELOCE (facoltativa)            │
   custode/Codice.gs + core.js           veloce.svelte.js ↔ veloce.js           │
   Drive «PsyDiary · dati cifrati»       Firestore psydiary-510307 (UE)         │
   = archivio e fonte di verità          = in tempo reale, buste già cifrate    │
        │  scrive la copia degli accessi ──────────────▶ accessi/<email> (solo il custode)
        ▼                                                                       │
   risposta sync: voci nuove, cursori, impronta ──▶ ricevi() → apriVoce → unisci() → salva(..., remoto=true)
                                                  ◀── applicaLive() ◀── ascolti Firestore (modifiche/buste)
```

Flussi in parole:
- **Scrittura**: UI → `salva()` (`stato.svelte.js`, riesportata da `dati.svelte.js`) → IndexedDB → `ganci.alCambio` (agganciato da `avvia()` in `sync.svelte.js`) → coda (`psydiary-sync`, meta `coda` in `archivio-sync.svelte.js`) → dopo 1 s (0,7 s con la corsia attiva; al massimo 6 s scrivendo di continuo) `sincronizza()` → `invia()` (`trasferimento-sync.svelte.js`) cifra le voci e le manda al custode tramite `chiama()` (`rete-sync.svelte.js`, fino a 60 per volta) → il custode accetta o segnala `conflitto` → in caso di conflitto l'app fonde con `unisci()` e rimette in coda. Le voci accettate vengono pubblicate anche su Firestore (`ganciVeloce.pubblica`, solo se ≤ 40).
- **Lettura/novità**: `ricevi()` chiede al custode le voci con `rev` maggiore dei cursori, le decifra e le applica con `salva(..., true)` (`remoto = true`: non aggiorna `modificato`, non rimette in coda). Con la corsia veloce arrivano anche da `applicaLive()` (`trasferimento-sync.svelte.js`) in tempo reale.
- **Chiave**: dispositivo nuovo → registra una coppia RSA → un operatore con la chiave la cifra per quel dispositivo (`chiave-sync.svelte.js`: tasto «Consegna la chiave» o consegna automatica, oppure in tempo reale via Firestore con codice di verifica a 6 cifre).

### Avvio

1. `index.html` carica `public/tema.js` (applica `data-tema` e `data-stile` da `localStorage` **prima** del primo disegno, senza lampi; è un file a parte perché la CSP vieta gli script inline) e poi `src/main.js`.
2. `src/main.js` importa i font `@fontsource…` e i CSS **in questo ordine**: font del Taccuino, `tokens.css`, `base.css`, poi i font degli stili, poi `stili.css` (deve venire dopo `base.css` per vincere a parità di specificità). Poi `mount(App)`. In fondo chiede la persistenza dell'archivio (`persisted()` e, se non concessa, `persist()`).
3. `App.svelte` in `onMount`: `carica()` (legge le tabelle da IndexedDB; in demo e archivio vuoto crea i dati di prova con `creaDemo`; `migraRicorrenze`; legge `psy:utente` e `psy:tema`; `dati.pronto = true`) e, **se `REALE`**, poi `avvia()` (sync) e poi `avviaVeloce()` (corsia veloce).
4. Disegno: `<RiceviGenogramma />` sempre; se `REALE && dati.pronto && sync.fase !== 'pronto'` appare **`Ingresso`** (accesso, chiave, attesa), altrimenti il guscio con la vista corrente. Finché `dati.pronto` è falso c'è «apro il diario…».
5. `Aggiorna.svelte` registra il service worker (non in sviluppo): `registerType: 'prompt'`, quindi la nuova versione **non si installa da sola**; compare «C'è una nuova versione di PsyDiary → Aggiorna» (mai a metà di una nota) e si cerca un aggiornamento ogni ora (`reg.update()` ogni 60 minuti).

### Stato Svelte (`*.svelte.js`)

Nessun router e nessuno store esterno: tutto è in pochi moduli che esportano oggetti `$state` (runes di Svelte 5: `$state`, `$derived`, `$effect`, `$props`, `$bindable`).

- **`src/lib/dati.svelte.js`** (40 righe): punto d'ingresso e facciata compatibile al 100% (contiene `carica()`, `ricominciaDemo()` e riesporta tutte le 83 esportazioni dai 5 sottomoduli coesi):
  - `src/lib/stili.js` (puro): `STILI` (28 stili), lettura/scrittura stile e tema su DOM e `localStorage`.
  - `src/lib/stato.svelte.js`: `dati` (`$state`), `PERSONE_INIZIALI`, `sessione`, `centro`, `ganci.alCambio`, `cambiaUtente`, `impostaStile`, `impostaTema`, `nuovoId`, `caricaBase`, `salva(tabella, oggetto, remoto = false)`, `elimina(tabella, id, remoto = false)`. **`remoto = true` solo per ciò che arriva dal custode o da Firestore.**
  - `src/lib/permessi.svelte.js`: `io()`, `eAdmin`, `puoGestire`, `puoModificare`, `condiviso`, `accessoDi`, `accessoGruppo`, `accessoProgramma`, `nascosto`, `nascostoGruppo`, `nascostoProgramma`, `gruppiVisibili`, `programmiVisibili`, `visibileSeduta`, `visibileNota`, `creaPaziente`, `creaGruppo`, `ragazzo`, `gruppo`, `programma`, `nomeBreve`, `nomeCompleto`, `mappaNomi`, `membriAl`, `gruppiDi`, `ragazziAttivi`, `ragazziCondivisi`, `ragazziVisibili`.
  - `src/lib/sedute.svelte.js`: `TIPI`, `CATEGORIE_NOTA`, `sedutePeriodo`, `seduta`, `materializza`, `aggiornaSeduta`, `titoloSeduta`, `statoSeduta`, `inEvidenza`, `partecipantiSeduta`, `partecipante`, `presente`, `precedente`, `successiva`, `dallaVoltaScorsa`, `creaSerie`, `modificaSerieDa`, `terminaSerie`, `eliminaSerie`, `eccezioneSerie`, `togliEccezione`, `spostaSerieDa`, `spostaSeduta`, `migraRicorrenze`, `sospesiDi`, `usaSospeso`, `aggiungiVoce`.
  - `src/lib/diario.svelte.js`: `diarioRagazzo`, `storicoGruppo`, `diarioAula`, `conteggioTag`, `tuttiTag`, `filtra`.
- **`src/lib/parole.svelte.js`**: `parole`, `T('il')`, `M('tanti')`: «paziente/utente» accordati (`psy:parole`). **Nei testi dell'interfaccia non scrivere «paziente» a mano: usa `T(...)`/`M(...)`.**
- **`src/lib/rotta.svelte.js`**: `rotta = $state({ parti, query })` letta da `location.hash`; `vai(percorso)`.
- **`src/lib/ui.svelte.js`**: pannelli aperti da più punti (`ui.cerca`, `ui.crea`, `ui.visore`; `apriCrea(opz)`, `chiudiCrea()`).
- **`src/lib/centro/sync.svelte.js`** (268 righe): orchestratore del ciclo di sincronizzazione (`avvia`, `prepara`, `sincronizza`, `segna`, `controllaScadenza`, `cancellaDatiAula`, `veloceInterno`, `esci`) che riesporta tutte le 37 esportazioni dei sottomoduli in `src/lib/centro/`:
  - `archivio-sync.svelte.js`: `sync` (`$state`), `ganciVeloce`, `ganciSync`, IndexedDB `psydiary-sync`, `coda`, `statoSync`, `chiave`, `opzVoci`, `scriviInLocale`.
  - `rete-sync.svelte.js`: `velocita` (`$state`), `chiama`/`chiamaUnaVolta` con reinvii `rid`, `misuraOra`, `cancellaMisure`, `Auth.usaCreaSessione`.
  - `immagini-sync.js`: `caricaImmagini`, `recuperaImmagine`, `ricordaImmagini`, `tipoDaiByte`.
  - `trasferimento-sync.svelte.js`: `invia`, `ricevi`, `applicaLive`.
  - `chiave-sync.svelte.js`: `creaChiave`, `inserisciChiave`, `consegnaChiavi`, `consegnaOra`, `controllaChiave`, `elencoDispositivi`, `togliDispositivo`, `chiaveRicevuta`.
  - `accessi-sync.svelte.js`: `leggiAccessi`, `salvaAccessi`, `accessiNoti`, `personaAbilitata`, `condividiPaziente`, `condividiGruppo`, `condividiProgramma`.
  - `esporta-sync.js`: `puoEsportareTutto`, `leggiEsportazioni`, `fraseCanonica`, `verificaFrase`, `raccogliTutto`.
- **`src/lib/centro/veloce.svelte.js`**: stato `veloce` per l'interfaccia e aggancio del motore.
- **`src/lib/allega-geno.svelte.js`**: allegare un genogramma a un paziente o a un gruppo.

### Rotte e viste

Le rotte sono segmenti dell'hash; `App.svelte` sceglie la vista con `rotta.parti[0]`:
`calendario` (predefinita) · `seduta/<id>` · `ragazzi` · `ragazzo/<id>` · `gruppi` · `gruppo/<id>` · `classi` · `classe/<id>` · `diario` · `sospesi` · `nota/<id>` · `programmi` · `programma/<id>` · `ricorrenze` · `impostazioni`. Altro: «Pagina non trovata».

Le viste con id sono avvolte in `{#key rotta.parti[1]}` per ripartire pulite al cambio di id (e `Diario` si riavvia al cambio della query). La voce attiva della barra (`attiva(id)`) tiene accesa «Ragazzi» (da `M('tanti')`) su `ragazzo`, «Gruppi» su `gruppo`, «Classi» su `classe`, «Percorsi e materiali» (`programmi`) su `programma`, «Calendario» su `seduta` (e il menu «Altro» su `sospesi`, `programmi`, `programma`, `ricorrenze`). Il **foglio della seduta** (`Foglio.svelte`) non è una rotta: `Calendario` su schermi larghi (>= 960 px) lo apre come **cassetto laterale da destra** (`aside.cassetto`, chiudibile con `Esc` o clic sullo sfondo, lasciando il calendario sotto sempre al 100% di larghezza), mentre `SedutaPagina` lo mostra a tutta pagina; salva da sé con un ritardo di 600 ms e alla chiusura, tiene una copia locale e accoglie le modifiche arrivate da un altro dispositivo solo se non sta scrivendo. **Non rompere questo schema** (non sovrascrivere un testo mentre l'utente scrive).

Barra in alto snellita: `VOCI_PRINCIPALI` = Calendario, `M('tanti')`, Gruppi, Classi, Diario; **`VOCI_ALTRO`** (menu a tendina «Altro» con badge sul numero di promemoria attivi) = Promemoria (`sospesi`), Percorsi e materiali (`programmi`), Appuntamenti fissi (`ricorrenze`); tra le azioni in alto ci sono i due pulsanti diretti **`Nota veloce`** (`apriCrea({ tipo: 'nota' })`) e **`Nuova seduta`** (`apriCrea()`). Sotto `1240 px` si compattano ricerca ed etichetta «Nota veloce»; sul telefono (<= 720 px) la barra in basso mostra le 5 voci principali e «Altro» (`SECONDARIE` = sospesi, programmi, programma, ricorrenze, impostazioni), più il pulsante flottante «Nuova».

### Build, PWA, sicurezza della pagina

- `vite.config.js`: plugin `svelte()`, un plugin `psydiary-csp` che in **build** inserisce un `<meta http-equiv="Content-Security-Policy">` (GitHub Pages non permette intestazioni HTTP) e `VitePWA` (manifest «PsyDiary», `lang: it`, `display: standalone`, `start_url` e `scope` `./`, icone in `public/icone/`, precache di `js,css,html,svg,png,woff,woff2` fino a 4 MB per file, `navigateFallback: 'index.html'`, `cleanupOutdatedCaches`). Base relativa (`base: './'`) perché il sito sta in una sottocartella di GitHub Pages; `build.target: 'es2022'`.
- **La CSP** ammette solo script propri e `https://accounts.google.com/gsi/client`, e `connect-src` solo verso sé stessa, `accounts.google.com`, `oauth2.googleapis.com`, Firebase (`firestore.googleapis.com`, `identitytoolkit.googleapis.com`, `securetoken.googleapis.com`) e l'origine del custode configurato (se è `script.google.com`, anche `script.googleusercontent.com`). **Se aggiungi una chiamata a un nuovo dominio devi aggiornare la CSP in `vite.config.js`**, altrimenti in produzione (ma non in `npm run dev`!) fallisce in silenzio.
- Variabili di build (tutte pubbliche, non segrete): `VITE_CUSTODE_URL`, `VITE_GOOGLE_CLIENT_ID`, `VITE_ACCESSO_DEV` (solo `1` in locale), `VITE_GENOGRAM_URL` (facoltativa), `VITE_FIREBASE=off` (spegne la corsia veloce) e `VITE_FIREBASE_*` (cambiano un campo; di ripiego c'è il progetto di PsyDiary in `config.js`), `VITE_FIREBASE_EMULATORE` (solo con `VITE_ACCESSO_DEV=1`). Modello in `.env.esempio` (copia in `.env.local`, ignorato da git).
- `npm run build` → `dist/` (ignorata da git); `npm run preview` per provarla.

---

## 5. Mappa dei file

Vedi **`MAPPA-DEL-CODICE.md`**: per ogni cartella e file sorgente responsabilità, esportazioni principali, dipendenze, e ricette per i compiti tipici (aggiungere uno stile, una vista, un campo del paziente, una tabella, cambiare il custode…), più lo schema delle dipendenze tra moduli.

Mappa rapidissima: `src/` app Svelte (`App.svelte`, `main.js`, `views/`, `components/`, `components/centro/`, `components/geno/`, `lib/`, `lib/centro/`, `lib/editor/`, `styles/`) · `custode/` (`core.js` logica, `Codice.gs` collegamento a Google, `appsscript.json`) · `tools/` (composizione e installazione del custode, custode locale, test) · `public/` · `firestore.rules`, `firebase.json` · `.github/workflows/pubblica.yml` · `docs/`.

---

## 6. Modello dei dati e archiviazione locale

### Dove stanno i dati nel dispositivo

- **IndexedDB `psydiary`** (demo) oppure **`psydiary-aula`** (versione collegata): archivi **separati**, i dati di prova non si mescolano mai con quelli veri (`src/lib/archivio.js`, `VERSIONE = 4`). Object store (tutti con `keyPath: 'id'`): `ragazzi`, `gruppi`, `sedute`, `note`, `sospesi`, `persone`, `serie`, `programmi` (`TABELLE`) e `immagini` (`ALTRE`: blob di immagini e allegati, **non** in `dati`; si leggono quando servono con `fileImmagine`/`urlImmagine`). `persone` serve solo alla demo; col custode `dati.persone` è vuoto. `mettiTutto` scrive più tabelle in una transazione.
- **IndexedDB `psydiary-sync`** (v1, `archivio-sync.svelte.js` tramite `sync.svelte.js`): store `voci` (id → `{ id, tipo, ambito, version, base, creatoDa… }`; `base` è l'ultima copia comune con il custode, serve alla fusione) e `meta` (chiavi: `coda`, `cursori`, `io`, `cfg`, `pazienti`, `gruppi`, `programmi`, `accessi`, `impronta`, `caricate`, `ambitiImmagini`).
- **IndexedDB `psydiary-chiavi`** (v1, solo `cifra.js`): `portachiavi` (la chiave dell'aula), `dispositivo` (coppia RSA), e sui dispositivi degli operatori `frase` (cifrata con una chiave locale non esportabile) e `locale`.
- **`localStorage`** (solo preferenze e comodità, ogni accesso in `try/catch`): `psy:tema`, `psy:stile`, `psy:parole`, `psy:ore12`, `psy:cal-forma`, `psy:gruppi-quali`, `psy:gruppi-cartella`, `psy:ragazzi-cartella`, `psy:cartelle-vuote:<tipo>`, `psy:demo`, `psy:utente` (persona della demo), `psy:account` (account Google: email e nome), `psy:sessione` (sessione lunga del custode), `psy:misure` e `psy:fasi` (tempi del custode), `psy:consegna-manuale` (l'operatore consegna la chiave solo con un tocco), `psy:veloce:*` (memoria del motore della corsia veloce), in sviluppo `psy:token:dev`. **`sessionStorage`**: `psy:token` (ID token Google in corso).
- **Persistenza**: `navigator.storage.persist()` a ogni avvio. Con il custode i dati sono comunque al sicuro sul Drive.
- **Aggiungere una tabella** (percorso completo): voce in `TABELLE` di `archivio.js` e **`VERSIONE` incrementata** (`onupgradeneeded` crea gli store che mancano) → `dati` e `caricaBase()` in `stato.svelte.js` → `voci.js` (`TIPO_DI`, `TABELLA_DI`, `ambitoDi`) → `TIPI` (ed eventualmente `SOLO_ADMIN`) in `custode/core.js` → `TABELLE_SYNC` in `archivio-sync.svelte.js` (usata da `cancellaDatiAula`, `creaChiave`, `raccogliTutto`) → `firestore.rules` (tipi ammessi) → esportazione completa (`esporta-tutto.js`) → test.

### Gli oggetti (campi principali)

Id: `nuovoId(prefisso)` = prefisso + 10 caratteri `[a-z0-9]` (`r…` paziente, `g…` gruppo, `s…` seduta, `n…` nota, `ri…` serie, `p…` programma). **Il custode accetta solo id `^[a-z0-9]{2,40}$`**: niente maiuscole, trattini, due punti.

- **Paziente** (`ragazzi`): campi «pubblici» `id, nome, cognome, nascita, scuola, classe, foto, stato ('attivo'|'concluso'), creato, modificato` più la «scheda»: tutta l'anagrafica di `anagrafica.js` (`SEZIONI`), `genitori[]` (familiari con ruolo, `famiglia.js`), `diagnosi` (riepilogo testuale) e `diagnosiElenco[{testo, codice}]`, `allegati[{id, nome, tipo…, genogramma?}]`, `etichette[]`, `cartella`, `noteStabili`, `evidenzaTolta`. Nel prototipo anche `accesso: { proprietario, condivisi, tutti }`.
- **Gruppo** (`gruppi`): `id, nome, tipo ('terapeutico'|'classe'), tema, obiettivi, membri[{ragazzoId, dal, al?}], alunni[{id, nome, sesso, nota}]` (classi, non sono pazienti), `copertina, cartella, archiviato, programmi[]` (assegnazioni; per i programmi da catalogo es. `'a3'` contengono solo metadati leggeri `catalogo: 'a3'` + eventuale `ordineUnita[]`), `allegati`, `accesso` (solo prototipo).
- **Seduta** (`sedute`): `id, tipo ('gruppo'|'individuale'|'genitori'|'conoscenza'), data 'AAAA-MM-GG', ora 'HH:MM', durata (minuti), gruppoId | ragazzoId, argomento, resoconto, prossima` (testi markdown), `partecipanti{ id → testo }`, `presenze{ id → false }` (solo le assenze), `evidenza{ ragazzoId → testo }`, `autori{ campo → nome }`, `chi, serieId, annullata, programma{ assegnazione, unita, libera?, esito?, vpx?, schede?, checklist?, noteA3? }`. Le sedute **virtuali** (`virtuale: true`, id `v:<tipo>:<soggetto>:<data>`) non sono in `dati.sedute`.
- **Serie** (`serie`): commento in testa a `serie.js` (`tipo`, `ora`, `durata`, `ripeti` settimane/mese, `dal`, `al`, `volte`, `eccezioni{ data → 'saltata'|'spostata' }`).
- **Nota** (`note`): `id, data, titolo, categoria, testo, autore, ragazzoId?, gruppoId?`; `CATEGORIE_NOTA`: nel gruppo, osservazione, scuola, famiglia, servizi, telefonata, altro.
- **Sospeso** (`sospesi`): `id, testo, gruppoId | ragazzoId, usatoIn`.
- **Programma** (`programmi`): commento in testa a `programmi.js` (moduli → unità, `libere`, `destinatari`).
- Tutti hanno `creato`/`modificato` (aggiunti da `salva`).
- **Testo**: markdown puro; `#tag` (`RE_TAG`), menzioni `@[Nome](r:<id>)` (`RE_MENZIONE`), immagini `![alt](img:<id>)` (`RE_IMMAGINE`). Le immagini si riducono e si convertono in WebP (lato lungo 1600 + miniatura) sul dispositivo (`salvaImmagine`). Gli **allegati** si conservano così come sono (`MAX_ALLEGATO` = 5 MB, perché cifrati e in base64 devono stare nel limite del custode).

### Voci e ambiti (`src/lib/centro/voci.js`)

Ogni oggetto diventa una o più **voci** cifrate (`vociDi`). L'**ambito** decide chi le riceve:
- `aula`: chiunque abbia accesso (gruppi e classi aperti, sedute di gruppo, note «nel gruppo», nome e foto dei pazienti non riservati);
- `r:<id>`: ciò che è personale di un paziente (scheda, sedute individuali/genitori/conoscenza, note personali, serie e sospesi personali): agli altri **non arriva nemmeno cifrato**;
- `g:<id>`: un gruppo o una classe **riservati** con sedute, note, serie e sospesi;
- `p:<id>`: un programma riservato.

Il **paziente è diviso in due voci**: la pubblica (id = id del paziente, solo `CAMPI_PUBBLICI`) e la **scheda** (id = `idScheda(rid)` = `rid + 'sc'`, tutto il resto) sempre in `r:<id>`. Se il paziente è riservato anche la voce pubblica sta in `r:<id>`. `applica()` ricompone l'oggetto locale; `destinazione()` dice quale oggetto aggiorna una voce.

**Fusione** (`unisci(base, mia, loro, chiLoro)`): è nell'app, non nel custode (che non legge i dati); a tre vie, campo per campo. Liste di oggetti con `id` per elemento (allegati): si uniscono elemento per elemento. **Una lista di oggetti senza `id` per elemento (per esempio `membri[]`, che usa `ragazzoId`) è trattata come valore unico: vince questo dispositivo**. Testi: se entrambi hanno aggiunto in fondo si tengono le due aggiunte, altrimenti si accodano con «Scritto nello stesso momento da…». Numeri, booleani, liste semplici: vince questo dispositivo. Provata in `tools/test-voci.mjs`.

### Modalità demo

`src/lib/centro/config.js`: `DEMO = !CONFIG.custodeUrl || (localStorage 'psy:demo' === '1' o URL con ?demo)`, `REALE = !!custodeUrl && !DEMO`. Senza `VITE_CUSTODE_URL` l'app è **sempre** demo. In demo: archivio `psydiary`, dati inventati da `creaDemo()` (`demo.js`), copertine disegnate sul momento (`demo-immagini.js`), persone finte (`PERSONE_INIZIALI`) per provare i ruoli, niente rete né cifratura, `StrisciaDemo` sempre visibile. «Ricomincia dai dati di prova» = `ricominciaDemo()`. Col custode la demo resta dal pulsante «Guarda la demo» o da `…/?demo` e non tocca mai i dati veri. **Tutti i nomi e i dati nel repository devono restare inventati.**

---

## 7. Funzioni per area

### Agenda e sedute (e serie «questa e le successive»)
- **Calendario** (`views/Calendario.svelte`): la settimana come **agenda** a tutta larghezza (`components/Agenda.svelte` con `lib/agenda.js`: ore in verticale, durata, sovrapposizioni affiancate con `disponi`, spazi liberi con `spazi`; toccando uno spazio vuoto si crea una seduta a quell'ora; su schermi >= 760 px con selettore «Orario / Elenco / Mese») o come **elenco**, scelta ricordata in `psy:cal-forma` (predefinita `'agenda'`). Sopra la settimana compare la **striscia rapida** (`striscia-rapida`: prossima seduta di oggi e conteggio dei resoconti da scrivere degli ultimi 14 giorni). Su schermi larghi (>= 960 px) il foglio della seduta si apre come **cassetto laterale da destra** senza comprimere la griglia. Il cerchio a matita attorno a «oggi» è `Cerchio.svelte`.
- **Seduta**: barra superiore del foglio (`barra-foglio` con stato salvataggio, frecce seduta prec/succ, «Pagina intera», menu `⋯` e pulsante di chiusura), badge di stato («Resoconto da scrivere», «Oggi»), data, ora, durata libera, **presenze a pillole** interattive (`pill-presenza` con segno presente/assente e miniatura, raccolte oltre 8 partecipanti), «Preparazione / Argomento» (anche futura), resoconto, «Appunti sui singoli partecipanti», «Fissato in cima» apribile su richiesta, «Promemoria per la prossima seduta». Con più di 4 presenti (`POCHI = 4`) le note individuali si raccolgono; azioni rare nel menu `⋯` («Sposta data o orario», «Salta (non svolta)» / «Segna come non svolta», «Gestisci appuntamento fisso…»).
- **Nuova seduta o nota** (`Crea.svelte`): punto unico da cui si comincia una seduta (gruppo, individuale, genitori, **Primo colloquio**) o una **Nota veloce**, con scorciatoia per «Resoconti da completare»; propone ora e durata dalle serie già presenti.
- **Appuntamenti fissi / serie** (`lib/serie.js`, `SerieDialogo.svelte`, `ElencoSerie.svelte`, `Ripeti.svelte`, `Ricorrenze.svelte`): ogni settimana, ogni 2–4 settimane, un giorno fisso del mese (primo martedì, ultimo venerdì…); fine: mai, una data, dopo N volte. Le sedute di una serie esistono solo sulla carta (virtuali) finché qualcuno non ci scrive (`materializza`). **Spostare una data propone «Questa e le successive»** (`spostaSerieDa`, commit `880c2ad`): la serie si chiude il giorno prima e ne riparte una dalla nuova data con lo stesso ritmo (`ripetiSpostato`); le sedute già scritte non cambiano. «Solo questa» usa `eccezioneSerie` (`'spostata'`/`'saltata'`).
- **Promemoria (ex «In sospeso»)** (`Sospesi.svelte`, `ElencoSospesi.svelte`): idee e cose da portare senza data; un tocco le aggiunge alla preparazione della seduta (`usaSospeso`).

### Note ed editor
- **Editor** (`Editor.svelte`, `lib/editor/tiptap.js`, `creaEditor`): TipTap/ProseMirror, si vede la formattazione e mai i simboli, ma il testo salvato è **markdown**. `#tag` e `@menzione` con tendina, caselle da spuntare, immagini in bicromia (si aprono a colori nel `Visore`). Lettura: `Md.svelte` + `testo.js` (`html()` passa da DOMPurify).
- **Note libere** (`views/Nota.svelte`): su un paziente, un gruppo o l'aula, con categoria. Le note «nel gruppo» su un paziente si vedono e si scrivono anche senza averlo condiviso. **Nota veloce** (`rapido.js`, `notaVeloce`, e pulsante diretto nella barra in alto): dagli elenchi e dalle pagine dritti all'editor.
- **Diario** (`views/Diario.svelte`, `DiarioElenco.svelte`, `Filtri.svelte`, `Voce.svelte`): linea del tempo filtrabile per tipo, tag combinabili, date, testo; esportazione in Word (`esporta.js`, `word`, libreria `docx` caricata al bisogno) e stampa/PDF (`stampa()` = `window.print()`).
- **Ricerca unica** (`Cerca.svelte`, Ctrl/Cmd+K o `/` fuori dai campi di testo): pazienti, gruppi, tag, testo, date a mano (`leggiData`: «12 marzo», «ieri»).

### Pazienti, anagrafica, diagnosi
- **Elenco** (`views/Ragazzi.svelte`): filtri per etichette e cartelle; creazione con `creaPaziente`.
- **Pagina del paziente** (`views/Ragazzo.svelte`): schede **Diario / Anagrafica / Primi colloqui**, foto in bicromia, «In breve» (`InBreve.svelte`: diagnosi, familiari, genogramma, profilo), «Fissato in cima», «Appuntamenti fissi», «Note importanti (sempre visibili)», etichette (`Etichette.svelte`, `etichette.js`), appuntamenti, gruppi di appartenenza, promemoria, allegati, condivisione, programmi assegnati.
- **Anagrafica a sezioni** (`anagrafica.js`, `SEZIONI`): Dati personali, Scuola, Profilo, Invio e servizi, Consensi. **Diagnosi o ipotesi multiple** (`diagnosi.js`, `DiagnosiElenco.svelte`): ognuna con codice facoltativo e suggerimenti ICD-10 (`DIAGNOSI_COMUNI`); `diagnosi` resta come riepilogo (`riepilogoDiagnosi`), così ricerca, esportazioni e prompt continuano a leggerlo; le diagnosi scritte prima nel campo unico diventano la prima voce (`diagnosiDi`). Familiari con ruoli predefiniti (`famiglia.js`).
- **Etichette**: `PREDEFINITE`, al massimo `MAX = 8`, tinta dal testo (`tinta`).
- **Tirocinanti**: vedono per intero solo i pazienti assegnati o condivisi.

### Gruppi e classi
`views/Gruppi.svelte` (con `modo="terapeutico"` su `#/gruppi` e `modo="classe"` su `#/classi`), `views/Gruppo.svelte` (su `#/gruppo/<id>` e `#/classe/<id>`), `classe.js`, `Alunni.svelte`. I dati restano nella tabella `gruppi` (distinti da `tipo === 'classe'`), ma navigazione, cartelle (`psy:gruppi-cartella` / `psy:classi-cartella`), filtri del diario (`tipi` distingue `gruppo` e `classe`), creazione (`Crea.svelte`: «Seduta di gruppo» vs «Incontro di classe»), ricerca (`Cerca.svelte`), promemoria (`Sospesi.svelte`), esportazione (`gruppi/<nome>/` vs `classi/<nome>/`), condivisione e assegnazione ai tirocinanti (`AccessiCentro.svelte` e `Accessi.svelte`: tre sezioni separate **Pazienti**, **Gruppi terapeutici**, **Classi**) sono completamente separati. Le classi hanno **alunni** scritti nella classe (non pazienti), membri seguiti con data di ingresso e uscita, storico, copertina in bicromia, archiviazione, anno scolastico (`annoScolastico`), genogramma di partenza «Relazioni» (`genogrammaDiClasse`), allegati e programmi assegnati.

### Percorsi e materiali (programmi, protocolli e Taccuino A3)
`views/Programmi.svelte` («Percorsi e materiali»), `views/Programma.svelte`, `programmi.js`, `Assegnazioni.svelte`, `DalProgramma.svelte`, `prompt-programma.js`, più i moduli A3 `src/lib/a3/` e `src/components/a3/`.
- **Programmi personalizzati e da documento**: biblioteca di programmi con moduli (con immagine), unità in ordine e attività libere; si crea a mano o da un documento (`daTesto`/`aTesto`) preparato da un'IA con «Copia il prompt per l'IA» (`copiaPrompt`).
- **Catalogo standard «Protocollo A3» (`ID_A3 = 'pa3tice01'`, `catalogo: 'a3'`)**: 8 moduli, 17 unità operative neurodiversity-affirming, lavagne SST, copioni A/B, teoria estesa, 38 proposte di laboratorio, catalogo pause sensoriali/TIPP/mindfulness, schede A4 con supporti visivi, laboratori interattivi M1–M8 (7 tipi di attività) e 6 widget tattili. I metadati leggeri (`src/lib/a3/meta.js`) sono sempre disponibili; i ~600 KB di contenuti statici (`src/lib/a3/`) e i componenti (`src/components/a3/`) vengono caricati **pigramente con `import()`** e **non entrano mai** nelle voci cifrate né in IndexedDB.
- **Assegnazioni come copia, modelli per fascia e sequenza libera**: si **assegnano** a un gruppo reale (`dati.gruppi`), a una classe o a un paziente come **copia** (`assegna`), opzionalmente copiando l'ordine da un altro gruppo esistente (`copiaOrdineDa`, senza ereditare stati o risposte). Oltre al dettaglio compatto in linea, **«Organizza a tutto schermo»** (`OrganizzaPercorsoDialog.svelte`) offre una vista ampia a schede colorate e miniature (`MiniaturaModuloA3.svelte`) con riordino Drag & Drop (e frecce) sia **Per moduli** (`spostaModuloAllaPosizione`, `spostaUnitaNelModulo`, `anticipa`) sia in **Sequenza libera unità** (`ordineUnita[]`: `inizializzaOrdineUnita`, `spostaUnitaLibera`, `spostaUnitaAllaPosizione`, `ripristinaOrdineModuli`) per spostare singole unità anche spezzando i moduli, più `alternaGiaFatta` (`giaFatte[]`) per segnare le tappe già svolte prima dell'adozione di PsyDiary. «C'è una versione nuova → Aggiorna» (`aggiornaDa`, `daAggiornare`) conserva `ordineUnita` e `catalogo`.
- **Importazione locale da `Archivio_Protocollo_A3.json`** (`src/lib/a3/importa.js`, `ImportaArchivioA3Dialog.svelte`): legge nel browser il JSON di Taccuino A3 (zero rete, ignorando eventuali partecipanti fittizi) per salvare modelli standard per fascia d'età (`fasciaEta`: `'11-13'` / `'14-16'`) in «Percorsi e materiali» e allineare ordine, sequenza libera, `giaFatte` e `saltate` sui gruppi reali di PsyDiary.
- **In seduta e strumenti d'aula A3**: il ritmo è per sedute (`prossima`, `Usa` / `Un'altra…` / `Salta`; una seduta annullata non consuma niente). Per sedute legate a un'unità A3, `DalProgramma.svelte` mostra **«Apri in aula / Materiali A3»** verso la vista operativa a 4 fasi (`1 · Prepara`, `2 · In aula` con timer 120 min sui 5 blocchi, `3 · Materiali` con laboratori M1–M8 e schede A4 legate ai membri reali del gruppo + `@gruppo` stampabili via iframe `srcdoc` escapato, `4 · Chiudi` con tasti V/P/X `>= 74 px`) più modalità **Proiettore** `<dialog>` full-viewport. Tutte le osservazioni V/P/X, la checklist, le note A3 e le risposte alle schede vivono dentro `seduta.programma`, ereditando ambito cifrato (`aula`, `g:<id>`, `r:<id>`), permessi e fusione a tre vie.

### Genogramma
I file di **GenoGram Creator** (altra app dello stesso utente, `https://stefanonevepsy.github.io/GenoGram-Creator/`, override `VITE_GENOGRAM_URL`) si allegano all'anagrafica e si ridisegnano nel tema di PsyDiary (`genogramma.js`: `leggiGenogrammi`, `disegna`, `scheda`; `components/geno/Genogramma.svelte` e `Primitiva.svelte`). Il «ponte» (`ponte-geno.js`) usa `postMessage` con origine esatta, finestra attesa e codice monouso (`messaggioValido`); riceve `RiceviGenogramma.svelte`. Un genogramma già allegato con lo stesso id GenoGram si aggiorna al posto suo (`allega-geno.svelte.js`). **Non passa mai da un server.**

### Cartelle stile file manager
`FiltroCartelle.svelte`, `Cartella.svelte`, `rapido.js` (`cartelleDi`, `spostaInCartella`, `rinominaCartella`). Per pazienti e gruppi: si creano dagli elenchi, ci si trascinano dentro pazienti o gruppi (dataTransfer `application/x-psy`), si rinominano, si archivia in blocco il contenuto di una cartella (gruppi). Il campo è `cartella` sul paziente o gruppo; le cartelle vuote appena create vivono solo sul dispositivo (`psy:cartelle-vuote:<tipo>`) e spariscono da sole quando qualcuno ci entra.

### Esportazioni
- **Diario** in Word e PDF (`esporta.js`).
- **Esportazione completa cifrata** (`EsportaTutto.svelte`, `esporta-tutto.js`, `zip-esporta.js`, `esporta-sync.js`): solo operatori, la fa solo il **proprietario** del custode; serve la frase dell'aula (`verificaFrase`). Il custode manda le buste così come sono (`esporta.inizia`, `esporta.ambiti` a gruppi da 25, `esporta.immagine`); **l'app le apre sul dispositivo** (`raccogliTutto`) e compone lo zip con password AES-256 (zip.js, niente worker per via della CSP): `indice.html`, `psydiary.json`, `tabelle/*.csv` (separatore `;`, BOM), per ogni paziente/gruppo scheda e diario in HTML e Markdown con allegati, `LEGGIMI.txt`. Ogni esportazione resta nel registro (`esportazioni.leggi`, ultime 50).

### Stili e temi
Direzione «Taccuino» (`PRODUCT.md`): carta calda, inchiostro blu-nero, **un solo inchiostro spot** (vermiglio da matita rossa), serif ad alto contrasto con segni a mano, texture (grana, retino, bicromia). Tema **carta** (chiaro) e **inchiostro** (scuro): `data-tema="chiaro|scuro"` su `<html>`, assente = automatico (`prefers-color-scheme`). **28 stili** (`STILI` in `lib/stili.js`, riesportata da `dati.svelte.js`: Taccuino + 27, blocchi `:root[data-stile='<id>']` in `stili.css`), scelti in Impostazioni › Stile, ricordati in `psy:stile`. Vedi «Stile UI, accessibilità, tastiera» qui sotto e la ricetta in `MAPPA-DEL-CODICE.md`.

### Impostazioni (`views/Impostazioni.svelte`)
Sezioni: Aspetto (tema), Stile (28 campioni), Orari (12/24 ore, `orario.js`; le date sono sempre gg/mm/aaaa), Le persone seguite (pazienti o utenti), Il tuo accesso, Chiave dell'aula (solo operatori), Persone e accessi (`AccessiCentro.svelte`), Corsia veloce (`CorsiaVeloce.svelte`), Velocità del custode (`VelocitaCustode.svelte`), Dati (`EsportaTutto`), Scorciatoie dell'editor; in demo «Chi sta scrivendo» e `Accessi.svelte`.

### Stile UI, accessibilità, tastiera (promemoria)
- **CSS**: `tokens.css` (variabili OKLCH, tema chiaro e scuro: **il blocco scuro è scritto due volte**, sotto `:root[data-tema='scuro']` e dentro `@media (prefers-color-scheme: dark)` con `:root:not([data-tema='chiaro'])`; se cambi un valore scuro, cambialo in entrambi), `base.css` (reset, `.btn`, `.input`, `.tag`, `.md`, stampa, bicromia), `stili.css`. Ogni `.svelte` ha il suo `<style>` locale. Le regole degli stili agiscono su classi globali (`.barra`, `.retino`, `.margine`, `.btn`…): **non riutilizzare quei nomi per cose diverse** (nel commit `8a99f75` si è dovuta rinominare la classe del campione degli stili). Prima di toccare una spaziatura controlla **tutti gli stili con riquadro** (`brutale`, `pop`, `fumetto`, `archivio`, `tipografia`, `deco`, `riso`) e il telefono.
- **Responsività**: soglie **1240 px** (barra compatta: ricerca solo icona e niente testo su «Nota veloce»), **960 px** (cassetto laterale in Calendario), **760 px** (selettore agenda Orario/Elenco/Mese) e **720 px** (telefono: barra in basso, foglio «Altro», «Nuova» flottante che si rimpicciolisce scorrendo).
- **Accessibilità** (WCAG 2.2 AA): contrasti in chiaro e scuro anche su grana e bicromia; `--inchiostro-2` è il testo secondario AA, per testo piccolo colorato `--spot-testo`; tutto da tastiera, focus visibile, link «Vai al contenuto»; `prefers-reduced-motion` rispettato; tasti con sola icona con `aria-label`; `Scelta.svelte` gestisce frecce, Home/End, Invio/Spazio, Esc e lettere; finestre con `<dialog>`.
- **Tastiera**: Ctrl/Cmd+K apre la ricerca ovunque; `/` solo fuori da campi e da elementi modificabili. **Regola d'oro: mai una scorciatoia a lettera singola mentre si scrive** (nell'app TICE sparivano lettere dalle note). Editor: Ctrl+B/I, Ctrl+Maiusc+8/7/9, Ctrl+Invio, Ctrl+Alt+1–3, Ctrl+Maiusc+S, `#`, `@`, Tab.

---

## 8. Il centro: cifratura, chiave, ruoli, custode, sincronizzazione

### Idea
L'app lavora sempre sul database locale. `sync.svelte.js` cifra ogni voce e la manda al **custode**: uno script Google Apps Script che gira con l'account del proprietario e scrive su un Drive (cartella «PsyDiary · dati cifrati»). Il custode **non vede i dati**: riceve «buste» cifrate (gzip se serve + AES-256-GCM con la chiave dell'aula; `aad` = `psy:<ambito>:<id>`) con pochi metadati in chiaro (id, tipo, ambito, versione, chi e quando; nel registro `_config/pazienti.json` chi ha creato e con chi è condiviso ogni paziente/gruppo/programma). Gli utenti non accedono al Drive: entrano con Google e il custode controlla ruolo e permessi **a ogni richiesta**.

### Chiave dell'aula e consegna ai dispositivi (`cifra.js`, `sync.svelte.js`)
- La **chiave dell'aula** è una frase di 25 caratteri (alfabeto Crockford, 5 gruppi da 5) generata dall'app (`generaFrase`); PBKDF2-SHA256 (600.000 iterazioni, sale in `_config/cifratura.json`) → AES-256. La conoscono solo gli operatori. `normalizzaFrase` perdona O/0, I/L/1, U/V, maiuscole e trattini.
- **Fasi** (`sync.fase`): `spento` (nessun custode: demo) · `fuori` (non entrato) · `chiave` (operatore: se `sync.cfg` non c'è si crea la chiave e si stampa; se c'è e il dispositivo è nuovo si inserisce la frase o si aspetta la consegna) · `attesa` (non-operatore che aspetta la chiave) · `pronto`. Schermate in `components/centro/Ingresso.svelte`.
- **Consegna**: un dispositivo nuovo crea una coppia RSA-OAEP 3072 bit e registra la parte pubblica (`dispositivo.registra`); un operatore con la chiave la cifra per quel dispositivo e la deposita (`consegnaChiavi` → `dispositivi.abilita`); il dispositivo la ritira (`ottieniChiave`/`controllaChiave` → `dispositivo.chiave`) come chiave **non esportabile**. **Gli operatori la ricevono esportabile** (serve per consegnarla ad altri): un operatore che ha inserito la frase o ricevuto la chiave come operatore «può consegnare»; chi la ha non esportabile no (`consegnaOra`).
- **Tasto «Consegna la chiave a chi la aspetta»** (`ConsegnaChiave.svelte`, `consegnaOra()`): in Persone e accessi e, compatto, nella barra in alto accanto al pallino **solo se c'è qualcuno in attesa** (`sync.inAttesa > 0`). Consegna subito, senza aspettare il giro.
- **Frequenza dei controlli** di chi aspetta (`intervalloAttesa`): ogni **5 secondi per i primi 3 minuti**, poi 15 secondi fino a 18 minuti, poi ogni minuto. Chi ha già la chiave non fa controlli in più: il custode dice nella risposta di `sync` quanti dispositivi aspettano (`inAttesa`) e solo allora l'operatore chiede l'elenco e consegna; con un custode vecchio che non manda `inAttesa` l'operatore controlla ogni 10 minuti.
- **Consegna della chiave via Firestore** (corsia veloce, sezione 9): in tempo reale con **codice di verifica a 6 cifre** mostrato su entrambi i dispositivi; ogni operatore può scegliere di consegnare solo al tocco (`psy:consegna-manuale`).
- **Cambio della chiave dell'aula: non implementato.** `cifratura.imposta` fallisce con `conflitto` se la chiave esiste già; `chiave-cambiata` esiste solo come difesa. Servirebbe ricifrare tutte le voci.
- **Consegna della chiave via QR**: proposta, non fatta.

### Accesso (`accesso.js`)
Solo ID token di Google (nome ed email, niente Drive o posta di chi entra), ricaricato in silenzio quando scade (un'ora). Subito dopo il primo accesso l'app chiede al custode una **sessione lunga** (`sessione.crea`; token `s1.<dati>.<firma>`, firmato con `SESSIONE_SEGRETO` che il custode si crea da solo, validità `SESSIONE_GIORNI` = 180 giorni) che si rinnova da sola usando l'app (`sessione.rinnova`, quando restano meno di 150 giorni). Se la sessione è rifiutata si ricade sul token Google. Chi è tolto o scaduto resta fuori comunque (il custode ricontrolla l'elenco accessi a ogni richiesta). In sviluppo (`VITE_ACCESSO_DEV=1`) il token è finto: `dev:<email>|<nome>`.

### Ruoli, proprietario, accessi (`custode/core.js`)
- **Ruoli**: `RUOLI = ['admin', 'tirocinante']`; nell'interfaccia `admin` si chiama **«operatore»**. **Un'aula sola** (ambito `aula`); niente aule multiple come in TICE.
- **Proprietario** (email dell'account su cui gira lo script, proprietà `PROPRIETARIO`): sempre operatore, nessuno può chiuderlo fuori. Unico che può fare l'**esportazione completa** (`esporta.*`) e vedere i pazienti «orfani» (il cui creatore non è più abilitato) per ripassarli.
- **Tirocinanti** (`SOLO_ADMIN` = `ragazzo, scheda, gruppo, serie, programma`: non li creano né gestiscono; scrivono note e sedute; modificano e cancellano **solo ciò che hanno scritto**, `creatoDa`). Vedono per intero i pazienti assegnati (`ragazzi[]`) o, con `tuttiRagazzi`, tutti quelli dell'operatore che ha dato l'accesso (`tuttiDa`); degli altri vedono solo quello che accade nei gruppi. Un accesso può avere **scadenza**: passata la data il custode revoca le chiavi dei suoi dispositivi (`revocaChiavi`, anche dal risveglio) e l'app cancella i dati dell'aula dal dispositivo (`cancellaDatiAula`, anche senza rete: `controllaScadenza` ogni minuto). Alla risposta di rifiuto (`non-autorizzato`, `disattivato`, `scaduto`) l'app **non cancella subito**: attende 2,5 s, richiede `io` e cancella solo se rifiutata di nuovo (`confermaNegato`).
- **Riservatezza**: registro `_config/pazienti.json` (`pazienti`, `gruppi`, `programmi`, ciascuno `{ proprietario, condivisi: [email], tutti, operatori?, creato, aggiornato… }`). Il primo dato di un ambito nuovo lo rende di chi lo scrive. Lo vede chi l'ha creato, chi è in `condivisi`, tutti gli operatori se `operatori` (per gruppi e classi, introdotto con `gruppi-operatori`), tutti operatori e tirocinanti se `tutti` (per gruppi e programmi; per i pazienti `tutti` apre ai soli operatori), il proprietario se orfano. Cambiano con `paziente.condivisione`, `gruppo.condivisione`, `programma.condivisione` (in `Condivisione.svelte` per gruppi e classi ci sono 3 livelli: *Solo le persone scelte* / *Tutti gli operatori* + eventuali tirocinanti scelti / *Tutta l'aula*). Dopo una condivisione l'app rimette in coda l'oggetto e tutto ciò che gli appartiene (`condividiPaziente`, `condividiGruppo`, `condividiProgramma`). I dati «di prima» (senza riga nel registro) restano di tutta l'aula.
- **Accessi**: `accessi.leggi`/`accessi.salva` (solo operatori; `versioneBase` per i conflitti; non ci si può togliere da soli il ruolo di operatore; chi esce dall'elenco perde i suoi dispositivi). UI: `components/centro/AccessiCentro.svelte` (nel prototipo `Accessi.svelte`), che per ogni tirocinante separa in tre blocchi distinti **Pazienti** (con scorciatoia *Interi gruppi* sui soli gruppi terapeutici), **Gruppi terapeutici** e **Classi** (applicando in un solo salvataggio sia gli accessi ai pazienti sia le condivisioni di gruppi/classi tramite `condividiGruppo`).
- **Limiti del controllo dei permessi**: `puoModificare(autore, testo)` nell'app confronta il **nome**; il custode controlla `creatoDa` (email) su note ed eliminazioni. I permessi **dentro** una voce non sono verificabili dal custode (cieco).

### Chiamate (`azioni[...]` in `custode/core.js`)
`io`, `cifratura.leggi`, `cifratura.imposta`, `dispositivo.registra`, `dispositivo.chiave`, `dispositivi.elenco`, `dispositivi.abilita`, `dispositivo.togli`, `accessi.leggi`, `accessi.salva`, **`sync`**, `paziente.condivisione`, `gruppo.condivisione`, `programma.condivisione`, `voce.storia`, `esporta.inizia`, `esporta.ambiti`, `esporta.immagine`, `esportazioni.leggi`, `immagine.carica`, `immagine.leggi`; più `sessione.crea`/`sessione.rinnova` (gestite in `gestisciInterno` quando l'ambiente fornisce `creaSessione`). Le richieste portano `{ v: 1, token, azione, rid, dati }`; risposte `{ ok: true, dati, ms, fasi }` oppure `{ ok: false, errore, messaggio, extra }`. Codici d'errore: `non-autenticato`, `non-autorizzato`, `disattivato`, `scaduto`, `vietato`, `conflitto`, `chiave-cambiata`, `non-trovato`, `richiesta-non-valida`, `occupato`, `interno`, `senza-chiave`. L'endpoint è pubblico: tutto ciò che entra passa da validatori (`testoV`, `bustaV`, `listaV`, …). Limiti: `MAX_VOCE` 2 MB, `MAX_IMMAGINE` 8 milioni di caratteri base64, al massimo 200 voci per richiesta (l'app ne manda 60).

- **`io`** restituisce il profilo (`email`, `nome`, `ruolo`, `ragazzi`, `tuttiRagazzi`, `scadenza`, `proprietario`, `cifratura`, `kid`, `cfg`) e **`funzioni`**: `['riservati', 'gruppi-riservati', 'gruppi-operatori', 'esportazione', 'programmi', 'io-cfg', 'in-attesa', 'sync-rapido']` più `'veloce'` e `veloce: { progetto }` solo se il custode è collegato a Firestore. **Se aggiungi una funzione che l'app deve poter rilevare, aggiungila a questa lista.**
- **`sync`**: applica gli invii (con controllo di versione) e restituisce le novità. `dati = { cursori: { ambito: rev }, impronta?, io?, invii: [{ id, tipo, ambito, versioneBase, busta | eliminato }] }`. Risposta: `{ esiti, voci, rev, kid, inAttesa, impronta, ambiti?, cursori?, pazienti?, gruppi?, programmi?, accesso?, uguale?, io? }`.
  - **Impronta** (`improntaDi`, hash cyrb53 + lunghezza): riassume tutto ciò che non sono le voci (ambiti visibili, chi vede cosa, accesso, chiave). Se quella mandata è uguale, il custode risponde `uguale: true` senza elenchi: un giro «niente di nuovo» è una risposta di poche righe. L'app la manda solo se ha gli elenchi completi (`elenchiCompleti()`) e la **riscrive per ultima**.
  - **Avvio in una richiesta**: con `io: true` la risposta contiene anche il profilo con la configurazione della chiave.
  - **Cursori** (`rev` per ambito): il dispositivo riceve solo voci con `rev` maggiore. Le eliminate restano come lapidi; se una voce cambia ambito nel vecchio resta una lapide con `spostato`.
  - **Conflitti**: ogni voce porta `versioneBase`; se la versione sul custode è diversa risponde `conflitto` con `extra.attuale`; l'app unisce, aggiorna la copia locale e rimette in coda. Un **reinvio** di una voce già accettata risponde ok senza rifare niente.
  - **Reinvii sicuri** (`RIPETIBILI` + `rid`): `cifratura.imposta`, `dispositivo.registra`, `dispositivi.abilita`, `dispositivo.togli`, `accessi.salva` ricordano per 10 minuti la risposta (cache dello script). `chiama()` ripete fino a 4 volte (attese 1,5 / 4 / 9 / 15 s) per errori di rete, `occupato`, `interno`; `trasporto.js` (`inviaAlCustode`) gestisce Apps Script: reindirizzamento verso `script.googleusercontent.com`, 404/5xx di consegna (si **rilegge** il risultato con GET senza rifare il POST), reindirizzamento a un altro `/exec` con più account Google nel browser (si rifà il POST che non era stato eseguito). Timeout di una chiamata 330 s.
- **Coda e ritmi (app)**: ogni salvataggio mette `tabella|id` in `coda` e programma una sincronizzazione dopo **1 s** (0,7 s con la corsia attiva), al massimo **6 s** scrivendo di continuo (`ATTESA_MASSIMA`). Un solo battito ogni 5 secondi decide cosa fare: giro di sincronizzazione ogni **30 s** (`INTERVALLO_GIRO`; **5 minuti**, `INTERVALLO_VERIFICA`, con la corsia veloce attiva) con l'app visibile; controllo chiave per chi aspetta; scadenza ogni minuto. Inoltre sincronizza all'evento `online` e quando la pagina torna visibile.
- **Storia e raffica**: per ogni voce il custode tiene le ultime 15 versioni (`STORIA_PER_VOCE`). Salvataggi della **stessa persona** entro 30 minuti (`BOZZE_MS`) sostituiscono la versione precedente; entro 3 minuti (`RAFFICA_MS`) dall'ultima archiviata **non si riscrive nemmeno il file della storia**. **Non esiste una schermata dell'app per recuperare le versioni**: `voce.storia` c'è nel custode ma nessun codice dell'app la chiama.

### Cache, revisioni, fasi (custode)
- **Google Drive API v3 con fallback automatico** (`Codice.gs` + `core.js`, dalla versione `'1.2.0'`): `archivioDrive_()` usa Drive API v3 (`https://www.googleapis.com/drive/v3` e `https://www.googleapis.com/upload/drive/v3`, con `ScriptApp.getOAuthToken()`, `supportsAllDrives=true&includeItemsFromAllDrives=true`) per letture singole (`?alt=media`), scritture (`PATCH uploadType=media` / `POST uploadType=multipart`), cestinamento (`PATCH { trashed: true }`), elenchi paginati (`nomiEIdFile`, `nomiFile`) e **letture batch parallele** (`leggiMoltiJSON`: 1 listing REST per cartella + `UrlFetchApp.fetchAll` a blocchi da 15, rispettando il lock prima di aggiornare la cache). Se Drive API risponde 403/404 per API disabilitata (`apiFallita = true`), ripiega automaticamente su `DriveApp`. In `core.js`, `A.leggiMoltiJSON` precarica gli ambiti quando `sync`, `esporta.ambiti`, `recupera` o `scriviStatoCache` devono leggere 2 o più file. PsyDiary non ha allegati binari in chiaro condivisi (anche le immagini sono buste JSON cifrate).
- **Cache dei file** (`Codice.gs`): `CacheService` per i file letti spesso (pezzi da 90 KB, file fino a ~2,7 MB; le immagini mai), con una «generazione» che cambia con `svuotaCache()` (usata sia per i contenuti `c<gen>:...` che per gli ID file `f<gen>:...`). Si riempie solo sotto il lucchetto delle scritture (`conLock`, `LockService`, attesa fino a 25 s poi `occupato`). Dopo modifiche **a mano** ai file su Drive (da evitare) eseguire `svuotaCache`.
- **Corsia rapida (stato in cache)**: i cinque file di configurazione (`accessi`, `cifratura`, `dispositivi`, `pazienti`, `stato` ridotto a `rev` + `ambiti`) stanno anche in **una voce di cache** (`stato1`, scadenza ≤ 6 ore). Fuori dal lucchetto si legge da lì: una `sync` a riposo, `io` e `dispositivo.chiave` **non leggono nessun file**. Regole: chi scrive uno di quei file **toglie la voce prima di scrivere** e a fine lucchetto, solo se è andato tutto bene, la rifà senza rileggere; se manca si legge dai file. Se la voce supera ~900 KB non entra in cache.
- **Salvataggio leggero**: un salvataggio normale di una voce esistente, in raffica, fa **2 operazioni Drive** (`getFileById` + `setContent` del file dell'ambito; prima 6). `isTrashed` non si controlla quando l'id viene dalla cache; le ricerche per nome solo la prima volta. **`stato.json` si riscrive solo quando serve**: ogni file di ambito porta il proprio `rev`; `stato.json` ha `sporco` (al massimo `MAX_SPORCHI` = 8 ambiti) = ambiti che possono essere più avanti di lui. **Regola da non rompere**: un ambito non in `sporco` ha in `stato.json` valori esatti; `stato.json` si scrive PRIMA dei file dei dati; prima di scrivere si toglie la voce di cache (`statoMutato`). Senza cache non si usa la scrittura leggera. Ogni voce porta un promemoria interno `arch` = { al, da } per riconoscere la raffica senza leggere la storia (non esce mai verso l'app: `pubblica()`).
- **Misure per fasi**: ogni risposta porta `ms` (tempo interno) e `fasi` (`attesaLock`, `tenutoLock`, `letture`, `scritture`, `cache`, `altro`, `file`, e su Apps Script `ops`). L'app tiene le ultime 5 dei salvataggi (`psy:fasi`) e le mostra in Impostazioni › Velocità del custode › «Dettagli». Il riquadro (`VelocitaCustode.svelte`, `misure.js`) classifica le risposte in `controllo`, `salvataggio`, `altro`, tiene le ultime 50 per tipo (`psy:misure`) e «Misura ora» (`misuraOra`) fa 3 controlli senza applicare niente.
- **Immagini**: voci a parte (`immagine.carica`/`immagine.leggi`), cifrate (`cifraByte`), caricate dal dispositivo prima della voce che le cita (`caricaImmagini`) e riscaricate al bisogno (`recuperaImmagine`). Sul Drive: `Immagini/aula/<id>.json`, `Immagini/<idPaziente>/<id>.json`, `Immagini/gruppi/<idGruppo>/<id>.json`…
- **File sul Drive** (`P` in `core.js`): `_config/{accessi,cifratura,dispositivi,stato,pazienti,esportazioni,specchio}.json`; `Dati/aula.json`, `Dati/ragazzi/<id>.json`, `Dati/gruppi/<id>.json`, `Dati/programmi/<id>.json`; gli stessi sotto `Storia/`; `Immagini/…`. Non spostarli né modificarli a mano.
- **Risveglio** (`attivaRisveglio`/`disattivaRisveglio`/`risveglio` in `Codice.gs`): attivatore ogni 10 minuti tra le 7 e le 21 (ora di Roma): rilegge i 5 file di configurazione in batch con `leggiMoltiJSON`, rifà lo stato in cache (`riscalda`), revoca le chiavi degli scaduti (`revocaScaduti`), riallinea Firestore e cancella le modifiche scadute (`riallinea(false)`).
- **Drive API v3 REST** (sostituisce il vecchio appunto su `Drive.Files.update` avanzato): usa `UrlFetchApp.fetch` / `fetchAll` direttamente con lo scope `drive` già presente in `appsscript.json`, senza bisogno di abilitare servizi avanzati nell'editor Apps Script.

### Compatibilità con un custode vecchio
L'app deve funzionare anche con un custode **precedente** (che non conosce `impronta`, `io: true`, `inAttesa`, `sync-rapido`, `veloce`): `ricevi` non trova `r.io` e chiede `io` a parte; senza `impronta` il custode rimanda gli elenchi a ogni giro; senza `inAttesa` l'operatore controlla ogni 10 minuti; senza `veloce` la corsia resta spenta («il custode va aggiornato»). **Regola**: quando aggiungi al custode un campo o un'azione, l'app deve **tollerarne l'assenza** e dire chiaramente quando una funzione richiede l'aggiornamento (come `Condivisione.svelte`). Un custode **più nuovo** dell'app non crea problemi. (Eccezione vista in regola di lavoro 7: dopo il collegamento a Firestore non si torna a un custode vecchio.)

### Come si aggiorna il custode
Due file sorgente: `custode/core.js` (tutta la logica, nessun servizio Google, la stessa gira in locale e nei test) e `custode/Codice.gs` (collegamento a Google: Drive API v3 + fallback DriveApp, Cache, Lock, UrlFetch, proprietà, `doGet`/`doPost`, `configura`, risveglio, `svuotaCache`, Firestore). `VERSIONE_CUSTODE` in `Codice.gs` (oggi `'1.3.0'`; `doGet` la riporta, con `configurato` e `corsiaVeloce`).

**Non esiste un `custode-completo.gs` committato.** Si genera con `npm run custode` (= `node tools/componi-custode.cjs`) nella cartella **`custode-pronto/`** (ignorata da git, la rigenera anche `test-appsscript.cjs`): `Codice.gs` (core + collegamento), `Configurazione.gs` (`CONFIGURAZIONE` con `GOOGLE_CLIENT_ID` e `PROPRIETARIO` dall'ambiente, se dati), `appsscript.json` (manifesto: app web «esegui come me», accesso «chiunque», fuso Europe/Rome, scope `datastore`, `drive`, `script.external_request`, `script.scriptapp`, `userinfo.email`) e **`custode-completo.gs`** (tutto in un file, da incollare). Le proprietà dello script con lo stesso nome **hanno la precedenza** su `CONFIGURAZIONE` (`impostazione_`).

Due strade:
1. **Automatica con `clasp`**: il job `custode` di `pubblica.yml` parte sul branch principale se la variabile `SCRIPT_ID` è impostata; con il segreto `CLASPRC_JSON` fa `clasp push --force` e, con `CUSTODE_DEPLOYMENT_ID`, `clasp deploy` sulla stessa distribuzione. Le tre cose le imposta `npm run custode:installa`. **Oggi questa strada non risulta configurata** (l'utente aggiorna a mano; vedi sezione 11).
2. **A mano** (quella usata): GitHub › Actions › ultima esecuzione di «Pubblica PsyDiary» del branch giusto › *Artifacts* › **`custode-apps-script`** → progetto «PsyDiary · custode» su script.google.com → in `Codice.gs` cancellare tutto e incollare `custode-completo.gs` → salvare → **Distribuisci › Gestisci distribuzioni › matita › Nuova versione › Distribuisci**. Si verifica aprendo l'URL `/exec`: `{"ok":true,"servizio":"custode PsyDiary",…,"configurato":true}`. Se cambia `appsscript.json` (nuovi permessi) incollare anche il manifesto e riautorizzare.

Proprietà dello script (non committare i valori): `CARTELLA_RADICE` (creata da `configura`), `GOOGLE_CLIENT_ID`, `PROPRIETARIO`, `SESSIONE_SEGRETO`, `GENERAZIONE_CACHE`, `FIREBASE_PROJECT_ID`.

---

## 9. La corsia veloce (Firestore)

Una strada **in più** accanto al custode, mai al posto suo: le voci già cifrate arrivano agli altri dispositivi **in tempo reale** (circa un secondo) e la chiave dell'aula a un dispositivo nuovo **in pochi secondi**. Il custode riceve sempre tutto e resta archivio e fonte di verità; ogni errore (quota, rete, permessi, libreria) spegne la corsia e l'app torna a com'era. Guida utente: `docs/firebase.md`; schema, regole e limiti: `docs/firestore-progetto.md`.

- **Config** (`config.js`, `CONFIG.firebase`): progetto `psydiary-510307` (numero `838795760240`, regione Firestore `europe-west8`), valori di ripiego nel codice (non segreti); `VITE_FIREBASE=off` la spegne. L'`apiKey` è stata **corretta nel commit `77a3739`** (era una «l» minuscola al posto di una «I» maiuscola, trascritta da una schermata).
- **Custode** (`core.js`): `profiloDi(email)` («chi è abilitato», senza effetti collaterali; `utenteDa` la usa) e `copiaFirestore()` calcolano `accessi/<email> = { email, attivo, ruolo, proprietario, scadeIl, ambiti[] }` con `vedeAmbito()` per ogni ambito esistente. Se l'ambiente fornisce `amb.specchio` (`{ progetto, commit, interroga }`: REST di Firestore) il custode riallinea la copia (`specchia`, solo i documenti cambiati, hash in `_config/specchio.json` e in cache) **prima di rispondere** alle richieste che hanno cambiato accessi, registro o ambiti (`specchioDaFare`) e alla prima richiesta di ogni giorno (`copiaVecchia`). Se Firestore non risponde il custode funziona lo stesso e riprova dopo un minuto. `riallinea(tutto)` (risveglio e a mano) riscrive e pulisce (`pulisciFirestore`: cancella ciò che ha `scade` passata in `modifiche`, `buste`, `richieste`, `consegne`).
- **Apps Script** (`Codice.gs`): `firestore_()` (REST con `ScriptApp.getOAuthToken()`, scope `datastore`, proprietà `FIREBASE_PROJECT_ID`); funzioni da eseguire nell'editor: **`configuraFirebase`**, `impostaFirebase('id')`, `riallineaFirebase`, `disattivaFirebase`. Il progetto Apps Script deve essere collegato allo *stesso* progetto Cloud (numero `838795760240`).
- **Regole** (`firestore.rules`): decidono su `accessi/{email}` (scritto solo dal custode): chi vede un ambito (`'aula'` o `in ambiti`), chi può scrivere (stessi controlli di `sync`: ambito visibile, niente `SOLO_ADMIN` per i tirocinanti, note ed eliminazioni solo proprie via `creatoDa`, tipo immutabile), la richiesta e la consegna della chiave (consegna solo operatori, richiesta solo a proprio nome). **Se cambi i permessi del custode (`vedeAmbito`, `SOLO_ADMIN`, chi consegna la chiave…) devi cambiare anche le regole, rifare `npm run firebase:prova` e dire all'utente di ripubblicarle nella console.**
- **App**: `veloce.js` (ESM puro: `pianoAscolto` = un ascolto `ambito == 'aula'` e gruppi stabili `ambito in [≤30]`, `creaMotore`, `creaBackendFirebase`, `backendPigro`, `codiceVerifica`), `firebase-sdk.js` (la libreria, in un pezzo a parte caricato in modo pigro), `veloce.svelte.js` (stato e aggancio: `avviaVeloce`, `attivaVeloce`, `riprovaVeloce`, `consegnaVeloce`, `impostaManuale`). `sync.svelte.js` espone `ganciVeloce` (`attiva`, `manuale`, `pubblica`, `chiaveArrivata`) e `veloceInterno` (contesto, `applicaLive`, `chiaveRicevuta`, `personaAbilitata`, `riallinea`…). `invia()` pubblica le voci accettate dal custode (solo se ≤ `MAX_PUBBLICAZIONI` = 40 per volta). L'app ascolta anche la propria copia degli accessi: se cambia fa subito un giro con il custode.
- **Interfaccia**: Impostazioni › «Corsia veloce» (`CorsiaVeloce.svelte`: «attiva» / «spenta (motivo)», tasti «Attiva la corsia veloce» e «Riprova»); `ConsegnaChiave.svelte` (richieste in arrivo con codice); `Ingresso.svelte` (il codice del dispositivo nuovo).
- **A differenza di Centro TICE, PsyDiary NON ha l'attivazione silenziosa**: ogni dispositivo deve toccare **«Attiva la corsia veloce»** una volta (serve un ID token Google fresco per `signInWithCredential`); dopo, Firebase ricorda la persona.
- **Libreria**: pacchetto npm `firebase` **13.1.0** (esatta). Per aggiornarla: scegli una versione con almeno due settimane, `npm i --save-exact firebase@x.y.z`, `npm run firebase:prova`.
- **Limiti**: quota gratuita giornaliera (50.000 letture, 20.000 scritture; poi la corsia si spegne fino a mezzanotte e va tutto col custode); latenza = custode + Firestore (si pubblica dopo che il custode ha accettato); le regole non possono fermare un tirocinante malevolo sulle voci vecchie senza `creatoDa`; documenti oltre 900.000 caratteri di busta non si pubblicano; una persona con più di 12.000 ambiti non ha la corsia; le immagini non passano da Firestore; nessun App Check; le voci su Firestore durano 3 giorni (`RITENZIONE_MS`). Pulizia: il TTL di Firestore **non è configurato**; ci pensa il risveglio del custode (`pulisciFirestore`).
- **Provato solo con gli emulatori** nei test automatici; l'attivazione sul progetto vero è stata eseguita (sezione 11), ma una prova a due dispositivi reali con CSP di produzione va confermata (sezione 13).

---

## 10. Test e verifica

- **`npm test`** esegue in fila, fermandosi al primo errore: `test-custode.cjs`, `test-appsscript.cjs`, `test-voci.mjs`, `test-veloce.mjs`, `test-serie.mjs`, `test-trasporto.mjs`, `test-misure.mjs`, `test-genogramma.mjs`, `test-agenda.mjs`, `test-ponte.mjs`, `test-classe.mjs`, `test-esporta.mjs`, `test-programmi.mjs`, `test-a3.mjs`, `test-orario.mjs`. Sono gli stessi che gira la pubblicazione. Cosa copre ciascuno: `MAPPA-DEL-CODICE.md`, sezione `tools/`.
  - Stato verificato il 4 dicembre 2026 in un clone **senza `node_modules`**: tutti passano (218, 78, 35, 49, 23, 23, 9, 13, 8, 21, 35 controlli e le prove di trasporto e misure) tranne `test-esporta.mjs`, che fallisce solo perché importa `@zip.js/zip.js` (serve `npm ci`). Con `npm ci` va fatto passare per intero prima di consegnare.
- **`npm run build`** è il controllo di compilazione delle viste Svelte (e mostra gli avvisi di accessibilità). **Non c'è un linter né `svelte-check`.** In questo clone `node_modules` manca: `npm ci` prima.
- **`npm run firebase:prova`** (= `sh tools/test-firebase.sh`; **non** è in `npm test`: serve Java, `firebase-tools` e `@firebase/rules-unit-testing`, che si installano da soli in `~/.cache/psydiary-firebase`, o `FB_DIR=…`): esegue `test-veloce.mjs`, poi con gli emulatori di Firestore e Auth `test-firebase.cjs` (regole contro il custode vero: per ogni persona le voci ricevute sono quelle di `sync`; persona × ambito × tipo, 640 confronti sulle voci nuove e 72 su modifiche ed eliminazioni; copia degli accessi non scrivibile dai client; richiesta e consegna della chiave) e `test-firebase-browser.cjs` (tre browser Playwright con Vite, custode locale ed emulatori). Mai chiamate al progetto vero (progetti `demo-…`, custode locale solo su emulatori 127.0.0.1). Rifalla dopo ogni cambio a `firestore.rules`, `veloce.js`, ai ganci in `sync.svelte.js` o ai permessi del custode.
- **Custode locale**: `npm run custode:locale` (= `node tools/custode-locale.cjs 8787 .custode-locale`, dati in `.custode-locale/`, ignorata da git) usa la **stessa `core.js`** con file su disco e accesso finto; poi `npm run dev:reale` (`VITE_CUSTODE_URL=http://localhost:8787 VITE_ACCESSO_DEV=1 vite`, sintassi POSIX). Opzioni: `PROPRIETARIO=tua@email`, `GUASTI=0.3` (perde a caso il 30% delle risposte *dopo* l'azione, come il 404 di Apps Script), `CONTA=1` (stampa una riga per richiesta con `ms` e letture), `FIRESTORE=127.0.0.1:8085 PROGETTO=demo-psydiary` (copia degli accessi nell'emulatore). Il primo accesso con l'email del proprietario crea la chiave (compare la frase); poi si aggiunge una seconda email in Persone e accessi e si entra da un altro profilo del browser. **Solo email e nomi di prova.**
- **Playwright** è installato a parte (`/opt/node22/lib/node_modules`, Chromium in `/opt/pw-browsers`). Script in **CommonJS** con `NODE_PATH=/opt/node22/lib/node_modules node prova.cjs`; scrivili **fuori dal repository** e non committarli. In demo (`npm run dev` o `build` + `preview`, senza `VITE_CUSTODE_URL`) si controllano viste, temi, stili, telefono/computer (`page.setViewportSize`), errori di pagina (`page.on('pageerror')`). Per la versione collegata: custode locale + `dev:reale`.
- **Quando scrivere un test**: logica pura (`src/lib/*.js`, `centro/voci.js`, `centro/trasporto.js`) e regole del custode → test Node nuovo, **da aggiungere alla catena `npm test` in `package.json`**; formato delle voci → `test-voci.mjs`; azioni o permessi del custode → `test-custode.cjs`; `Codice.gs` → `test-appsscript.cjs`; permessi Firestore → `test-veloce.mjs` e `test-firebase.cjs`.
- Non coperto da test: la **sessione lunga** (`sessione.crea`/`rinnova`, `creaSessione_`), le schermate (solo Playwright ad hoc), la CSP di produzione contro Firebase (la prova usa Vite in sviluppo, senza CSP), Apps Script e Google reali.
- **Se non puoi eseguire il browser**, almeno `npm run build` deve passare, e dillo apertamente.

---

## 11. Pubblicazione e configurazione esterna (stato attuale)

### Pubblicazione
- Sito su **GitHub Pages**: `https://stefanonevepsy.github.io/PsyDiary/` (con le maiuscole). Repository **spostato a `StefanoNevePsy/PsyDiary`**; nel checkout `git remote -v` può ancora mostrare `…/psydiary` in minuscolo (GitHub tratta i due nomi come lo stesso repository). Sorgente di Pages: «GitHub Actions».
- Workflow **`.github/workflows/pubblica.yml`** («Pubblica PsyDiary»): a **ogni push su qualunque branch** e a mano (`workflow_dispatch`); concorrenza per ref con cancellazione di quello in corso.
  - Job `costruisci`: `npm ci` → **`npm test`** → `npm run build` (con `VITE_CUSTODE_URL` e `VITE_GOOGLE_CLIENT_ID` dalle variabili `CUSTODE_URL` e `GOOGLE_CLIENT_ID`) → `node tools/componi-custode.cjs` → artifact `custode-apps-script` → riepilogo (dice se è collegato o **demo**) → sul branch principale **o** su esecuzione manuale (`workflow_dispatch`, commit `28d49b6`) verifica Pages e carica `dist`.
  - Job `pubblica`: sul branch principale **o** su esecuzione manuale `workflow_dispatch` (consente la pubblicazione manuale su GitHub Pages anche da branch secondari), `deploy-pages`.
  - Job `custode`: solo sul branch principale e solo se `SCRIPT_ID` è impostata.
  - **Se `npm test` fallisce non si pubblica**; online resta la versione di prima.
- **Dopo un push controlla che il workflow sia verde** (`gh api repos/StefanoNevePsy/PsyDiary/actions/runs`, se `gh` è disponibile e abilitato; il porcelain `gh run` può non funzionare: usare `gh api` REST).
- L'app installata si aggiorna chiedendo conferma («Aggiorna»), non da sola.

### Stato della configurazione esterna (dicembre 2026, riferito dall'utente e dall'orchestratore, non verificabile dal codice)
- **Repository**: `StefanoNevePsy/PsyDiary` (spostato).
- **Custode Apps Script**: aggiornato, distribuzione **versione 14** (stesso URL `/exec`), collegato al progetto Cloud **`psydiary-510307`** (numero **838795760240**). Schermata di consenso OAuth **«Esterno» in produzione**; il **client OAuth di questo progetto è condiviso anche dal login di Centro TICE: non va modificato né eliminato.** **Google Drive API abilitata** nel progetto. **Risveglio attivo** (`attivaRisveglio`). **`configuraFirebase` eseguita**: corsia veloce attiva sul progetto `psydiary-510307`.
- **Firebase/Firestore**: Firestore **europe-west8** in produzione; regole di `firestore.rules` **pubblicate**; **Authentication Google attivo**; dominio `stefanonevepsy.github.io` autorizzato; **TTL Firestore non attivabile** finché il billing sul progetto `psydiary-510307` è disabilitato (`billingEnabled: false`, verificato l'8 dicembre 2026: la pulizia resta affidata a `risveglio()` → `pulisciFirestore()`); **chiave API browser Firebase** (`b1c2fcf5-9ae6-4de3-852e-4b6ca08e7aa7` su `psydiary-510307`) ristretta l'8 dicembre 2026 ai soli referrer di PsyDiary (`https://stefanonevepsy.github.io/*`, `https://psydiary-510307.firebaseapp.com/*`, `https://psydiary-510307.web.app/*`, `http://localhost:*/*`, `http://127.0.0.1:*/*`) e alle 4 API minime (`identitytoolkit.googleapis.com`, `securetoken.googleapis.com`, `firestore.googleapis.com`, `firebaseinstallations.googleapis.com`). `apiKey` corretta nel commit `77a3739`.
- **Variabili GitHub** (`CUSTODE_URL`, `GOOGLE_CLIENT_ID`): impostate (il sito è la versione collegata). `SCRIPT_ID`, `CUSTODE_DEPLOYMENT_ID`, `CLASPRC_JSON`: non risultano usati; il custode si aggiorna a mano.
- **Da fare per ogni dispositivo**: toccare una volta «Attiva la corsia veloce» in Impostazioni.

### Quando cambi qualcosa, cosa deve fare l'utente
| Cambio | Azione dell'utente |
|---|---|
| Solo app (`src/`) | niente: il push pubblica; sui dispositivi installati tocca «Aggiorna» |
| `custode/core.js` o `custode/Codice.gs` | aggiornare il custode (artifact `custode-apps-script` o `npm run custode` → incolla `custode-completo.gs` → **Nuova versione**) |
| `custode/appsscript.json` (permessi) | incollare anche il manifesto e riautorizzare |
| `firestore.rules` | incollare le regole nella console Firebase › Firestore › Regole › Pubblica |
| Nuovo dominio di rete | nessuna (la CSP è nella build), ma verificare in produzione |

---

## 12. Storia delle decisioni e alternative valutate

1. **Prototipo prima** (`c66930d`): app navigabile con dati inventati, tutto sul dispositivo; poi editor «come Word» (markdown sotto), immagini in bicromia, anagrafica completa, accessi dei tirocinanti.
2. **Messa in servizio** (`6b03bab`): custode su Apps Script, cifratura end-to-end con chiave dell'aula, accesso Google, sincronizzazione, Action. Il sito resta la **demo** finché non si configura `CUSTODE_URL`; la demo è sempre raggiungibile (`?demo`).
3. **Sedute dal calendario e appuntamenti ricorrenti** (`30135ae`): sedute virtuali dalle serie, materializzate alla prima scrittura; durata libera, agenda a ore, ingresso nei gruppi con data.
4. **Ogni dato è di chi lo crea** (pazienti, poi gruppi e classi, poi programmi): ambiti `r:`/`g:`/`p:` e registro delle condivisioni nel custode, perché PsyDiary si usa anche per pazienti esterni all'aula; i dati di prima restano di tutta l'aula.
5. **Fusione nell'app, non nel custode** (cieco): `unisci` a tre vie con la `base` per voce.
6. **Affidabilità con Apps Script**: reinvii sicuri con `rid` e cache delle risposte, recupero della risposta persa con GET, reindirizzamento con più account Google.
7. **Genogrammi** di GenoGram Creator ridisegnati nel tema, con ponte `postMessage` sicuro.
8. **Gruppi, classi con alunni, relazioni**, **programmi e protocolli** (importabili con un prompt per l'IA), **esportazione completa cifrata** per passare a un altro sistema.
9. **Content Security Policy** (`eb6c4f3`), informativa privacy, sessione lunga (sei mesi), accessi dei tirocinanti con o senza scadenza, revoca della chiave.
10. **Meno carico visivo e stili**: filtri raccolti, «Altro» sul telefono, menu «⋯», anagrafica a sezioni; poi **28 stili** con selettore a campioni, chiari e scuri.
11. **Cartelle stile file manager** (`1746d35`), nota con un clic, anno scolastico, **diagnosi multiple** (`cb59d3c`), **«Questa e le successive»** (`880c2ad`), persistenza dell'archivio (`ff41815`).
12. **Sincronizzazione più veloce** (`dc1c0c4`): impronta e risposta minima, avvio in una richiesta, `RAFFICA_MS`, connessione IndexedDB riusata, consegna della chiave con un tasto.
13. **Custode più rapido a riposo** (`66acabc`) e **salvataggi con molte meno operazioni Drive** (`98faf77`): cache di stato in `CacheService`, `stato.json` scritto solo quando serve (ambiti «sporchi», `MAX_SPORCHI` = 8), riquadro «Velocità del custode» con «Dettagli» delle fasi.
14. **Corsia veloce su Firestore** (`8b9ee17`): portata da Centro TICE e adattata ad ambiti, voci, ruoli `admin`/`tirocinante`, riservati e scadenze; regole che copiano i permessi del custode (copia degli accessi con `vedeAmbito`); libreria `firebase` da npm in un pezzo pigro; riserva automatica; consegna della chiave con codice di verifica a 6 cifre. **Differenze da TICE**: l'unità è la voce, non il bambino; la copia degli accessi contiene l'elenco calcolato degli ambiti; niente aule multiple; l'app ascolta la propria copia degli accessi come campanello; npm invece di gstatic; solo gli operatori consegnano la chiave; **niente attivazione silenziosa**. `77a3739`: correzione dell'`apiKey`.
15. **Miglioramenti interfaccia e scomposizione modulare** (`miglioramenti-interfaccia`, `2e7c6e2`, `28d49b6` e refactoring successivo): barra in alto snellita con menu «Altro» e accessi diretti «Nota veloce» / «Nuova seduta», calendario a ore a tutta larghezza con striscia rapida e foglio a cassetto da destra, presenze a pillole, etichette più chiare («Promemoria», «Percorsi e materiali», «Appuntamenti fissi», «Primi colloqui»), pubblicazione manuale su Pages consentita anche da branch secondari (`workflow_dispatch`), e scomposizione di `dati.svelte.js` e `sync.svelte.js` in sottomoduli coesi con compatibilità 100% delle esportazioni.
16. **Integrazione nativa Svelte 5 di «Taccuino A3» in Percorsi e materiali** (`miglioramenti-interfaccia`): il Protocollo A3 (8 moduli, 17 unità, teoria, copioni A/B, laboratori M1–M8, 6 widget tattili, pause sensoriali, schede A4) è stato portato nativamente in Svelte 5 usando esclusivamente i token e le classi base di PsyDiary (nessun React/Tailwind/Zustand), con contenuti statici separati in `src/lib/a3/` caricati pigramente (`import()`), sequenza libera unità (`ordineUnita`) e copia dell'ordine tra gruppi reali, e salvataggio cifrato leggero di V/P/X e schede per membro reale (`@gruppo` incluso) in `seduta.programma` senza toccare `custode/` né `firestore.rules`. Aggiornata `frame-src` in `vite.config.js` (`'self'`) per l'anteprima/stampa A4 in iframe `srcdoc`.

### Alternative valutate e non scelte (decisioni dell'utente)
- **Server proprio / VPS / mini PC**: niente fondi, connessione lenta.
- **Cloudflare Worker come custode**: valutato, non scelto.
- **Accesso diretto dei dispositivi a Drive**: i permessi sono riservati da Google (scope sensibili/ristretti), non praticabile.
- **P2P WebRTC in rete locale**: rinviato.
- **Consegna della chiave via QR**: proposta, non fatta.
- **Firestore come corsia veloce con il custode come archivio e riserva**: scelta fatta.

---

## 13. Problemi noti, limiti, idee aperte

- **File grandi sul custode**: i dati di un'aula stanno in un file grande riscritto a ogni salvataggio (`Dati/aula.json`, `Storia/aula.json`). Ridurlo richiederebbe di **dividere i dati** (per voce o per mese): è un cambio di formato, con migrazione.
- **Storia delle versioni senza interfaccia**: il custode tiene le ultime 15 versioni per voce (`voce.storia`) ma l'app non le mostra né permette di ripristinarle.
- **Nessun cambio della chiave dell'aula** nell'app; la guida dell'esportazione dice «cambia la chiave dell'aula» se la password dello zip è stata condivisa, ma la funzione non esiste (andrebbe implementata ricifrando tutte le voci e le immagini, o la frase corretta).
- **Controlli app e custode non coincidono del tutto** (`puoModificare` per nome, il custode per `creatoDa`).
- **Limite della cifratura**: chi ha accesso al dispositivo di un operatore e conoscenze tecniche potrebbe estrarre la chiave dal browser (esportabile per gli operatori). Se si perdono tutte le copie della frase e tutti i dispositivi con la chiave, i dati sul Drive non si recuperano.
- **Accesso Google vero e Apps Script non si provano in locale**; dopo un aggiornamento del custode il primo controllo reale lo fa l'utente.
- **Sessione lunga senza test automatico.** Un test sarebbe utile.
- **Nessuna prova automatica nel browser nel workflow CI**: in locale le prove Playwright (demo e con `custode-locale`) sono state eseguite manualmente, ma non sono ancora integrate come job automatico in `.github/workflows/pubblica.yml`.
- **Modularità `dati.svelte.js` e `sync.svelte.js` risolta**: i due moduli originariamente da 620 e 990 righe sono ora facciate da 40 e 268 righe appoggiate a sottomoduli coesi (`stili.js`, `stato.svelte.js`, `permessi.svelte.js`, `sedute.svelte.js`, `diario.svelte.js` e `archivio-sync.svelte.js`, `rete-sync.svelte.js`, `immagini-sync.js`, `trasferimento-sync.svelte.js`, `chiave-sync.svelte.js`, `accessi-sync.svelte.js`, `esporta-sync.js`).
- **Dimensione dell'app**: 44 pacchetti di font per gli stili; il precache ammette file fino a 4 MB (la libreria Firebase aggiunge circa 0,67 MB al precache). Se la prima installazione pesa troppo, caricare i font di uno stile solo quando lo si sceglie.
- **Più aule/ruoli intermedi** non esistono (come in TICE): ruoli solo `admin`/`tirocinante`, aula unica.
- **Corsia veloce da confermare dal vivo**: attivata sul progetto vero, ma una prova a due dispositivi con CSP di produzione (consegna della chiave, voci in tempo reale) va confermata; se la riga dice «accesso a Firebase non riuscito» o «errore di Firebase», guardare la console del browser per un blocco CSP e aggiungere l'host a `connect-src` in `vite.config.js`.
- **Quota Firestore gratuita** (50k letture/20k scritture al giorno): con molti dispositivi che si riaprono spesso conviene accorciare `RITENZIONE_MS` (`veloce.js`, e `scade` nelle regole).
- **TTL di Firestore non configurato**: facoltativo; oggi pulisce il risveglio del custode (7-21).
- **Sul MacBook vecchio** la PWA non si installa: l'app funziona dal browser; la persistenza dei dati è richiesta a ogni avvio ma il browser può comunque cancellare i dati di un sito non installato a disco pieno (col custode i dati sono sul Drive).
- Idee naturali da qui: schermata delle versioni precedenti, cambio chiave, consegna della chiave via QR, divisione dei dati per voce, test di fumo nel browser in CI, aggiornare `docs/messa-in-servizio.md`, attivazione silenziosa della corsia veloce come in TICE (se l'utente la vuole).

---

## 14. Lista di controllo prima di consegnare un lavoro

1. `npm ci`, poi `npm test` passa per intero (se hai toccato il custode, passa anche `test-appsscript.cjs`, che ricompone `custode-pronto/`).
2. `npm run build` passa senza nuovi avvisi del compilatore Svelte.
3. Se hai toccato la UI: l'hai guardata nel browser (demo, anche con Playwright) in **tema chiaro e scuro**, **telefono (~390 px) e computer**, in almeno due stili (Taccuino e uno con riquadro, per esempio `brutale`); nessun errore di pagina in console.
4. Se hai toccato il custode: l'app funziona ancora con il custode **precedente** (campi nuovi tollerati) e **hai ricordato all'utente di aggiornarlo** (sezione 3, regola 6); non tornare mai a un custode precedente a Firestore.
5. Se hai aggiunto una chiamata a un dominio nuovo: aggiornata la CSP in `vite.config.js`. Se hai toccato i permessi del custode, `firestore.rules`, `veloce.js` o i ganci della corsia: `npm run firebase:prova` passa e hai detto all'utente di ripubblicare le regole.
6. Se hai aggiunto una tabella o un campo-lista di oggetti con `id`: percorso completo (sezione 6).
7. Se hai aggiunto una scorciatoia: non è a lettera singola mentre si scrive.
8. Testi dell'interfaccia: usa `T()`/`M()` per «paziente/utente», italiano chiaro, senza gergo.
9. `git status` senza credenziali, `.env*`, `.clasp*`, `.custode-locale/`, `custode-pronto/`, dati reali; commit in italiano con le sole righe di attribuzione richieste.
10. Commit e push solo dopo le verifiche; poi controllare che il workflow «Pubblica PsyDiary» sia verde; dire all'utente cosa deve fare lui (sezione 11).
11. Dire onestamente cosa non è stato provato.

---

## 15. Incongruenze trovate durante la stesura

Ho seguito il codice; in questi punti i documenti dicono altro o sono superati.

1. **`docs/CONTINUARE-IL-LAVORO.md` è ferma al commit `dc1c0c4` (58 commit)** e dice che la corsia veloce «è nel working tree ma non ancora in un commit». In realtà è nel commit `8b9ee17`, seguito da `77a3739` e dai miglioramenti su `miglioramenti-interfaccia`; anche il totale di righe di `sync.svelte.js` («832») e `dati.svelte.js` è superato dalla scomposizione in sottomoduli.
2. **`apiKey` di Firebase**: `CONTINUARE-IL-LAVORO.md` (4b e problemi noti) e `docs/firebase.md` (sezione «Se API key not valid») dicono che va confrontata con la console perché ambigua («I»/«l»). Il commit `77a3739` l'ha già corretta. Il codice di `config.js` ha il valore corretto; le due note restano come ricordo e si possono ridurre.
3. **«Corsia veloce non provata dal vivo… da fare dall'utente»** (`CONTINUARE`, problemi noti): superato per la configurazione (regole pubblicate, custode collegato, `configuraFirebase` eseguita); resta da confermare una prova a due dispositivi reali.
4. **`docs/messa-in-servizio.md` in ritardo**: dice che le modifiche partono «dopo un secondo e mezzo» (oggi 1 s, 0,7 s con la corsia, al massimo 6 s), che gli aggiornamenti degli altri arrivano «ogni minuto» (oggi giro ogni 30 s, 5 minuti con la corsia, ma in tempo reale con la corsia), che la chiave arriva «entro un minuto» e di «aspettare un minuto» (oggi controlli ogni 5 s per chi aspetta, subito con «Consegna la chiave»), non cita il tasto «Consegna la chiave a chi la aspetta» e nella tabella riassuntiva i passi 2-6 sono ancora «da fare». Dice anche che «salvare resta un po' più lento» senza citare le ottimizzazioni dei salvataggi. Il testo di `Ingresso.svelte` («di solito entro mezzo minuto») è invece coerente con il comportamento senza il tasto.
5. **Chiavi `localStorage` mancanti** in `CONTINUARE`: `psy:fasi`, `psy:consegna-manuale`, `psy:veloce:*`. Le ho aggiunte alla sezione 6.
6. **`PRODUCT.md`** descrive gli utenti come «operatori di un'aula del Centro TICE», con due amministratori e tirocinanti: oggi PsyDiary è il diario clinico di uno psicologo, usabile anche da solo e con pazienti esterni. Resta valido per principi e stile.
7. **Il remote del checkout** mostra `…/psydiary` in minuscolo (repository spostato a `StefanoNevePsy/PsyDiary`): equivalente per GitHub.
8. **Test in un clone senza dipendenze**: `test-esporta.mjs` richiede `npm ci` (usa `zip.js`); gli altri 13 passano anche senza.
9. **Cose dichiarate da utente e orchestratore, non verificabili dal repository**: distribuzione del custode alla versione 14, schermata di consenso «Esterno», Drive API abilitata, risveglio attivo, `configuraFirebase` eseguita, regole pubblicate, dominio autorizzato, `default_branch` = `claude/prototipo`. Nessun file del repository registra queste cose.
