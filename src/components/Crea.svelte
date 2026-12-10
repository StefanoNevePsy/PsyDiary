<script>
  import { oraTesto } from '../lib/orario.js';
  import CampoOra from './CampoOra.svelte';
  import CampoData from './CampoData.svelte';
  import { T, M } from '../lib/parole.svelte.js';
  import Scelta from './Scelta.svelte';
  // "Scrivi": il punto unico da cui si comincia una nota o una seduta.
  import { onMount, untrack } from 'svelte';
  import { gruppiVisibili, tipoGruppo,
    dati, gruppo, ragazzo, nomeCompleto, ragazziCondivisi, ragazziAttivi, condiviso, salva, nuovoId, io, sedutePeriodo, soggetto, titoloSeduta, statoSeduta, TIPI, etichettaSeduta, CATEGORIE_NOTA,
    serieInCorso, creaSerie, puoGestire,
  } from '../lib/dati.svelte.js';
  import { vai } from '../lib/rotta.svelte.js';
  import { oggi, lunga, giornoSettimana, relativa, piu } from '../lib/date.js';
  import { occorrenze, descrivi } from '../lib/serie.js';
  import Ripeti from './Ripeti.svelte';
  import Icona from './Icona.svelte';

  let { opz = {}, chiudi } = $props();
  const inizio = untrack(() => ({ ...opz }));
  let dialogo;
  const O = oggi();
  let tipo = $state(inizio.tipo === 'gruppo' && inizio.gruppoId && tipoGruppo(gruppo(inizio.gruppoId)) === 'classe' ? 'classe' : (inizio.tipo || ''));
  let data = $state(inizio.data || O);
  let gruppoId = $state(inizio.gruppoId || '');
  let ragazzoId = $state(inizio.ragazzoId || '');
  let ora = $state(inizio.ora || '');
  let durata = $state(0);
  let chi = $state('');
  let titolo = $state('');
  let su = $state(inizio.gruppoId ? 'g:' + inizio.gruppoId : inizio.ragazzoId ? 'r:' + inizio.ragazzoId : 'aula');

  onMount(() => dialogo.showModal());

  const gruppiAttivi = $derived(gruppiVisibili().filter((g) => !g.archiviato));
  const ragazzi = $derived(ragazziCondivisi());
  const tuttiRagazzi = $derived(ragazziAttivi());
  let categoria = $state('osservazione');
  // su un ragazzo non condiviso si può scrivere solo una nota "nel gruppo"
  const soloGruppo = $derived(su.startsWith('r:') && !condiviso(su.slice(2)));
  $effect(() => { if (soloGruppo) categoria = 'gruppo'; });
  const gruppiTerapAttivi = $derived(gruppiAttivi.filter((g) => tipoGruppo(g) !== 'classe'));
  const classiAttive = $derived(gruppiAttivi.filter((g) => tipoGruppo(g) === 'classe'));
  const eDiGruppo = $derived(tipo === 'gruppo' || tipo === 'classe');
  // sedute del giorno (da scrivere per prime)
  const delGiorno = $derived(sedutePeriodo(data, data));
  const recenti = $derived(sedutePeriodo(data === O ? data : O, O).filter((s) => statoSeduta(s) !== 'scritta'));

  // ora proposta: quella degli appuntamenti ricorrenti che ci sono già
  const giaInSerie = $derived(eDiGruppo && gruppoId ? serieInCorso({ gruppoId }) : ragazzoId && tipo !== 'nota' ? serieInCorso({ ragazzoId }).filter((x) => x.tipo === tipo) : []);
  $effect(() => {
    const se = giaInSerie[0];
    if (se && !inizio.ora) ora = se.ora;
    else if (!ora) ora = eDiGruppo ? '15:00' : '16:00';
  });
  // durata proposta: quella degli appuntamenti ricorrenti, o quella tipica del tipo
  let tipoDurata = '';
  $effect(() => {
    const se = giaInSerie[0];
    if (se) durata = se.durata || durata;
    else if (!durata || tipo !== tipoDurata) durata = eDiGruppo ? 90 : 60;
    tipoDurata = tipo;
  });
  const minuti = () => Math.max(5, Math.min(600, +durata || (eDiGruppo ? 90 : 60)));
  // si ripete?
  let ripeti = $state(null);
  let fineR = $state({ tipo: 'mai', al: '', volte: 10 });

  const KIND = [
    { id: 'gruppo', nome: 'Seduta di gruppo', ico: 'gruppo', get dett() { return 'preparazione, resoconto, appunti su ' + T('uno'); } },
    { id: 'classe', nome: 'Incontro di classe', ico: 'classe', dett: 'preparazione, resoconto, appunti sulla classe' },
    { id: 'individuale', nome: 'Seduta individuale', ico: 'persone', get dett() { return 'con ' + T('un'); } },
    { id: 'genitori', nome: 'Incontro con i genitori', ico: 'persone', get dett() { return 'finisce nel diario ' + T('del'); } },
    { id: 'conoscenza', nome: 'Primo colloquio', ico: 'orologio', dett: 'colloqui iniziali, prima di iniziare' },
    { id: 'nota', nome: 'Nota veloce', ico: 'matita', dett: 'telefonate, osservazioni, promemoria' },
  ];
  const pronto = $derived(
    eDiGruppo ? !!gruppoId && !!data : ['individuale', 'genitori', 'conoscenza'].includes(tipo) ? !!ragazzoId && !!data : tipo === 'nota' ? !!data : false,
  );

  async function apri(e) {
    e?.preventDefault();
    if (!pronto) return;
    if (tipo === 'nota') {
      const n = { id: nuovoId('n'), data, titolo: titolo.trim(), categoria, testo: '', autore: io().nome };
      if (su.startsWith('g:')) n.gruppoId = su.slice(2);
      if (su.startsWith('r:')) n.ragazzoId = su.slice(2);
      await salva('note', n);
      fine('nota/' + n.id);
      return;
    }
    const tipoDato = tipo === 'classe' ? 'gruppo' : tipo;
    if (ripeti) {
      const se = await creaSerie({
        tipo: tipoDato, ora: ora || '15:00', durata: minuti(), ripeti, dal: data,
        ...(eDiGruppo ? { gruppoId } : { ragazzoId }), ...(tipo === 'genitori' || tipo === 'conoscenza' ? { chi } : {}),
        ...(fineR.tipo === 'data' && fineR.al ? { al: fineR.al } : {}), ...(fineR.tipo === 'volte' ? { volte: fineR.volte } : {}),
      });
      const prima = occorrenze(se, data, piu(data, 400))[0];
      fine(prima ? 'seduta/' + encodeURIComponent(`v:${se.id}:${prima}`) : 'calendario/settimana/' + data);
      return;
    }
    const k = eDiGruppo ? 'g:' + gruppoId : tipoDato + ':' + ragazzoId;
    const esiste = sedutePeriodo(data, data).find((s) => soggetto(s) === k);
    if (esiste) { fine('seduta/' + encodeURIComponent(esiste.id)); return; }
    const s = {
      id: nuovoId('s'), tipo: tipoDato, data, ora: ora || '15:00', durata: minuti(),
      argomento: '', resoconto: '', prossima: '', autori: {},
      ...(eDiGruppo ? { gruppoId, presenze: {}, partecipanti: {} } : { ragazzoId }),
      ...(tipo === 'genitori' || tipo === 'conoscenza' ? { chi } : {}),
    };
    await salva('sedute', s);
    fine('seduta/' + s.id);
  }
  function fine(dove) { dialogo.close(); vai(dove); }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog bind:this={dialogo} class="crea" aria-labelledby="titolo-crea" onclose={chiudi} onclick={(e) => { if (e.target === dialogo) dialogo.close(); }}>
  <form class="foglio" onsubmit={apri}>
    <header>
      <h2 id="titolo-crea" class="display">{tipo ? KIND.find((k) => k.id === tipo).nome : 'Nuova seduta o nota'}</h2>
      <button type="button" class="btn nudo" onclick={() => dialogo.close()} aria-label="Chiudi"><Icona nome="chiudi" /></button>
    </header>

    {#if !tipo}
      {#if recenti.length && !opz.data}
        <div class="subito">
          <p class="eti">Resoconti da completare</p>
          {#each recenti.slice(0, 3) as s (s.id)}
            <button type="button" class="seduta" onclick={() => fine('seduta/' + encodeURIComponent(s.id))}>
              <span class="display">{titoloSeduta(s)}</span><span class="sotto piccolo">{relativa(s.data)}, {oraTesto(s.ora)} · {etichettaSeduta(s).breve}</span>
              <Icona nome="freccia" />
            </button>
          {/each}
        </div>
      {/if}
      {#if opz.data && delGiorno.length}
        <div class="subito">
          <p class="eti">Già in calendario {lunga(data)}</p>
          {#each delGiorno as s (s.id)}
            <button type="button" class="seduta" onclick={() => fine('seduta/' + encodeURIComponent(s.id))}>
              <span class="display">{titoloSeduta(s)}</span><span class="sotto piccolo">{oraTesto(s.ora)} · {etichettaSeduta(s).breve}</span><Icona nome="freccia" />
            </button>
          {/each}
        </div>
      {/if}
      <div class="tipi">
        {#each KIND as k (k.id)}
          <button type="button" class="tipo" onclick={() => (tipo = k.id)}>
            <Icona nome={k.ico} /><span><span class="nome">{k.nome}</span><span class="sotto piccolo">{k.dett}</span></span>
          </button>
        {/each}
      </div>
    {:else}
      <div class="campi">
        {#if tipo === 'gruppo'}
          <label class="campo"><span>Gruppo terapeutico</span>
            <Scelta bind:value={gruppoId} required opzioni={gruppiTerapAttivi.map((g) => ({ valore: g.id, etichetta: g.nome }))} /></label>
        {:else if tipo === 'classe'}
          <label class="campo"><span>Classe</span>
            <Scelta bind:value={gruppoId} required opzioni={classiAttive.map((g) => ({ valore: g.id, etichetta: g.nome }))} /></label>
        {:else if ['individuale', 'genitori', 'conoscenza'].includes(tipo)}
          <label class="campo"><span>{M('uno')}</span>
            <Scelta bind:value={ragazzoId} required opzioni={ragazzi.map((r) => ({ valore: r.id, etichetta: nomeCompleto(r) }))} /></label>
        {:else}
          <label class="campo"><span>Su</span>
            <Scelta bind:value={su} opzioni={[{ valore: 'aula', etichetta: "L'aula in generale" },
              ...gruppiAttivi.filter((g) => g.tipo !== 'classe').map((g) => ({ valore: 'g:' + g.id, etichetta: g.nome, gruppo: 'Gruppi' })),
              ...gruppiAttivi.filter((g) => g.tipo === 'classe').map((g) => ({ valore: 'g:' + g.id, etichetta: g.nome, gruppo: 'Classi' })),
              ...tuttiRagazzi.map((r) => ({ valore: 'r:' + r.id, etichetta: nomeCompleto(r), gruppo: M('tanti') }))]} /></label>
          <div class="campo"><span>Che nota è</span>
            <div class="categorie">{#each Object.entries(CATEGORIE_NOTA) as [k, n] (k)}<button type="button" class="cat" aria-pressed={categoria === k} disabled={soloGruppo && k !== 'gruppo'} onclick={() => (categoria = k)}>{n}</button>{/each}</div>
            {#if soloGruppo}<p class="sotto piccolo">Non hai accesso completo a {T('questo')}: puoi scrivere solo note su come sta nel gruppo.</p>{/if}
          </div>
          <label class="campo"><span>Titolo (facoltativo)</span><input class="input" bind:value={titolo} placeholder="es. Telefonata con la scuola" /></label>
        {/if}
        <div class="riga">
          <label class="campo"><span>Data</span><CampoData bind:value={data} required /></label>
          {#if tipo !== 'nota'}<label class="campo"><span>Ora</span><CampoOra bind:value={ora} /></label>
            <label class="campo"><span>Durata (min)</span><input class="input" type="number" min="5" max="600" step="1" inputmode="numeric" bind:value={durata} /></label>{/if}
        </div>
        {#if tipo === 'genitori' || tipo === 'conoscenza'}<label class="campo"><span>Chi c'è</span><input class="input" bind:value={chi} placeholder="es. madre e padre" /></label>{/if}
        {#if tipo !== 'nota' && puoGestire()}
          {#if giaInSerie.length}<p class="sotto piccolo gia">↻ Ha già: {giaInSerie.map((x) => descrivi(x)).join(' · ')}. Queste sedute compaiono da sole nel calendario.</p>{/if}
          <Ripeti {data} {ora} bind:ripeti bind:fine={fineR} />
        {/if}
        {#if tipo !== 'nota' && data > O && !ripeti}<p class="sotto piccolo">È nel futuro: si apre il piano, per segnarti cosa vuoi fare.</p>{/if}
      </div>
      <footer>
        {#if !opz.tipo}<button type="button" class="btn nudo" onclick={() => (tipo = '')}><Icona nome="sinistra" /> Indietro</button>{:else}<span></span>{/if}
        <button class="btn pieno" disabled={!pronto}>{tipo === 'nota' ? 'Scrivi la nota' : ripeti ? 'Crea e apri la prima' : 'Apri il foglio'} <Icona nome="freccia" /></button>
      </footer>
    {/if}
  </form>
</dialog>

<style>
  dialog { padding: 0; border: 0; background: transparent; width: min(560px, calc(100vw - 24px)); margin: 5vh auto auto; color: inherit; overflow: visible; }
  dialog::backdrop { background: oklch(0.2 0.03 265 / 0.35); }
  .foglio { position: relative; max-height: 90dvh; overflow-y: auto; border-radius: var(--r-grande); background: var(--carta-2); border: 1px solid var(--inchiostro); box-shadow: var(--ombra), 6px 6px 0 var(--spot-retino); padding: var(--s-5); display: grid; gap: var(--s-4); animation: apre var(--d-media) var(--e-uscita); }
  header { display: flex; justify-content: space-between; align-items: start; gap: var(--s-3); }
  h2 { font-size: var(--t-lg); line-height: 1.05; }
  .subito { display: grid; gap: 4px; }
  .seduta { border-radius: var(--r); display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0 var(--s-3); text-align: left; padding: 8px 12px; border: 1px solid var(--spot); border-left-width: 3px; background: var(--carta); cursor: pointer; }
  .seduta .display { font-size: 18px; }
  .seduta .sotto { grid-row: 2; }
  .seduta :global(.ico) { grid-row: 1 / span 2; grid-column: 2; color: var(--spot-testo); }
  .seduta:hover { background: var(--spot-tenue); }
  .tipi { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-2); }
  .tipo { display: flex; align-items: flex-start; gap: var(--s-3); padding: var(--s-3) var(--s-4); min-height: 76px; border: 1px solid var(--matita-forte); background: var(--carta); text-align: left; cursor: pointer; border-radius: var(--r-grande); }
  .tipo:hover { border-color: var(--inchiostro); box-shadow: 3px 3px 0 var(--matita); }
  .tipo :global(.ico) { margin-top: 2px; }
  .tipo > span { display: grid; gap: 2px; }
  .nome { font-weight: 700; }
  .campi { display: grid; gap: var(--s-4); }
  .gia { margin: 0; padding: 6px 10px; border-radius: var(--r); background: var(--carta-3); }
  .categorie { display: flex; flex-wrap: wrap; gap: 6px; }
  .cat { min-height: 32px; padding: 2px 12px; border: 1px solid var(--matita-forte); border-radius: 999px; background: transparent; font-weight: 600; font-size: var(--t-sm); cursor: pointer; }
  .cat:disabled { opacity: 0.35; cursor: not-allowed; }
  .cat[aria-pressed='true'] { background: var(--inchiostro); color: var(--su-inchiostro); border-color: var(--inchiostro); }
  .riga { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s-4); }
  footer { display: flex; justify-content: space-between; gap: var(--s-3); }
  @keyframes apre { from { opacity: 0; transform: translateY(8px); } }
  @media (max-width: 720px) {
    dialog { margin: auto 0 0; width: 100vw; max-width: 100vw; }
    .foglio { border-width: 1px 0 0; box-shadow: none; border-radius: var(--r-grande) var(--r-grande) 0 0; padding: var(--s-4) var(--s-4) calc(var(--s-5) + env(safe-area-inset-bottom)); }
    .tipi { grid-template-columns: 1fr; }
    .tipo { min-height: 0; }
  }
</style>
