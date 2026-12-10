<script>
  import { gruppiVisibili, membriAl, ragazzo, nomeBreve, puoGestire, creaGruppo, sedutePeriodo, storicoGruppo, tipoGruppo, accessoGruppo, hrefGruppo, TIPI_GRUPPO } from '../lib/dati.svelte.js';
  import { vai } from '../lib/rotta.svelte.js';
  import { oggi, piu, relativa } from '../lib/date.js';
  import { anteprima } from '../lib/testo.js';
  import { conteggio } from '../lib/classe.js';
  import Icona from '../components/Icona.svelte';
  import { serieInCorso } from '../lib/dati.svelte.js';
  import { descrivi } from '../lib/serie.js';
  import Immagine from '../components/Immagine.svelte';
  import FiltroCartelle from '../components/FiltroCartelle.svelte';
  import { notaVeloce, cartelleDi, spostaInCartella, rinominaCartella, annoScolastico } from '../lib/rapido.js';
  import { dati, salva } from '../lib/dati.svelte.js';

  let { modo = 'terapeutico' } = $props();
  const isClasse = $derived(modo === 'classe');
  const O = oggi();
  let archiviati = $state(false);
  const chiaveCartella = $derived(isClasse ? 'psy:classi-cartella' : 'psy:gruppi-cartella');
  let cartella = $state('');
  $effect(() => {
    try { cartella = localStorage.getItem(chiaveCartella) || ''; } catch (e) { cartella = ''; }
  });
  $effect(() => { try { localStorage.setItem(chiaveCartella, cartella); } catch (e) { /* niente */ } });

  const attivi = $derived(gruppiVisibili().filter((g) => tipoGruppo(g) === modo && !!g.archiviato === archiviati));
  const inCartella = (g, c) => (c === '~' ? !String(g.cartella || '').trim() : String(g.cartella || '').trim() === c);
  const elenco = $derived(attivi.filter((g) => !cartella || inCartella(g, cartella)));
  const riservato = (g) => { const a = accessoGruppo(g.id); return !a.tutti && !a.daPrima; };
  const titoloRiserva = (g) => {
    const a = accessoGruppo(g.id);
    if (a?.operatori) return isClasse ? 'Solo operatori (e eventuali tirocinanti scelti)' : 'Solo operatori (e eventuali tirocinanti scelti)';
    return isClasse ? 'Riservata: la vede solo chi hai scelto' : 'Riservato: lo vede solo chi hai scelto';
  };
  const prossima = (g) => sedutePeriodo(O, piu(O, 30)).find((s) => s.gruppoId === g.id);
  const daScrivere = (g) => storicoGruppo(g.id).filter((v) => v.tipo === 'gruppo' && v.stato === 'da-scrivere').length;
  async function nuovo() {
    const g = await creaGruppo({ tipo: modo, nome: isClasse ? 'Nuova classe' : 'Nuovo gruppo', tema: '', obiettivi: '', membri: [] });
    vai((isClasse ? 'classe/' : 'gruppo/') + g.id + '?impostazioni=1');
  }
  const gestisce = $derived(puoGestire());
  const sposta = (ids, c) => spostaInCartella('gruppi', dati.gruppi.filter((g) => ids.includes(g.id)), c);
  // archivia (o riattiva) in un colpo tutti quelli della cartella, per esempio a fine anno
  const azioneCartella = $derived({
    nome: archiviati ? 'Riattiva tutto il contenuto' : 'Archivia tutto il contenuto',
    fai: async (c) => {
      const qui = attivi.filter((g) => inCartella(g, c));
      const cosa = isClasse ? 'classi' : 'gruppi';
      if (!confirm(archiviati ? `Riattivare ${qui.length} ${cosa} della cartella «${c}»?` : `Archiviare ${qui.length} ${cosa} della cartella «${c}»? Lo storico resta; le sedute future spariscono dal calendario. Si possono riattivare da «Archiviati».`)) return;
      for (const g of qui) await salva('gruppi', { ...g, archiviato: !archiviati });
    },
  });
  // l'anno scolastico si mostra sempre per le classi, e per tutti tra gli archiviati
  const conAnno = (g) => isClasse || archiviati;
  let trascinato = $state(null);
</script>

<section class="gruppi">
  <header class="testa">
    <div><p class="eti">{elenco.length} {archiviati ? (isClasse ? 'archiviate' : 'archiviati') : (isClasse ? 'attive' : 'attivi')}</p><h1 class="display">{isClasse ? 'Classi' : 'Gruppi'}</h1></div>
    <div class="comandi">
      <button class="btn nudo piccolo" aria-pressed={archiviati} onclick={() => (archiviati = !archiviati)}>{archiviati ? (isClasse ? 'Attive' : 'Attivi') : (isClasse ? 'Archiviate' : 'Archiviati')}</button>
      {#if puoGestire()}
        <button class="btn pieno" onclick={nuovo}><Icona nome="piu" /> {isClasse ? TIPI_GRUPPO.classe.nuovo : TIPI_GRUPPO.terapeutico.nuovo}</button>
      {/if}
    </div>
  </header>
  {#key modo}
    <FiltroCartelle tipo={isClasse ? 'classi' : 'gruppi'} cartelle={cartelleDi(attivi)} bind:scelta={cartella} conta={(c) => attivi.filter((g) => inCartella(g, c)).length}
      {gestisce} {sposta} rinomina={(v, n) => rinominaCartella('gruppi', v, n, (g) => tipoGruppo(g) === modo)} azione={azioneCartella} />
  {/key}
  <div class="carte">
    {#each elenco as g, i (g.id)}
      {@const p = prossima(g)}
      {@const n = daScrivere(g)}
      {@const mb = membriAl(g, O)}
      <div class="carta-box" class:trascinato={trascinato === g.id} draggable={gestisce ? 'true' : undefined}
        ondragstart={(e) => { e.dataTransfer.setData('application/x-psy', g.id); e.dataTransfer.effectAllowed = 'move'; trascinato = g.id; }}
        ondragend={() => (trascinato = null)}>
      <button type="button" class="nota-rapida" onclick={() => notaVeloce({ gruppoId: g.id })} aria-label={'Scrivi una nota su ' + g.nome} title="Scrivi una nota"><Icona nome="matita" /></button>
      <a class="carta" href={hrefGruppo(g)}>
        {#if g.copertina}<span class="copertina"><Immagine id={g.copertina} forma="foglio" tinta={i % 2 ? 'spot' : 'inchiostro'} seme={g.id} /></span>{/if}
        <span class="numero display" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <span class="eti">{serieInCorso({ gruppoId: g.id }).map((x) => descrivi(x)).join(' · ') || 'senza giorno fisso'}{#if conAnno(g) && annoScolastico(g)}{' · a.s. ' + annoScolastico(g)}{/if}{#if riservato(g)}<span class="ris" title={titoloRiserva(g)}><Icona nome="lucchetto" /></span>{/if}</span>
        <span class="nome display">{g.nome}</span>
        {#if g.tema}<span class="tema mano">{g.tema}</span>{/if}
        {#if g.cartella && !cartella}<span class="in-c sotto"><Icona nome="cartella" />{g.cartella}</span>{/if}
        <span class="membri sotto">
          {#if isClasse}
            {g.alunni?.length ? conteggio(g.alunni) : 'nessun alunno'}{mb.length ? ' · seguiti: ' + mb.map((r) => nomeBreve(ragazzo(r))).join(', ') : ''}
          {:else}
            {mb.map((r) => nomeBreve(ragazzo(r))).join(', ') || 'nessun membro'}
          {/if}
        </span>
        <span class="piede">
          {#if p}<span><span class="eti">Prossima</span> {relativa(p.data)}{p.argomento ? ': ' + anteprima(p.argomento, 50) : ''}</span>{/if}
          {#if n}<span class="spot">{n} da scrivere</span>{/if}
        </span>
      </a>
      </div>
    {:else}
      <p class="sotto">{isClasse ? 'Nessuna classe' : 'Nessun gruppo'} {archiviati ? (isClasse ? 'archiviata' : 'archiviato') : (isClasse ? 'attiva' : 'attivo')}.</p>
    {/each}
  </div>
</section>

<style>
  .gruppi { max-width: 1240px; margin: 0 auto; padding: var(--s-6) var(--s-6) var(--s-8); }
  .testa { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: var(--s-4); margin-bottom: var(--s-5); }
  h1 { font-size: var(--t-xl); line-height: 1; margin-top: 4px; }
  .comandi { display: flex; flex-wrap: wrap; gap: var(--s-3); align-items: center; }
  .ris { display: inline-flex; vertical-align: -2px; margin-left: 6px; }
  .ris :global(.ico) { width: 13px; height: 13px; }
  .carte { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--s-5); }
  .carta {
    position: relative; display: grid; gap: var(--s-2); align-content: start; padding: var(--s-5); text-decoration: none; overflow: hidden;
    background: var(--carta-2); border: 1px solid var(--matita); border-radius: var(--r-grande);
    transition: transform var(--d-breve) var(--e-uscita), box-shadow var(--d-breve) var(--e-uscita);
  }
  .carta:hover { transform: translateY(-2px); box-shadow: var(--ombra); }
  .copertina { display: block; height: 150px; margin: calc(-1 * var(--s-5)) calc(-1 * var(--s-5)) var(--s-2); }
  .copertina + .numero { top: 162px; }
  .numero { position: absolute; right: 14px; top: 2px; font-size: 64px; line-height: 1; color: transparent; -webkit-text-stroke: 1px var(--matita-forte); }
  .carta > .eti { padding-right: 72px; }
  .nome { font-size: var(--t-lg); line-height: 1.05; padding-right: 60px; }
  .tema { font-size: 22px; transform: rotate(-2deg); transform-origin: left; width: max-content; }
  .membri { font-size: var(--t-sm); }
  .piede { display: grid; gap: 4px; margin-top: var(--s-2); padding-top: var(--s-3); border-top: 1px dashed var(--matita); font-size: var(--t-sm); }
  .spot { color: var(--spot-testo); font-weight: 600; }
  @media (max-width: 720px) { .gruppi { padding: var(--s-4) var(--s-4) var(--s-7); } h1 { font-size: var(--t-lg); } .carte { grid-template-columns: 1fr; } }
  .carta-box { position: relative; display: grid; }
  .carta-box > .carta { height: 100%; }
  .carta-box.trascinato { opacity: 0.45; }
  .carta-box[draggable='true'] .carta { -webkit-user-drag: element; }
  .in-c { display: inline-flex; align-items: center; gap: 4px; font-size: var(--t-xs); font-weight: 600; }
  .in-c :global(.ico) { width: 12px; height: 12px; }
  .nota-rapida { position: absolute; top: 10px; right: 10px; z-index: 2; display: grid; place-items: center; width: 40px; height: 40px; border: 1px solid var(--matita-forte); border-radius: 999px; background: var(--carta); color: var(--inchiostro); cursor: pointer; }
  .nota-rapida:hover { background: var(--inchiostro); color: var(--su-inchiostro); }
</style>
