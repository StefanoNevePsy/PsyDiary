<script>
  import { oraTesto } from '../lib/orario.js';
  // Il calendario come un taccuino: una riga per giorno, biglietti per le sedute.
  // Su schermi larghi il foglio della seduta si apre accanto.
  import { onMount } from 'svelte';
  import { rotta, vai } from '../lib/rotta.svelte.js';
  import { sedutePeriodo, titoloSeduta, statoSeduta, TIPI, etichettaSeduta, partecipantiSeduta, presente, dati } from '../lib/dati.svelte.js';
  import { azioneUnitaA3PerSeduta } from '../lib/a3/link.js';
  import {
    oggi, piu, lunedi, primoDelMese, meseDopo, numeroSettimana, numeroGiorno, nomeGiornoBreve, nomeGiorno, nomeMese, anno, breve, giornoSettimana, fineOra, daIso,
  } from '../lib/date.js';
  import { anteprima, daFare } from '../lib/testo.js';
  import { apriCrea } from '../lib/ui.svelte.js';
  import Cerchio from '../components/Cerchio.svelte';
  import Foglio from '../components/Foglio.svelte';
  import Icona from '../components/Icona.svelte';
  import Immagine from '../components/Immagine.svelte';
  import { gruppo as gruppoDi, ragazzo as ragazzoDi, serieDiSeduta } from '../lib/dati.svelte.js';
  import Agenda from '../components/Agenda.svelte';
  import { spazi, durata as durataLeggibile } from '../lib/agenda.js';

  const vista = $derived(rotta.parti[1] === 'mese' ? 'mese' : 'settimana');
  const base = $derived(/^\d{4}-\d{2}-\d{2}$/.test(rotta.parti[2] || '') ? rotta.parti[2] : oggi());
  const O = oggi();

  // settimana
  const lun = $derived(lunedi(base));
  const giorni = $derived(Array.from({ length: 7 }, (_, i) => piu(lun, i)));
  const sedute = $derived(sedutePeriodo(lun, piu(lun, 6)));
  const perGiorno = $derived(Object.fromEntries(giorni.map((d) => [d, sedute.filter((s) => s.data === d)])));
  const visibili = $derived(giorni.filter((d) => giornoSettimana(d) < 6 || perGiorno[d].length || d === O));

  // mese
  const primo = $derived(primoDelMese(base));
  const celle = $derived.by(() => {
    const inizio = lunedi(primo);
    const fine = piu(meseDopo(primo, 1), -1);
    const out = [];
    for (let d = inizio; d <= fine || giornoSettimana(d) !== 1; d = piu(d, 1)) out.push(d);
    return out;
  });
  const seduteMese = $derived(vista === 'mese' ? sedutePeriodo(celle[0], celle[celle.length - 1]) : []);

  const titolo = $derived.by(() => {
    if (vista === 'mese') return `${nomeMese(primo)} ${anno(primo)}`;
    const fine = piu(lun, 6);
    return daIso(lun).getMonth() === daIso(fine).getMonth() ? `${numeroGiorno(lun)}–${numeroGiorno(fine)} ${nomeMese(fine)}` : `${breve(lun)} – ${breve(fine)}`;
  });
  function sposta(n) { vai(`calendario/${vista}/${vista === 'mese' ? meseDopo(primo, n) : piu(lun, 7 * n)}`); }

  // settimana come agenda (ore in verticale) o come elenco di biglietti;
  // sul telefono sempre elenco, con gli spazi liberi tra una seduta e l'altra
  let ampio = $state(true);
  let forma = $state((() => { try { return localStorage.getItem('psy:cal-forma') || 'agenda'; } catch (e) { return 'agenda'; } })());
  function scegliForma(f) {
    forma = f;
    try { localStorage.setItem('psy:cal-forma', f); } catch (e) { /* niente */ }
    if (vista !== 'settimana') vai(`calendario/settimana/${base}`);
  }
  const agenda = $derived(forma === 'agenda' && ampio);
  onMount(() => {
    const mq = matchMedia('(min-width: 760px)');
    const f = () => (ampio = mq.matches);
    f(); mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  });

  // accesso rapido: prossima seduta di oggi e resoconti da scrivere (ultimi 14 giorni)
  const oggiSedute = $derived(sedutePeriodo(O, O));
  const prossimaOggi = $derived(oggiSedute.find((s) => statoSeduta(s) !== 'scritta') || oggiSedute[0] || null);
  const recenti = $derived(sedutePeriodo(piu(O, -14), O));
  const daScrivere = $derived(recenti.filter((s) => statoSeduta(s) === 'da-scrivere').reverse());

  // foglio a cassetto da destra su schermi larghi (il calendario sotto resta sempre al 100%)
  let largo = $state(false);
  let sel = $state(null);
  let chiave = $state(0);
  onMount(() => {
    const mq = matchMedia('(min-width: 960px)');
    const f = () => (largo = mq.matches);
    f(); mq.addEventListener('change', f);
    const esc = (e) => { if (e.key === 'Escape' && sel) sel = null; };
    window.addEventListener('keydown', esc);
    return () => { mq.removeEventListener('change', f); window.removeEventListener('keydown', esc); };
  });
  const selezionata = $derived(sel ? sedute.find((s) => s.id === sel) || recenti.find((s) => s.id === sel) || null : null);
  const indiceSel = $derived(selezionata ? sedute.findIndex((s) => s.id === selezionata.id) : -1);
  const precSel = $derived(indiceSel > 0 ? sedute[indiceSel - 1] : null);
  const succSel = $derived(indiceSel >= 0 && indiceSel < sedute.length - 1 ? sedute[indiceSel + 1] : null);

  function apri(e, s) {
    if (!largo) return; // su telefono e tablet si va alla pagina della seduta
    e?.preventDefault();
    if (sel === s.id) { sel = null; return; }
    sel = s.id; chiave++;
  }
  function apriDiretta(s) {
    if (!largo) { vai('seduta/' + encodeURIComponent(s.id)); return; }
    sel = s.id; chiave++;
  }
  function chiudiFoglio() { sel = null; }

  const miniatura = (s) => (s.tipo === 'gruppo' ? gruppoDi(s.gruppoId)?.copertina : ragazzoDi(s.ragazzoId)?.foto) || null;
  const segno = (s) => ({ 'da-scrivere': 'da scrivere', oggi: 'oggi' })[statoSeduta(s)] || '';
  const piano = (s) => {
    const f = daFare(s.argomento);
    return f.length ? f.slice(0, 2).join(' · ') + (f.length > 2 ? ' …' : '') : anteprima(s.argomento, 90);
  };
  const assenti = (s) => s.tipo === 'gruppo' ? partecipantiSeduta(s).filter((r) => !presente(s, r)).length : 0;
  const a3Di = (s) => azioneUnitaA3PerSeduta(s, { gruppo: gruppoDi, ragazzo: ragazzoDi, sedute: dati.sedute });
</script>

<section class="cal">
  <header class="testa">
    <div>
      <p class="eti">{vista === 'mese' ? 'Mese' : `Settimana ${numeroSettimana(lun)} · ${anno(lun)}`}</p>
      <h1 class="display">{titolo}</h1>
    </div>
    <div class="comandi">
      <div class="gruppo-btn">
        <button class="btn nudo" onclick={() => sposta(-1)} aria-label={vista === 'mese' ? 'Mese precedente' : 'Settimana precedente'}><Icona nome="sinistra" /></button>
        <a class="btn" href={`#/calendario/${vista}/${O}`}>Oggi</a>
        <button class="btn nudo" onclick={() => sposta(1)} aria-label={vista === 'mese' ? 'Mese successivo' : 'Settimana successiva'}><Icona nome="destra" /></button>
      </div>
      {#if ampio}
        <div class="vista" role="group" aria-label="Vista del calendario">
          <button type="button" aria-pressed={vista === 'settimana' && forma === 'agenda'} onclick={() => scegliForma('agenda')} title="Settimana a ore: ordine, durate e spazi liberi">Orario</button>
          <button type="button" aria-pressed={vista === 'settimana' && forma === 'elenco'} onclick={() => scegliForma('elenco')} title="Una riga per giorno, con la preparazione di ogni seduta">Elenco</button>
          <a href={`#/calendario/mese/${base}`} aria-current={vista === 'mese' ? 'true' : undefined}>Mese</a>
        </div>
      {:else}
        <div class="vista" role="group" aria-label="Vista">
          <a href={`#/calendario/settimana/${base}`} aria-current={vista === 'settimana' ? 'true' : undefined}>Settimana</a>
          <a href={`#/calendario/mese/${base}`} aria-current={vista === 'mese' ? 'true' : undefined}>Mese</a>
        </div>
      {/if}
    </div>
  </header>

  {#if prossimaOggi || daScrivere.length}
    <div class="striscia-rapida no-stampa">
      {#if prossimaOggi}
        {@const a3Oggi = a3Di(prossimaOggi)}
        <button type="button" class="rapida-voce" onclick={() => apriDiretta(prossimaOggi)}>
          <span class="pallino" aria-hidden="true"></span>
          <span>Oggi: <strong>{titoloSeduta(prossimaOggi)}</strong> ({oraTesto(prossimaOggi.ora)})</span>
          <Icona nome="freccia" />
        </button>
        {#if a3Oggi}
          <a class="rapida-a3" href={a3Oggi.href} title={'Apri in aula: ' + a3Oggi.titolo}>
            <Icona nome="laboratorio" />
            <span>Apri in aula{a3Oggi.codice ? ' · ' + a3Oggi.codice : ''}</span>
          </a>
        {/if}
      {/if}
      {#if prossimaOggi && daScrivere.length}
        <span class="sep" aria-hidden="true">·</span>
      {/if}
      {#if daScrivere.length}
        <button type="button" class="rapida-voce da-scrivere" onclick={() => apriDiretta(daScrivere[0])}>
          <span><strong>{daScrivere.length} {daScrivere.length === 1 ? 'resoconto da scrivere' : 'resoconti da scrivere'}</strong> ({titoloSeduta(daScrivere[0])})</span>
          <Icona nome="freccia" />
        </button>
      {/if}
    </div>
  {/if}

  {#if vista === 'settimana'}
    <div class="corpo">
      {#if agenda}
        <Agenda giorni={visibili} {perGiorno} oggi={O} scelta={largo ? sel : null} {apri} {segno} {piano} {a3Di} />
      {:else}
      <ol class="giorni">
        {#each visibili as d (d)}
          <li class="giorno" class:oggi={d === O} class:passato={d < O}>
            <div class="data">
              <span class="num display">{numeroGiorno(d)}{#if d === O}<Cerchio seme={numeroGiorno(d)} />{/if}</span>
              <span class="eti">{nomeGiorno(d)}</span>
            </div>
            <div class="biglietti">
              {#each perGiorno[d] as s, i (s.id)}
                {@const st = statoSeduta(s)}
                {@const sp = i ? spazi(perGiorno[d])[i - 1] : null}
                {@const a3 = (d >= O || s.programma) ? a3Di(s) : null}
                {#if sp && sp.minuti !== 0}<span class="spazio" class:sovrapposte={sp.minuti < 0}>{sp.minuti > 0 ? durataLeggibile(sp.minuti) + ' liberi' : 'si sovrappone di ' + durataLeggibile(sp.minuti)}</span>{/if}
                <div class="biglietto-wrap" class:con-a3={!!a3}>
                  <a class="biglietto tipo-{s.tipo} stato-{st}" class:scelto={largo && sel === s.id}
                    href={'#/seduta/' + encodeURIComponent(s.id)} onclick={(e) => apri(e, s)} aria-current={largo && sel === s.id ? 'true' : undefined}>
                    <span class="ora">{oraTesto(s.ora)}<span class="fine">–{oraTesto(fineOra(s.ora, s.durata))}</span></span>
                    <span class="tit">
                      <span class="nome display">{titoloSeduta(s)}</span>
                      <span class="eti tipo">{#if s.serieId || serieDiSeduta(s)}<span class="giro-mini" title="Appuntamento fisso">↻ </span>{/if}{etichettaSeduta(s).breve}{assenti(s) ? ` · ${assenti(s)} assent${assenti(s) > 1 ? 'i' : 'e'}` : ''}</span>
                    </span>
                    {#if s.argomento}<span class="piano">{piano(s)}</span>{:else if st === 'futura'}<span class="piano vuoto">nessuna preparazione ancora</span>{/if}
                    {#if segno(s)}<span class="mano segno">{segno(s)}</span>{/if}
                    {#if miniatura(s)}<span class="mini"><Immagine id={miniatura(s)} forma={s.tipo === 'gruppo' ? 'foglio' : 'tondo'} seme={s.gruppoId || s.ragazzoId} piccola colori={false} /></span>{/if}
                  </a>
                  {#if a3}
                    <a class="biglietto-a3" href={a3.href} title={'Apri in aula: ' + a3.titolo}>
                      <Icona nome="laboratorio" />
                      <span>Apri in aula{a3.codice ? ' · ' + a3.codice : ''}</span>
                    </a>
                  {/if}
                </div>
              {:else}
                <span class="niente">—</span>
              {/each}
            </div>
            <button class="aggiungi" onclick={() => apriCrea({ data: d })} aria-label={'Aggiungi il ' + nomeGiorno(d) + ' ' + numeroGiorno(d)} title="Aggiungi una seduta o una nota"><Icona nome="piu" /></button>
          </li>
        {/each}
      </ol>
      {/if}
    </div>
  {:else}
    <div class="mese" role="grid" aria-label={titolo}>
      {#each ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'] as g (g)}<div class="eti intesta" role="columnheader">{g}</div>{/each}
      {#each celle as d (d)}
        {@const qui = seduteMese.filter((s) => s.data === d)}
        <div class="cella" class:fuori={d.slice(0, 7) !== primo.slice(0, 7)} class:oggi={d === O} role="gridcell">
          <a class="n display" href={`#/calendario/settimana/${d}`} aria-label={'Settimana del ' + numeroGiorno(d) + ' ' + nomeMese(d)}>{numeroGiorno(d)}{#if d === O}<Cerchio seme={3} />{/if}</a>
          {#each qui.slice(0, 3) as s (s.id)}
            <a class="riga stato-{statoSeduta(s)} tipo-{s.tipo}" href={'#/seduta/' + encodeURIComponent(s.id)} onclick={(e) => apri(e, s)}><span class="o">{oraTesto(s.ora)}</span> {titoloSeduta(s)}</a>
          {/each}
          {#if qui.length > 3}<a class="altre" href={`#/calendario/settimana/${d}`}>+{qui.length - 3}</a>{/if}
        </div>
      {/each}
    </div>
  {/if}
</section>

{#if largo && selezionata}
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="cassetto-sfondo no-stampa" onclick={chiudiFoglio}></div>
  <aside class="cassetto no-stampa" aria-label="Foglio della seduta selezionata">
    {#key chiave}
      <Foglio
        s={selezionata}
        chiudi={chiudiFoglio}
        prec={precSel}
        succ={succSel}
        apriAltra={(x) => { sel = x.id; chiave++; }}
        alCambioId={(id, via) => { if (via) sel = null; else sel = id; }}
      />
    {/key}
  </aside>
{/if}

<style>
  .cal { padding: var(--s-6) var(--s-6) var(--s-8); max-width: 1280px; margin: 0 auto; }
  .testa { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: var(--s-4); margin-bottom: var(--s-4); }
  h1 { font-size: var(--t-xl); line-height: 1; margin-top: 4px; }
  .comandi { display: flex; gap: var(--s-3); align-items: center; flex-wrap: wrap; }
  .gruppo-btn { display: flex; align-items: center; gap: 2px; }
  .vista { display: flex; padding: 3px; gap: 2px; border: 1px solid var(--matita-forte); border-radius: 999px; }
  .vista a { border-radius: 999px; padding: 5px 14px; text-decoration: none; font-weight: 600; font-size: var(--t-sm); color: var(--inchiostro-2); }
  .vista a[aria-current], .vista button[aria-pressed='true'] { background: var(--inchiostro); color: var(--su-inchiostro); }
  .vista button { border: 0; background: none; cursor: pointer; font: inherit; border-radius: 999px; padding: 5px 14px; font-weight: 600; font-size: var(--t-sm); color: var(--inchiostro-2); }

  .striscia-rapida {
    display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-2) var(--s-3);
    padding: 8px 14px; margin-bottom: var(--s-4);
    background: var(--carta-2); border: 1px solid var(--matita); border-radius: var(--r);
    font-size: var(--t-sm);
  }
  .rapida-voce {
    display: inline-flex; align-items: center; gap: 7px; border: 0; background: none; padding: 2px 0;
    cursor: pointer; color: var(--inchiostro); text-align: left;
  }
  .rapida-voce:hover { text-decoration: underline; text-decoration-color: var(--spot); text-underline-offset: 3px; }
  .rapida-voce.da-scrivere { color: var(--spot-testo); }
  .rapida-voce :global(.ico) { width: 14px; height: 14px; opacity: 0.75; }
  .pallino { width: 8px; height: 8px; border-radius: 50%; background: var(--spot); flex: none; }
  .rapida-a3 {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 3px 10px; border-radius: 999px;
    background: var(--spot-tenue); border: 1px solid color-mix(in oklch, var(--spot) 45%, transparent);
    color: var(--spot-testo); font-size: var(--t-xs); font-weight: 700; text-decoration: none;
  }
  .rapida-a3:hover { background: var(--spot); color: oklch(0.99 0.005 82); }
  .rapida-a3 :global(.ico) { width: 13px; height: 13px; }
  .sep { color: var(--matita-forte); }

  .spazio { align-self: center; font-size: 11.5px; font-style: italic; color: var(--inchiostro-3); white-space: nowrap; }
  .spazio.sovrapposte { color: var(--spot-testo); font-style: normal; font-weight: 600; }

  .corpo { display: block; }

  /* foglio a cassetto laterale: il calendario sotto non si schiaccia mai */
  .cassetto-sfondo {
    position: fixed; inset: 0; top: var(--barra); z-index: 540;
    background: color-mix(in oklch, var(--inchiostro) 22%, transparent);
    animation: sfuma var(--d-breve) var(--e-uscita);
  }
  .cassetto {
    position: fixed; top: var(--barra); right: 0; bottom: 0; z-index: 550;
    width: min(600px, calc(100vw - 32px));
    padding: var(--s-3); overflow-y: auto; overscroll-behavior: contain;
    animation: entra var(--d-media) var(--e-uscita);
  }
  @keyframes sfuma { from { opacity: 0; } }
  @keyframes entra { from { opacity: 0; transform: translateX(24px); } }

  .giorni { list-style: none; margin: 0; padding: 0; }
  .giorno { display: grid; grid-template-columns: 110px 1fr auto; gap: var(--s-4); padding: var(--s-4) 0; border-top: 1px solid var(--matita); position: relative; }
  .giorno:last-child { border-bottom: 1px solid var(--matita); }
  .data { display: grid; align-content: start; gap: 2px; }
  .num { position: relative; font-size: 44px; line-height: 0.9; width: max-content; }
  .num :global(.cerchio) { left: -16px; top: -12px; width: 78px; height: 64px; }
  .passato .num { color: var(--inchiostro-2); }
  .oggi .eti { color: var(--spot-testo); }

  .biglietti { display: flex; flex-wrap: wrap; gap: var(--s-3); align-items: stretch; min-height: 44px; }
  .biglietto-wrap { position: relative; display: flex; width: min(100%, 330px); }
  .biglietto {
    position: relative; display: grid; grid-template-columns: auto 1fr; gap: 2px var(--s-3); align-content: start;
    width: 100%; padding: 10px 14px 12px; text-decoration: none;
    background: var(--carta-2); border: 1px solid var(--matita); border-left: 3px solid var(--inchiostro); border-radius: var(--r-piccolo) var(--r-grande) var(--r-grande) var(--r-piccolo);
    transition: transform var(--d-breve) var(--e-uscita), box-shadow var(--d-breve) var(--e-uscita);
  }
  .biglietto-wrap.con-a3 .biglietto { padding-bottom: 36px; }
  .biglietto-a3 {
    position: absolute; right: 10px; bottom: 8px; z-index: 2;
    display: inline-flex; align-items: center; gap: 5px;
    padding: 3px 10px; border-radius: 999px;
    background: var(--spot-tenue); border: 1px solid color-mix(in oklch, var(--spot) 45%, transparent);
    color: var(--spot-testo); font-size: 11.5px; font-weight: 700; text-decoration: none;
  }
  .biglietto-a3:hover { background: var(--spot); color: oklch(0.99 0.005 82); }
  .biglietto-a3 :global(.ico) { width: 13px; height: 13px; }
  .biglietto:hover { transform: translateY(-1px); box-shadow: var(--ombra); }
  .tipo-individuale { border-left-style: dashed; }
  .tipo-genitori { border-left: 3px double var(--inchiostro); }
  .stato-da-scrivere, .stato-oggi { border-left-color: var(--spot); }
  .biglietto.scelto { background: var(--carta); box-shadow: var(--ombra); }
  /* nastro adesivo sul biglietto aperto */
  .biglietto.scelto::before {
    content: ''; position: absolute; top: -9px; left: 50%; width: 64px; height: 18px; transform: translateX(-50%) rotate(-3deg);
    background: var(--spot-retino); opacity: 0.7;
    mask: radial-gradient(circle, #000 1.1px, transparent 1.3px) 0 0 / 4px 4px;
  }
  .ora { font-weight: 700; font-variant-numeric: tabular-nums; font-size: var(--t-sm); padding-top: 3px; }
  .fine { font-weight: 400; color: var(--inchiostro-2); }
  .tit { display: grid; }
  .biglietto:has(.mini) .tit { padding-right: 44px; }
  .mini { position: absolute; right: 10px; top: 10px; width: 40px; height: 40px; }
  .biglietto:has(.segno) { padding-bottom: 22px; }
  .tipo-conoscenza { border-left-style: dotted; }
  .nome { font-size: 19px; line-height: 1.15; }
  .tipo { font-size: 10.5px; }
  .piano { grid-column: 2; font-size: var(--t-sm); color: var(--inchiostro-2); line-height: 1.4; margin-top: 4px; }
  .piano.vuoto { font-style: italic; color: var(--inchiostro-3); }
  .segno { position: absolute; left: 14px; bottom: 4px; font-size: 18px; transform: rotate(-4deg); }
  .niente { color: var(--inchiostro-3); padding-top: 10px; }
  .aggiungi {
    align-self: start; margin-top: 4px; width: 36px; height: 36px; display: grid; place-items: center; border: 1px dashed var(--matita-forte);
    background: transparent; border-radius: 50%; color: var(--inchiostro-2); cursor: pointer; opacity: 0.35; transition: opacity var(--d-breve);
  }
  .giro-mini { letter-spacing: 0; }
  .giorno:hover .aggiungi, .aggiungi:focus-visible { opacity: 1; }

  .mese { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); border-left: 1px solid var(--matita); border-top: 1px solid var(--matita); border-radius: var(--r-grande); overflow: hidden; }
  .intesta { padding: 6px 8px; border-right: 1px solid var(--matita); border-bottom: 1px solid var(--matita); }
  .cella { min-height: 118px; padding: 6px 8px; border-right: 1px solid var(--matita); border-bottom: 1px solid var(--matita); display: grid; align-content: start; gap: 3px; min-width: 0; }
  .cella.fuori { background: var(--carta-2); }
  .cella.fuori .n { color: var(--inchiostro-3); }
  .n { position: relative; font-size: 22px; text-decoration: none; width: max-content; }
  .n :global(.cerchio) { left: -12px; top: -8px; width: 50px; height: 40px; }
  .riga { border-radius: 0 var(--r-piccolo) var(--r-piccolo) 0; font-size: 12.5px; text-decoration: none; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-left: 6px; border-left: 2px solid var(--inchiostro); line-height: 1.5; }
  .riga.tipo-individuale { border-left-style: dotted; }
  .riga.stato-da-scrivere, .riga.stato-oggi { border-left-color: var(--spot); }
  .riga:hover { background: var(--carta-3); }
  .o { font-weight: 700; font-variant-numeric: tabular-nums; }
  .altre { font-size: 12px; font-weight: 600; color: var(--spot-testo); text-decoration: none; }

  @media (max-width: 720px) {
    .cal { padding: var(--s-4) var(--s-4) var(--s-7); }
    h1 { font-size: var(--t-lg); }
    .comandi { width: 100%; justify-content: space-between; }
    .giorno { grid-template-columns: 1fr; gap: var(--s-2); padding: var(--s-3) 0 var(--s-4); }
    .data { display: flex; align-items: baseline; gap: var(--s-2); }
    .num { font-size: 30px; }
    .num :global(.cerchio) { left: -12px; top: -10px; width: 58px; height: 50px; }
    .biglietto-wrap { width: 100%; }
    .aggiungi { position: absolute; right: 0; top: var(--s-2); width: 34px; height: 34px; opacity: 0.8; }
    .cella { min-height: 64px; padding: 4px; }
    .riga { font-size: 0; padding: 0; height: 5px; border-left: 0; background: var(--inchiostro); }
    .riga.stato-da-scrivere, .riga.stato-oggi { background: var(--spot); }
    .n { font-size: 17px; }
    .altre { font-size: 11px; }
  }
</style>
