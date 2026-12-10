<script>
  import { T, M } from './lib/parole.svelte.js';
  import { onMount } from 'svelte';
  import { dati, carica, sessione, impostaTema, gruppo, tipoGruppo } from './lib/dati.svelte.js';
  import { rotta } from './lib/rotta.svelte.js';
  import { ui, apriCrea, chiudiCrea } from './lib/ui.svelte.js';
  import Icona from './components/Icona.svelte';
  import Cerca from './components/Cerca.svelte';
  import Crea from './components/Crea.svelte';
  import Visore from './components/Visore.svelte';
  import Aggiorna from './components/Aggiorna.svelte';
  import Ingresso from './components/centro/Ingresso.svelte';
  import StatoSync from './components/centro/StatoSync.svelte';
  import { REALE, DEMO } from './lib/centro/config.js';
  import StrisciaDemo from './components/centro/StrisciaDemo.svelte';
  import { sync, avvia } from './lib/centro/sync.svelte.js';
  import { avviaVeloce } from './lib/centro/veloce.svelte.js';
  import Calendario from './views/Calendario.svelte';
  import SedutaPagina from './views/SedutaPagina.svelte';
  import Ragazzi from './views/Ragazzi.svelte';
  import Ragazzo from './views/Ragazzo.svelte';
  import Gruppi from './views/Gruppi.svelte';
  import Gruppo from './views/Gruppo.svelte';
  import Diario from './views/Diario.svelte';
  import Sospesi from './views/Sospesi.svelte';
  import Nota from './views/Nota.svelte';
  import Impostazioni from './views/Impostazioni.svelte';
  import Ricorrenze from './views/Ricorrenze.svelte';
  import RiceviGenogramma from './components/RiceviGenogramma.svelte';
  import Programmi from './views/Programmi.svelte';
  import Programma from './views/Programma.svelte';

  let errore = $state('');
  // sul telefono le sezioni che non stanno nella barra in basso sono in «Altro»
  let altro = $state(false);
  // menu «Altro» nella barra desktop
  let altroDesktop = $state(false);
  // «Scrivi» sul telefono si rimpicciolisce mentre si scorre, per non coprire il testo
  let scorre = $state(false), tScorre;
  onMount(() => { const f = () => { scorre = true; clearTimeout(tScorre); tScorre = setTimeout(() => (scorre = false), 900); }; addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); });
  const SECONDARIE = ['sospesi', 'programmi', 'programma', 'ricorrenze', 'impostazioni'];
  const SECONDARIE_DESKTOP = ['sospesi', 'programmi', 'programma', 'ricorrenze'];
  const sospesiAttivi = $derived(dati.sospesi.filter((x) => !x.usatoIn).length);

  onMount(() => {
    carica().then(() => (REALE ? avvia() : null)).then(() => (REALE ? avviaVeloce() : null)).catch((e) => { errore = e.message || String(e); });
    const tasti = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !e.target.closest?.('.cm-editor')) { e.preventDefault(); ui.cerca = true; }
      // "/" apre la ricerca solo fuori dai testi: campi, menu e editor (contenteditable)
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName) && !e.target.isContentEditable && !e.target.closest?.('[contenteditable], .cm-editor')) { e.preventDefault(); ui.cerca = true; }
      if (e.key === 'Escape' && altroDesktop) altroDesktop = false;
    };
    const chiudiFuori = (e) => { if (altroDesktop && !e.target.closest?.('.nav-altro')) altroDesktop = false; };
    window.addEventListener('keydown', tasti);
    window.addEventListener('click', chiudiFuori);
    return () => { window.removeEventListener('keydown', tasti); window.removeEventListener('click', chiudiFuori); };
  });

  const sezione = $derived(rotta.parti[0] || 'calendario');
  const VOCI_PRINCIPALI = [
    { id: 'calendario', nome: 'Calendario', ico: 'calendario' },
    { id: 'ragazzi', get nome() { return M('tanti'); }, ico: 'persone' },
    { id: 'gruppi', nome: 'Gruppi', ico: 'gruppo' },
    { id: 'classi', nome: 'Classi', ico: 'classe' },
    { id: 'diario', nome: 'Diario', ico: 'diario' },
  ];
  const VOCI_ALTRO = [
    { id: 'sospesi', nome: 'Promemoria', ico: 'sospesi' },
    { id: 'programmi', nome: 'Percorsi e materiali', ico: 'programma' },
    { id: 'ricorrenze', nome: 'Appuntamenti fissi', ico: 'orologio' },
  ];
  const attiva = (id) => {
    if (sezione === 'gruppo' || sezione === 'classe') {
      const eCl = tipoGruppo(gruppo(rotta.parti[1])) === 'classe' || (sezione === 'classe' && !gruppo(rotta.parti[1]));
      return id === (eCl ? 'classi' : 'gruppi');
    }
    return sezione === id || (id === 'ragazzi' && sezione === 'ragazzo') || (id === 'programmi' && sezione === 'programma') || (id === 'calendario' && sezione === 'seduta');
  };
  function tema() {
    const scuroOra = document.documentElement.dataset.tema === 'scuro' || (!document.documentElement.dataset.tema && matchMedia('(prefers-color-scheme: dark)').matches);
    impostaTema(scuroOra ? 'chiaro' : 'scuro');
  }
</script>

<RiceviGenogramma />
{#if REALE && dati.pronto && sync.fase !== 'pronto'}
  <Ingresso />
{:else}
<a class="salta" href="#principale">Vai al contenuto</a>
<Aggiorna />
{#if DEMO}<StrisciaDemo />{/if}
<header class="barra">
  <a class="marchio" href="#/calendario" aria-label="PsyDiary, calendario">
    <span class="display">Psy</span><span class="mano">diary</span>
  </a>
  <nav class="navigazione" aria-label="Sezioni">
    {#each VOCI_PRINCIPALI as v (v.id)}
      <a href={'#/' + v.id} class:su={attiva(v.id)} aria-current={attiva(v.id) ? 'page' : undefined}>{v.nome}</a>
    {/each}
    <div class="nav-altro">
      <button type="button" class="nav-altro-btn" class:su={SECONDARIE_DESKTOP.includes(sezione)} aria-expanded={altroDesktop} onclick={() => (altroDesktop = !altroDesktop)}>
        <span>Altro</span>
        {#if sospesiAttivi}<span class="badge-nav" aria-label={sospesiAttivi + ' promemoria'}>{sospesiAttivi}</span>{/if}
        <span class="freccia-nav" aria-hidden="true">▾</span>
      </button>
      {#if altroDesktop}
        <div class="nav-altro-menu" role="menu">
          {#each VOCI_ALTRO as v (v.id)}
            <a href={'#/' + v.id} class:su={attiva(v.id)} role="menuitem" onclick={() => (altroDesktop = false)}>
              <Icona nome={v.ico} />
              <span>{v.nome}</span>
              {#if v.id === 'sospesi' && sospesiAttivi}<span class="badge-nav">{sospesiAttivi}</span>{/if}
            </a>
          {/each}
        </div>
      {/if}
    </div>
  </nav>
  <div class="azioni">
    {#if REALE}<StatoSync />{/if}
    <button class="cerca" onclick={() => (ui.cerca = true)}>
      <Icona nome="cerca" /><span>Cerca {T('tanti')}, note, date</span><kbd>Ctrl K</kbd>
    </button>
    <button class="btn nudo cerca-tel" onclick={() => (ui.cerca = true)} aria-label="Cerca"><Icona nome="cerca" /></button>
    <button class="btn nudo" onclick={tema} aria-label="Cambia tema chiaro o scuro" title="Carta o inchiostro"><Icona nome="tema" /></button>
    <a class="btn nudo impost" href="#/impostazioni" aria-label="Impostazioni" title="Impostazioni"><Icona nome="ingranaggio" /></a>
    <button class="btn nudo nota-veloce" onclick={() => apriCrea({ tipo: 'nota' })} title="Scrivi una nota fuori seduta"><Icona nome="matita" /><span>Nota veloce</span></button>
    <button class="btn pieno nuova" onclick={() => apriCrea()}><Icona nome="piu" /><span>Nuova seduta</span></button>
  </div>
</header>

<main id="principale" tabindex="-1">
  {#if errore}
    <p class="vuoto">Non riesco ad aprire l'archivio del dispositivo: {errore}</p>
  {:else if !dati.pronto}
    <div class="carico" aria-busy="true"><span class="mano">apro il diario…</span></div>
  {:else if sezione === 'calendario'}
    <Calendario />
  {:else if sezione === 'seduta'}
    <SedutaPagina id={rotta.parti[1]} />
  {:else if sezione === 'ragazzi'}
    <Ragazzi />
  {:else if sezione === 'ragazzo'}
    {#key rotta.parti[1]}<Ragazzo id={rotta.parti[1]} />{/key}
  {:else if sezione === 'gruppi'}
    <Gruppi modo="terapeutico" />
  {:else if sezione === 'classi'}
    <Gruppi modo="classe" />
  {:else if sezione === 'gruppo' || sezione === 'classe'}
    {#key rotta.parti[1]}<Gruppo id={rotta.parti[1]} />{/key}
  {:else if sezione === 'diario'}
    {#key JSON.stringify(rotta.query)}<Diario />{/key}
  {:else if sezione === 'sospesi'}
    <Sospesi />
  {:else if sezione === 'nota'}
    {#key rotta.parti[1]}<Nota id={rotta.parti[1]} />{/key}
  {:else if sezione === 'programmi'}
    <Programmi />
  {:else if sezione === 'programma'}
    {#key rotta.parti[1]}<Programma id={rotta.parti[1]} />{/key}
  {:else if sezione === 'ricorrenze'}
    <Ricorrenze />
  {:else if sezione === 'impostazioni'}
    <Impostazioni />
  {:else}
    <p class="vuoto">Pagina non trovata. <a href="#/calendario">Torna al calendario</a></p>
  {/if}
</main>

<nav class="sotto-nav" aria-label="Sezioni">
  {#each VOCI_PRINCIPALI as v (v.id)}
    <a href={'#/' + v.id} class:su={attiva(v.id)} aria-current={attiva(v.id) ? 'page' : undefined}><Icona nome={v.ico} /><span>{v.nome}</span></a>
  {/each}
  <button class:su={SECONDARIE.includes(sezione)} aria-expanded={altro} onclick={() => (altro = !altro)}><Icona nome="altro" /><span>Altro</span></button>
</nav>
{#if altro}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="altro-sfondo" onclick={() => (altro = false)}></div>
  <nav class="altro-foglio" aria-label="Altre sezioni">
    {#each VOCI_ALTRO as v (v.id)}
      <a href={'#/' + v.id} class:su={attiva(v.id)} onclick={() => (altro = false)}>
        <Icona nome={v.ico} />
        <span>{v.nome}</span>
        {#if v.id === 'sospesi' && sospesiAttivi}<span class="badge-nav">{sospesiAttivi}</span>{/if}
      </a>
    {/each}
    <a href="#/impostazioni" class:su={sezione === 'impostazioni'} onclick={() => (altro = false)}><Icona nome="ingranaggio" /><span>Impostazioni</span></a>
  </nav>
{/if}
<button class="scrivi-tel btn spot" class:piccolo-fab={scorre} onclick={() => apriCrea()} aria-label="Nuova seduta o nota"><Icona nome="piu" /><span class="fab-t">Nuova</span></button>

{#if ui.cerca}<Cerca chiudi={() => (ui.cerca = false)} />{/if}
{#if ui.crea}<Crea opz={ui.crea} chiudi={chiudiCrea} />{/if}
{#if ui.visore}{#key ui.visore}<Visore id={ui.visore} chiudi={() => (ui.visore = null)} />{/key}{/if}
{/if}

<style>
  .salta { position: absolute; left: -999px; top: 8px; z-index: 1000; background: var(--inchiostro); color: var(--su-inchiostro); padding: 8px 12px; }
  .salta:focus { left: 8px; }
  .barra {
    position: sticky; top: 0; z-index: 600; height: var(--barra);
    display: flex; align-items: center; gap: var(--s-6); padding: 0 var(--s-6);
    background: color-mix(in oklch, var(--carta) 94%, transparent); backdrop-filter: saturate(1.1);
    border-bottom: 1px solid var(--matita);
  }
  .marchio { display: flex; align-items: baseline; text-decoration: none; }
  .marchio .display { font-size: 27px; line-height: 1; }
  .marchio .mano { font-size: 24px; margin-left: 1px; transform: translateY(2px); }
  .navigazione { display: flex; align-items: center; gap: var(--s-5); font-weight: 500; }
  .navigazione > a, .nav-altro-btn { position: relative; text-decoration: none; color: var(--inchiostro-2); padding: 6px 0; transition: color var(--d-breve) var(--e-uscita); background: none; border: 0; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; font-weight: 500; }
  .navigazione > a:hover, .nav-altro-btn:hover { color: var(--inchiostro); }
  .navigazione > a.su, .nav-altro-btn.su { color: var(--inchiostro); }
  .navigazione > a.su::after, .nav-altro-btn.su::after {
    content: ''; position: absolute; left: -3px; right: -3px; bottom: -1px; height: 7px;
    background: var(--spot);
    mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 8' preserveAspectRatio='none'><path d='M1 5 C 28 1, 62 7, 99 3' stroke='black' stroke-width='2.2' fill='none' stroke-linecap='round'/></svg>") center / 100% 100% no-repeat;
  }
  .nav-altro { position: relative; }
  .freccia-nav { font-size: 11px; opacity: 0.7; }
  .badge-nav {
    display: inline-grid; place-items: center; min-width: 18px; height: 18px; padding: 0 5px;
    border-radius: 999px; font-size: 11px; font-weight: 700; line-height: 1;
    background: var(--spot-tenue); color: var(--spot-testo); font-variant-numeric: tabular-nums;
  }
  .nav-altro-menu {
    position: absolute; left: 0; top: calc(100% + 8px); min-width: 230px; z-index: 650;
    display: grid; gap: 2px; padding: 6px;
    background: var(--carta); border: 1px solid var(--matita-forte); border-radius: var(--r-grande); box-shadow: var(--ombra);
  }
  .nav-altro-menu a {
    display: flex; align-items: center; gap: var(--s-2); padding: 9px 12px; border-radius: var(--r);
    text-decoration: none; font-weight: 600; font-size: var(--t-ui); color: var(--inchiostro);
  }
  .nav-altro-menu a:hover { background: var(--carta-3); }
  .nav-altro-menu a.su { color: var(--spot-testo); background: var(--spot-tenue); }
  .nav-altro-menu .badge-nav { margin-left: auto; }
  .azioni { margin-left: auto; display: flex; align-items: center; gap: var(--s-2); }
  .cerca {
    display: flex; align-items: center; gap: var(--s-2); min-width: 220px; min-height: 38px; padding: 6px 4px;
    border: 0; border-bottom: 1.5px solid var(--matita-forte); background: transparent; color: var(--inchiostro-2); cursor: pointer; text-align: left;
  }
  .cerca span { flex: 1; }
  .cerca:hover { border-bottom-color: var(--inchiostro-2); color: var(--inchiostro); }
  .nota-veloce { white-space: nowrap; }
  .nuova { white-space: nowrap; }
  kbd { font: 600 11px var(--f-testo); letter-spacing: 0.04em; border: 1px solid var(--matita-forte); border-radius: var(--r); padding: 1px 5px; }
  main { outline: none; min-height: calc(100dvh - var(--barra)); }
  .carico { display: grid; place-items: center; min-height: 60vh; font-size: 28px; }
  .vuoto { padding: var(--s-7); text-align: center; color: var(--inchiostro-2); }
  .sotto-nav, .scrivi-tel, .cerca-tel { display: none; }

  @media (max-width: 1240px) {
    .cerca { min-width: 0; } .cerca span, .cerca kbd { display: none; }
    .nota-veloce span { display: none; }
    .navigazione { gap: var(--s-4); }
  }
  @media (max-width: 720px) {
    .barra { height: 52px; padding: 0 var(--s-4); gap: var(--s-3); }
    .navigazione, .cerca, .nuova, .nota-veloce, .impost { display: none; }
    .cerca-tel { display: inline-flex; }
    .altro-sfondo { position: fixed; inset: 0; z-index: 595; background: color-mix(in oklch, var(--inchiostro) 25%, transparent); }
    .altro-foglio {
      position: fixed; left: var(--s-3); right: var(--s-3); bottom: calc(68px + env(safe-area-inset-bottom)); z-index: 610;
      display: grid; gap: 2px; padding: var(--s-2); background: var(--carta); border: 1px solid var(--matita-forte); border-radius: var(--r-grande); box-shadow: var(--ombra);
    }
    .altro-foglio a { display: flex; align-items: center; gap: var(--s-3); min-height: 48px; padding: 0 var(--s-3); border-radius: var(--r); text-decoration: none; font-weight: 600; }
    .altro-foglio a.su { color: var(--spot-testo); background: var(--spot-tenue); }
    main { padding-bottom: calc(72px + env(safe-area-inset-bottom)); }
    .sotto-nav {
      display: grid; grid-template-columns: repeat(6, 1fr); position: fixed; left: 0; right: 0; bottom: 0; z-index: 600;
      background: var(--carta-2); border-top: 1px solid var(--matita-forte); padding-bottom: env(safe-area-inset-bottom);
    }
    .sotto-nav a, .sotto-nav button {
      display: grid; justify-items: center; gap: 2px; padding: 8px 0 10px; font-size: 10px; font-weight: 600;
      text-decoration: none; color: var(--inchiostro-2); background: none; border: 0; cursor: pointer;
    }
    .sotto-nav .su { color: var(--spot-testo); }
    .scrivi-tel.piccolo-fab { padding: 10px 12px; opacity: 0.85; }
    .scrivi-tel.piccolo-fab .fab-t { display: none; }
    .scrivi-tel { display: inline-flex; transition: padding var(--d-breve) var(--e-uscita), opacity var(--d-breve); position: fixed; right: var(--s-4); bottom: calc(72px + env(safe-area-inset-bottom)); z-index: 590; min-height: 48px; padding: 10px 18px; box-shadow: var(--ombra); }
  }
  @media print { .barra, .sotto-nav, .scrivi-tel { display: none !important; } }
</style>
