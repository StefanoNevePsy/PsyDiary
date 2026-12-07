<script>
  // Importatore 100% locale dal file Archivio_Protocollo_A3.json di Taccuino A3:
  // legge i profili solo nel browser senza inviare nulla all'esterno, permette
  // di salvare modelli per fascia d'età in Percorsi e materiali e di allineare
  // l'ordine e le tappe svolte sui gruppi reali di PsyDiary.
  import { dati, gruppiVisibili, salva } from '../../lib/dati.svelte.js';
  import { oggi } from '../../lib/date.js';
  import { eCatalogoA3 } from '../../lib/a3/meta.js';
  import {
    leggiArchivioA3,
    creaModelloA3DaProfilo,
    applicaProfiloA3SuAssegnazione,
  } from '../../lib/a3/importa.js';
  import Scelta from '../Scelta.svelte';
  import Icona from '../Icona.svelte';

  let { aperto = false, onChiudi } = $props();

  let dlg = $state(null);
  let profili = $state([]);
  let destinazioni = $state({}); // { [profiloId]: 'ignora' | 'modello' | 'gruppo:<gid>' }
  let nomiModelli = $state({});
  let importaAvanzamento = $state(true);
  let errore = $state('');
  let esito = $state('');
  let salvando = $state(false);
  let nomeFile = $state('');

  $effect(() => {
    if (!dlg) return;
    if (aperto && !dlg.open) {
      errore = '';
      esito = '';
      dlg.showModal();
    } else if (!aperto && dlg.open) {
      dlg.close();
    }
  });

  const gruppi = $derived(gruppiVisibili());

  const opzioniDestinazione = $derived([
    { valore: 'ignora', etichetta: 'Ignora questo profilo' },
    { valore: 'modello', etichetta: 'Salva come modello standard in Percorsi e materiali' },
    ...gruppi.map((g) => ({
      valore: 'gruppo:' + g.id,
      etichetta: `Allinea gruppo reale: ${g.nome}${g.tipo === 'classe' ? ' (classe)' : ''}`,
    })),
  ]);

  function fasciaTesto(f) {
    if (f === '11-13') return '11–13 anni';
    if (f === '14-16') return '14–16 anni';
    return 'Tutte le età';
  }

  function suggerisciDestinazione(p) {
    const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
    const np = norm(p.nome);
    const match = gruppi.find((g) => {
      const ng = norm(g.nome);
      return ng && (ng === np || np.includes(ng) || ng.includes(np));
    });
    if (match) return 'gruppo:' + match.id;
    if (p.giaFatte.length === 0 && (p.fascia === '11-13' || p.fascia === '14-16')) return 'modello';
    return 'ignora';
  }

  async function scegliFile(e) {
    const file = e.currentTarget.files?.[0];
    if (!file) return;
    errore = '';
    esito = '';
    nomeFile = file.name;
    try {
      const testo = await file.text();
      const letti = leggiArchivioA3(testo);
      if (!letti.length) throw new Error('Nessun profilo trovato nel file.');
      profili = letti;
      const d = {};
      const n = {};
      for (const p of letti) {
        d[p.id] = suggerisciDestinazione(p);
        const fTit = p.fascia && p.fascia !== 'tutte' ? ` (${p.fascia} anni)` : '';
        n[p.id] = `${p.nome}${p.nome.includes(p.fascia) ? '' : fTit}`;
      }
      destinazioni = d;
      nomiModelli = n;
    } catch (err) {
      profili = [];
      errore = err?.message || 'Impossibile leggere il file selezionato.';
    }
  }

  const azioniSelezionate = $derived(
    profili.filter((p) => destinazioni[p.id] && destinazioni[p.id] !== 'ignora').length
  );

  async function applicaImportazione() {
    if (!azioniSelezionate || salvando) return;
    salvando = true;
    errore = '';
    let nModelli = 0;
    let nGruppi = 0;
    try {
      const oggiIso = oggi();
      const gruppiModificati = new Map();
      for (const p of profili) {
        const dest = destinazioni[p.id];
        if (!dest || dest === 'ignora') continue;
        if (dest === 'modello') {
          const mod = creaModelloA3DaProfilo(p, nomiModelli[p.id]);
          await salva('programmi', mod);
          nModelli += 1;
        } else if (dest.startsWith('gruppo:')) {
          const gid = dest.slice(7);
          const g = gruppiModificati.get(gid) || $state.snapshot(dati.gruppi.find((x) => x.id === gid));
          if (!g) continue;
          const progs = [...(g.programmi || [])];
          const idx = progs.findIndex((a) => !a.chiusa && eCatalogoA3(a));
          const nuovaAs = applicaProfiloA3SuAssegnazione(idx >= 0 ? progs[idx] : null, p, oggiIso, {
            importaAvanzamento,
          });
          if (idx >= 0) progs[idx] = nuovaAs;
          else progs.push(nuovaAs);
          gruppiModificati.set(gid, { ...g, programmi: progs });
        }
      }
      for (const g of gruppiModificati.values()) {
        await salva('gruppi', g);
        nGruppi += 1;
      }
      esito = `Importazione completata: ${nModelli} modell${nModelli === 1 ? 'o salvato' : 'i salvati'}, ${nGruppi} grupp${nGruppi === 1 ? 'o allineato' : 'i allineati'}.`;
    } catch (err) {
      errore = err?.message || 'Errore durante il salvataggio.';
    } finally {
      salvando = false;
    }
  }
</script>

<dialog
  bind:this={dlg}
  class="imp-dlg no-stampa"
  aria-labelledby="imp-a3-titolo"
  oncancel={(e) => { e.preventDefault(); onChiudi?.(); }}
>
  <header class="imp-testa">
    <div>
      <p class="eti">Importazione locale (nessun dato inviato)</p>
      <h2 id="imp-a3-titolo" class="display">Importa da Taccuino A3 (.json)</h2>
    </div>
    <button type="button" class="btn nudo piccolo" onclick={() => onChiudi?.()} aria-label="Chiudi">
      <Icona nome="chiudi" />
    </button>
  </header>

  <div class="imp-corpo">
    <p class="sotto piccolo">
      Seleziona il file <code>Archivio_Protocollo_A3.json</code> salvato da Taccuino A3. Puoi salvare i profili per fascia d’età come <strong>modelli riutilizzabili</strong> in Percorsi e materiali e allineare <strong>ordine delle unità, già svolte e saltate</strong> sui tuoi gruppi reali di PsyDiary (i nomi dei ragazzi di Taccuino A3 vengono ignorati).
    </p>

    <label class="imp-file">
      <input type="file" accept=".json,application/json" onchange={scegliFile} />
      <span class="btn"><Icona nome="documento" /> {nomeFile ? `File: ${nomeFile}` : 'Scegli Archivio_Protocollo_A3.json…'}</span>
    </label>

    {#if errore}<p class="imp-errore" role="alert">{errore}</p>{/if}
    {#if esito}<p class="imp-esito" role="status">{esito}</p>{/if}

    {#if profili.length}
      <label class="piccolo imp-opz">
        <input type="checkbox" bind:checked={importaAvanzamento} />
        Importa anche le unità già completate e saltate quando allinei un gruppo reale
      </label>

      <ul class="imp-lista">
        {#each profili as p (p.id)}
          <li class="imp-voce">
            <div class="imp-voce-info">
              <div class="imp-voce-meta">
                <strong>{p.nome}</strong>
                <span class="imp-badge">{fasciaTesto(p.fascia)}</span>
                {#if p.usaSequenzaLibera}<span class="imp-badge imp-spot">sequenza libera</span>{/if}
              </div>
              <p class="sotto piccolo">
                {p.giaFatte.length} completate · {p.saltate.length} saltate
                {#if p.prossimaId} · prossima: <code>{p.prossimaId}</code>{/if}
              </p>
            </div>
            <div class="imp-voce-dest">
              <Scelta
                bind:value={destinazioni[p.id]}
                etichetta={`Destinazione per ${p.nome}`}
                opzioni={opzioniDestinazione}
              />
              {#if destinazioni[p.id] === 'modello'}
                <label class="campo">
                  <span>Nome del modello in biblioteca</span>
                  <input class="input" bind:value={nomiModelli[p.id]} />
                </label>
              {/if}
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </div>

  <footer class="imp-piede">
    <button type="button" class="btn nudo" onclick={() => onChiudi?.()}>Chiudi</button>
    {#if profili.length}
      <button
        type="button"
        class="btn pieno"
        disabled={!azioniSelezionate || salvando}
        onclick={applicaImportazione}
      >
        {salvando ? 'Salvataggio…' : `Applica (${azioniSelezionate})`}
      </button>
    {/if}
  </footer>
</dialog>

<style>
  .imp-dlg {
    width: min(95vw, 760px);
    max-height: 90dvh;
    padding: 0;
    border: 1.5px solid var(--matita-forte);
    border-radius: var(--r-grande);
    background: var(--carta);
    color: var(--inchiostro);
  }
  .imp-dlg::backdrop { background: oklch(0.16 0.02 265 / 0.6); }
  .imp-dlg[open] { display: grid; grid-template-rows: auto 1fr auto; }
  .imp-testa {
    display: flex; align-items: flex-start; justify-content: space-between; gap: var(--s-3);
    padding: var(--s-4) var(--s-5); border-bottom: 1px solid var(--matita); background: var(--carta-2);
  }
  .imp-testa h2 { font-size: var(--t-lg); line-height: 1.1; margin-top: 2px; }
  .imp-corpo { overflow: auto; padding: var(--s-4) var(--s-5); display: grid; gap: var(--s-3); align-content: start; }
  .imp-file { display: inline-flex; cursor: pointer; width: fit-content; }
  .imp-file input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
  .imp-opz { display: flex; align-items: center; gap: 8px; cursor: pointer; }
  .imp-opz input { accent-color: var(--spot); }
  .imp-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--s-3); }
  .imp-voce {
    display: grid; gap: var(--s-2); padding: var(--s-3);
    border: 1px solid var(--matita); border-radius: var(--r); background: var(--carta-2);
  }
  .imp-voce-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .imp-badge {
    font-size: 11px; font-weight: 700; padding: 1px 8px; border-radius: 999px;
    border: 1px solid var(--matita-forte); background: var(--carta);
  }
  .imp-spot { border-color: var(--spot); color: var(--spot-testo); background: var(--spot-tenue); }
  .imp-voce-dest { display: grid; gap: var(--s-2); }
  .imp-errore { color: var(--g-rosso, var(--spot-testo)); font-weight: 600; margin: 0; }
  .imp-esito { color: var(--g-verde, var(--spot-testo)); font-weight: 600; margin: 0; }
  .imp-piede {
    display: flex; justify-content: flex-end; gap: var(--s-2);
    padding: var(--s-3) var(--s-5); border-top: 1px solid var(--matita); background: var(--carta-2);
  }
</style>
