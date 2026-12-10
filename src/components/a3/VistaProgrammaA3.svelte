<script>
  import './a3.css';
  import { untrack } from 'svelte';
  import { dati, gruppiVisibili, ragazziVisibili, puoGestire, salva, elimina, nomeCompleto, hrefGruppo, gruppo, tipoGruppo } from '../../lib/dati.svelte.js';
  import { vai } from '../../lib/rotta.svelte.js';
  import { oggi } from '../../lib/date.js';
  import { assegna, unitaInOrdine } from '../../lib/programmi.js';
  import { CATALOGO_A3_META, ID_A3, eCatalogoA3 } from '../../lib/a3/meta.js';
  import { caricaCatalogoA3, caricaLaboratoriA3 } from '../../lib/a3/loader.js';
  import { T } from '../../lib/parole.svelte.js';
  import VistaUnitaA3 from './VistaUnitaA3.svelte';
  import HubLaboratoriA3 from './laboratori/HubLaboratoriA3.svelte';
  import StrumentiRapidiA3 from './StrumentiRapidiA3.svelte';
  import MiniaturaModuloA3 from './MiniaturaModuloA3.svelte';
  import ImportaArchivioA3Dialog from './ImportaArchivioA3Dialog.svelte';
  import Condivisione from '../Condivisione.svelte';
  import Icona from '../Icona.svelte';
  import Scelta from '../Scelta.svelte';

  let { programma = CATALOGO_A3_META, query = {} } = $props();
  const modelloSalvato = $derived(programma && programma.id !== ID_A3);

  let tab = $state(untrack(() => (['percorso', 'laboratori', 'strumenti'].includes(query.tab) ? query.tab : 'percorso')));
  let moduloLabIniziale = $state('mod-1');
  let unitaSelezionata = $state(untrack(() => query.unita || ''));
  let faseRichiesta = $state(untrack(() => query.fase || 'prepara'));
  let schedaRichiesta = $state(untrack(() => query.scheda || ''));
  let gruppoContesto = $state(untrack(() => query.gruppo || ''));

  $effect(() => {
    if (query.unita !== undefined && query.unita !== unitaSelezionata) {
      unitaSelezionata = query.unita || '';
    }
    if (query.fase) faseRichiesta = query.fase;
    if (query.scheda !== undefined) schedaRichiesta = query.scheda || '';
    if (query.gruppo !== undefined) gruppoContesto = query.gruppo || '';
    if (['percorso', 'laboratori', 'strumenti'].includes(query.tab)) tab = query.tab;
  });

  // Caricamento pigro dei dati statici completi
  const datiA3Promise = Promise.all([caricaCatalogoA3(), caricaLaboratoriA3()]);

  // Gruppi e pazienti reali a cui è già assegnato il Protocollo A3 (o questo modello)
  const inCorso = $derived([
    ...gruppiVisibili()
      .filter((g) => (g.programmi || []).some((a) => !a.chiusa && (modelloSalvato ? a.programmaId === programma.id : eCatalogoA3(a))))
      .map((g) => ({ tipo: 'gruppi', id: g.id, nome: g.nome, href: hrefGruppo(g), as: g.programmi.find((a) => !a.chiusa && (modelloSalvato ? a.programmaId === programma.id : eCatalogoA3(a))) })),
    ...ragazziVisibili()
      .filter((r) => (r.programmi || []).some((a) => !a.chiusa && (modelloSalvato ? a.programmaId === programma.id : eCatalogoA3(a))))
      .map((r) => ({ tipo: 'ragazzi', id: r.id, nome: nomeCompleto(r), href: '#/ragazzo/' + r.id + '?scheda=1', as: r.programmi.find((a) => !a.chiusa && (modelloSalvato ? a.programmaId === programma.id : eCatalogoA3(a))) })),
  ]);

  // Dialog di assegnazione rapida a un gruppo reale e importatore JSON
  let dlgAssegna = $state(null);
  let importaA3Aperto = $state(false);
  let targetId = $state('');
  let copiaDaId = $state('');

  const candidatiAssegnazione = $derived([
    ...gruppiVisibili()
      .filter((g) => !(g.programmi || []).some((a) => !a.chiusa && a.programmaId === programma.id))
      .map((g) => ({ valore: 'gruppi:' + g.id, etichetta: g.nome })),
    ...ragazziVisibili()
      .filter((r) => !(r.programmi || []).some((a) => !a.chiusa && a.programmaId === programma.id))
      .map((r) => ({ valore: 'ragazzi:' + r.id, etichetta: `${nomeCompleto(r)} (${T('un')})` })),
  ]);

  async function confermaAssegnazione(e) {
    e.preventDefault();
    if (!targetId) return;
    const [tabella, oid] = targetId.split(':');
    const sorgente = inCorso.find((x) => x.as.id === copiaDaId)?.as || null;
    const nuovaAs = assegna($state.snapshot(programma), oggi(), { copiaOrdineDa: sorgente });
    if (tabella === 'gruppi') {
      const g = dati.gruppi.find((x) => x.id === oid);
      if (g) await salva('gruppi', { ...$state.snapshot(g), programmi: [...(g.programmi || []), nuovaAs] });
    } else {
      const r = dati.ragazzi.find((x) => x.id === oid);
      if (r) await salva('ragazzi', { ...$state.snapshot(r), programmi: [...(r.programmi || []), nuovaAs] });
    }
    gruppoContesto = oid;
    targetId = '';
    copiaDaId = '';
    dlgAssegna?.close();
  }

  async function eliminaModello() {
    if (!modelloSalvato) return;
    if (!confirm(`Eliminare il modello «${programma.nome}» dalla biblioteca? Nei gruppi a cui è già assegnato resta la loro copia.`)) return;
    await elimina('programmi', programma.id);
    vai('programmi');
  }

  function apriUnita(uid, opz = {}) {
    unitaSelezionata = uid;
    faseRichiesta = opz.fase || 'prepara';
    schedaRichiesta = opz.scheda || '';
  }

  function apriStrumentoRapido(strumento) {
    unitaSelezionata = '';
    tab = 'strumenti';
    requestAnimationFrame(() => document.getElementById(`a3-tool-${strumento}`)?.scrollIntoView({ block: 'start' }));
  }
</script>

{#await datiA3Promise}
  <div class="carico" aria-busy="true"><span class="mano">carico i materiali del Protocollo A3…</span></div>
{:then [catalogo, laboratori]}
  {#if unitaSelezionata}
    <VistaUnitaA3
      {catalogo}
      {laboratori}
      {programma}
      unitaId={unitaSelezionata}
      sedutaId={query.seduta || ''}
      gruppoId={gruppoContesto}
      faseIniziale={faseRichiesta}
      schedaIniziale={schedaRichiesta}
      onTornaPercorso={() => { unitaSelezionata = ''; schedaRichiesta = ''; }}
      onCambiaUnita={apriUnita}
      onApriStrumentoRapido={apriStrumentoRapido}
    />
  {:else}
    <div class="a3-wrap">
      <header class="a3-testa">
        <div class="a3-testa-riga">
          <a class="a3-torna no-stampa" href="#/programmi">← Percorsi e materiali</a>
          {#if puoGestire()}
            <div class="a3-azioni no-stampa">
              <button type="button" class="btn piccolo" onclick={() => (importaA3Aperto = true)}>
                <Icona nome="programma" /> Importa da Taccuino A3 (.json)
              </button>
              {#if candidatiAssegnazione.length}
                <button type="button" class="btn pieno piccolo" onclick={() => dlgAssegna?.showModal()}>
                  Assegna a un gruppo…
                </button>
              {/if}
              {#if modelloSalvato}
                <button type="button" class="btn nudo piccolo" onclick={eliminaModello} aria-label="Elimina modello dalla biblioteca">
                  <Icona nome="cestino" /> Elimina modello
                </button>
              {/if}
            </div>
          {/if}
        </div>
        <p class="eti">
          {modelloSalvato ? 'Modello standard A3' : 'Catalogo standard'} · 8 moduli · 17 unità operative
          {#if programma.fasciaEta && programma.fasciaEta !== 'tutte'} · Fascia {programma.fasciaEta} anni{/if}
        </p>
        <h1 class="display">{programma.nome}</h1>
        {#if modelloSalvato}<Condivisione p={programma} />{/if}
        <p class="sotto">{programma.descrizione || CATALOGO_A3_META.descrizione}</p>

        {#if inCorso.length}
          <p class="sotto piccolo">
            In corso con:
            {#each inCorso as x, k (x.id)}
              {k ? ', ' : ''}<a href={x.href}>{x.nome}</a>
            {/each}
          </p>
        {/if}
      </header>

      <div class="a3-tabs no-stampa" role="tablist" aria-label="Sezioni del Protocollo A3">
        <button type="button" role="tab" class="a3-tab" aria-selected={tab === 'percorso'} onclick={() => (tab = 'percorso')}>
          <Icona nome="programma" /> Percorso (8 moduli · 17 unità)
        </button>
        <button type="button" role="tab" class="a3-tab" aria-selected={tab === 'laboratori'} onclick={() => (tab = 'laboratori')}>
          <Icona nome="laboratorio" /> Laboratori d’aula (M1–M8)
        </button>
        <button type="button" role="tab" class="a3-tab" aria-selected={tab === 'strumenti'} onclick={() => (tab = 'strumenti')}>
          <Icona nome="spunta" /> Strumenti rapidi &amp; Cassetta
        </button>
      </div>

      {#if tab === 'percorso'}
        {@const gruppoAttivoAs = gruppoContesto ? inCorso.find((x) => x.id === gruppoContesto)?.as : null}
        {#if gruppoAttivoAs?.ordineUnita?.length || (modelloSalvato && programma.ordineUnita?.length)}
          {@const asOrdine = gruppoAttivoAs?.ordineUnita?.length ? gruppoAttivoAs : programma}
          <section class="a3-scheda">
            <div class="a3-testa-riga">
              <div>
                <span class="eti">Sequenza libera personalizzata</span>
                <p class="piccolo">
                  {gruppoAttivoAs?.ordineUnita?.length
                    ? `Ordine attivo per ${inCorso.find((x) => x.id === gruppoContesto)?.nome}.`
                    : `Sequenza prevista dal modello «${programma.nome}».`}
                </p>
              </div>
              {#if gruppoAttivoAs?.ordineUnita?.length}
                <a class="btn piccolo" href={gruppo(gruppoContesto) ? hrefGruppo(gruppo(gruppoContesto)) : '#/gruppo/' + encodeURIComponent(gruppoContesto)}>Modifica ordine {tipoGruppo(gruppo(gruppoContesto)) === 'classe' ? 'nella classe' : 'nel gruppo'}</a>
              {/if}
            </div>
            <ol class="a3-unita-lista">
              {#each unitaInOrdine(asOrdine) as { modulo: m, unita: u, n } (u.id)}
                <li>
                  <button type="button" class="a3-unita-btn" onclick={() => apriUnita(u.id)}>
                    <div class="a3-unita-riga">
                      <strong>{n}. {u.titolo}</strong>
                      <span class="eti">{m.codice || m.nome} · {u.codice}</span>
                    </div>
                    {#if u.obiettivi}<span class="sotto piccolo">{u.obiettivi}</span>{/if}
                  </button>
                </li>
              {/each}
            </ol>
          </section>
        {/if}

        <div class="a3-moduli">
          {#each (modelloSalvato ? (programma.moduli || []).map((pm) => catalogo.moduli.find((cm) => cm.id === pm.id)).filter(Boolean) : catalogo.moduli) as m (m.id)}
            <article class="a3-modulo" style={`--mod-col: ${m.coloreCategoria};`}>
              <div class="a3-mod-testa">
                <div class="a3-mod-identita">
                  <MiniaturaModuloA3 moduloId={m.id} colore={m.coloreCategoria} dimensione="md" />
                  <div>
                    <span class="a3-mod-badge">{m.numero}</span>
                    <h2 class="display" style="font-size: var(--t-lg); margin-top: 6px;">{m.titolo}</h2>
                    <p class="sotto piccolo">{m.descrizioneBreve}</p>
                  </div>
                </div>
                <button type="button" class="btn piccolo" onclick={() => { moduloLabIniziale = m.id; tab = 'laboratori'; }}>
                  <Icona nome="laboratorio" /> Laboratorio {m.numero.replace('MODULO ', 'M').replace(' · CONCLUSIVO', '')}
                </button>
              </div>
              <ul class="a3-unita-lista">
                {#each m.unita as u (u.id)}
                  <li>
                    <button type="button" class="a3-unita-btn" onclick={() => apriUnita(u.id)}>
                      <div class="a3-unita-riga">
                        <strong>{u.codice} · {u.titolo}</strong>
                        <span class="sotto piccolo">{(u.schede || []).length} schede · 120 min</span>
                      </div>
                      <span class="sotto piccolo">{u.sottotitolo}</span>
                    </button>
                  </li>
                {/each}
              </ul>
            </article>
          {/each}
        </div>
      {:else if tab === 'laboratori'}
        <HubLaboratoriA3 moduliLab={laboratori.moduli} moduloIniziale={moduloLabIniziale} />
      {:else}
        <StrumentiRapidiA3
          moduli={catalogo.moduli}
          propostePerUnita={catalogo.propostePerUnita}
          materialiRapidi={catalogo.materialiRapidi}
          catalogoPause={catalogo.pause}
          onApriUnita={(uid, codice) => apriUnita(uid, { fase: 'materiali', scheda: codice })}
          onApriScheda={(_modId, uid, codice) => apriUnita(uid, { fase: 'materiali', scheda: codice })}
        />
      {/if}
    </div>

    <dialog bind:this={dlgAssegna} class="a3-dialog-stampa" style="height: auto; width: min(94vw, 520px);" aria-labelledby="a3-assegna-tit">
      <form onsubmit={confermaAssegnazione} style="display: grid; gap: var(--s-3);">
        <h2 id="a3-assegna-tit" class="display" style="font-size: var(--t-lg);">Assegna il Protocollo A3</h2>
        <p class="sotto piccolo">Il gruppo riceve una copia indipendente: potrai riordinare i moduli o le singole unità senza toccare gli altri gruppi.</p>
        <Scelta bind:value={targetId} vuota="Scegli un gruppo o una persona…" etichetta="Destinatario" opzioni={candidatiAssegnazione} />
        {#if inCorso.length}
          <Scelta
            bind:value={copiaDaId}
            vuota="Ordine standard (Moduli 1–8)"
            etichetta="Copia l'ordine da un altro gruppo (facoltativo)"
            opzioni={inCorso.map((x) => ({ valore: x.as.id, etichetta: 'Copia ordine da: ' + x.nome + (x.as.ordineUnita?.length ? ' (sequenza libera)' : '') }))}
          />
        {/if}
        <div class="a3-azioni" style="justify-content: flex-end;">
          <button type="button" class="btn nudo" onclick={() => dlgAssegna?.close()}>Annulla</button>
          <button type="submit" class="btn pieno" disabled={!targetId}>Assegna</button>
        </div>
      </form>
    </dialog>

    <ImportaArchivioA3Dialog aperto={importaA3Aperto} onChiudi={() => (importaA3Aperto = false)} />
  {/if}
{:catch err}
  <p class="vuoto">Impossibile caricare il Protocollo A3: {err?.message || err}</p>
{/await}
