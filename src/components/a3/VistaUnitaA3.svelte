<script>
  import { untrack } from 'svelte';
  import {
    dati, seduta, gruppo, ragazzo, partecipante, partecipantiSeduta,
    aggiornaSeduta, membriAl, nomeCompleto, nomeBreve,
  } from '../../lib/dati.svelte.js';
  import { oggi, breve } from '../../lib/date.js';
  import { unitaInOrdine } from '../../lib/programmi.js';
  import { eCatalogoA3 } from '../../lib/a3/meta.js';
  import {
    leggiVpx, registraVpx, annullaUltimoVpx, azzeraVpx,
    impostaRispostaScheda, alternaChecklist,
  } from '../../lib/a3/sessione.js';
  import SedutaPreparaA3 from './SedutaPreparaA3.svelte';
  import SedutaInAulaA3 from './SedutaInAulaA3.svelte';
  import SedutaChiudiA3 from './SedutaChiudiA3.svelte';
  import SchedaPersonaleA3 from './SchedaPersonaleA3.svelte';
  import ProiettoreA3 from './ProiettoreA3.svelte';
  import LaboratorioInterattivoA3 from './laboratori/LaboratorioInterattivoA3.svelte';
  import MiniaturaModuloA3 from './MiniaturaModuloA3.svelte';
  import Icona from '../Icona.svelte';

  let {
    catalogo,
    laboratori,
    programma = null,
    unitaId,
    sedutaId = '',
    gruppoId = '',
    faseIniziale = 'prepara',
    schedaIniziale = '',
    onTornaPercorso,
    onCambiaUnita,
    onApriStrumentoRapido,
  } = $props();

  const FASI_VALIDE = new Set(['prepara', 'aula', 'materiali', 'chiudi']);
  let fase = $state(untrack(() => (FASI_VALIDE.has(faseIniziale) ? faseIniziale : 'prepara')));
  let vistaMateriali = $state(untrack(() => (schedaIniziale ? 'schede' : 'laboratorio')));
  let schedaCodice = $state(untrack(() => schedaIniziale || ''));
  let fasciaEta = $state(untrack(() => programma?.fasciaEta || 'tutte'));
  let fasciaToccata = false;
  let proiettoreAperto = $state(false);
  let sedutaIdCorrente = $state(untrack(() => sedutaId || ''));

  $effect(() => {
    if (sedutaId) sedutaIdCorrente = sedutaId;
  });

  $effect(() => {
    if (FASI_VALIDE.has(faseIniziale)) fase = faseIniziale;
  });

  $effect(() => {
    if (schedaIniziale) {
      schedaCodice = schedaIniziale;
      vistaMateriali = 'schede';
      fase = 'materiali';
    }
  });

  // Risoluzione unità/modulo/teoria/lab dal catalogo caricato pigramente
  const trovata = $derived.by(() => {
    for (const m of catalogo.moduli) {
      const u = (m.unita || []).find((x) => x.id === unitaId);
      if (u) return { modulo: m, unita: u };
    }
    return { modulo: catalogo.moduli[0], unita: catalogo.moduli[0].unita[0] };
  });
  const modulo = $derived(trovata.modulo);
  const unita = $derived(trovata.unita);
  const capitolo = $derived(catalogo.capitoliTeorici[unita.id] || null);
  const proposteUnita = $derived(catalogo.propostePerUnita[unita.id] || []);
  const labModulo = $derived(laboratori.trovaPerModulo(modulo.id) || null);
  const schedeUnita = $derived(catalogo.ordinaSchedePerLaboratori(unita));
  const schedeTutte = $derived(
    catalogo.moduli.flatMap((m) =>
      (m.unita || []).flatMap((u) =>
        catalogo.ordinaSchedePerLaboratori(u).map((s) => ({ moduloId: m.id, unitaId: u.id, scheda: s }))
      )
    )
  );
  const schedaAttiva = $derived(
    schedeUnita.find((s) => s.codice === schedaCodice) ||
      schedeTutte.find((x) => x.scheda.codice === schedaCodice)?.scheda ||
      schedeUnita[0] ||
      null
  );

  // Risoluzione seduta, gruppo e membri reali di PsyDiary
  const sedutaObj = $derived(sedutaIdCorrente ? seduta(sedutaIdCorrente) : null);
  const gruppoObj = $derived(
    sedutaObj?.tipo === 'gruppo'
      ? gruppo(sedutaObj.gruppoId)
      : gruppoId
        ? gruppo(gruppoId)
        : null
  );
  const ragazzoObj = $derived(sedutaObj?.ragazzoId ? ragazzo(sedutaObj.ragazzoId) : null);
  const nomeContesto = $derived(
    gruppoObj?.nome || (ragazzoObj ? nomeCompleto(ragazzoObj) : 'Aula 3')
  );
  const membriReali = $derived.by(() => {
    if (sedutaObj) {
      return partecipantiSeduta(sedutaObj).map((id) => {
        const p = partecipante(sedutaObj, id);
        return { id, nome: p.nome || p.breve || id, breve: p.breve || p.nome || id };
      });
    }
    if (gruppoObj) {
      if (gruppoObj.tipo === 'classe') {
        return (gruppoObj.alunni || []).map((a) => ({ id: a.id, nome: a.nome, breve: a.nome }));
      }
      return membriAl(gruppoObj, oggi()).map((rid) => {
        const r = ragazzo(rid);
        return { id: rid, nome: nomeCompleto(r), breve: nomeBreve(r) };
      });
    }
    if (ragazzoObj) {
      return [{ id: ragazzoObj.id, nome: nomeCompleto(ragazzoObj), breve: nomeBreve(ragazzoObj) }];
    }
    return [];
  });

  // Sequenza unità (rispetta eventuale ordineUnita personalizzato del gruppo!)
  const assegnazioneA3 = $derived(
    (gruppoObj?.programmi || ragazzoObj?.programmi || []).find((a) => !a.chiusa && eCatalogoA3(a)) || null
  );
  $effect(() => {
    const f = assegnazioneA3?.fasciaEta || programma?.fasciaEta;
    if (!fasciaToccata && f && f !== fasciaEta) fasciaEta = f;
  });
  const sequenzaUnita = $derived.by(() => {
    if (assegnazioneA3) return unitaInOrdine(assegnazioneA3);
    const out = [];
    for (const m of catalogo.moduli) for (const u of m.unita || []) out.push({ modulo: m, unita: u, n: out.length + 1 });
    return out;
  });
  const indiceCorrente = $derived(sequenzaUnita.findIndex((x) => x.unita.id === unita.id));
  const unitaPrecedente = $derived(indiceCorrente > 0 ? sequenzaUnita[indiceCorrente - 1] : null);
  const unitaSuccessiva = $derived(
    indiceCorrente >= 0 && indiceCorrente < sequenzaUnita.length - 1 ? sequenzaUnita[indiceCorrente + 1] : null
  );

  // Stato persistito in seduta.programma (buffer locale con salvataggio immediato/debounced)
  let progLocale = $state({});
  let statoSalva = $state('');
  let timerSalva = null;
  let sporco = false;

  $effect(() => {
    const p = sedutaObj?.programma;
    untrack(() => {
      if (!sporco) progLocale = p ? JSON.parse(JSON.stringify($state.snapshot(p))) : {};
    });
  });

  async function salvaProgOra(nextProg) {
    if (!sedutaObj) return;
    statoSalva = 'salvataggio…';
    try {
      const base = dati.sedute.find((x) => x.id === sedutaObj.id) || sedutaObj;
      const salvata = await aggiornaSeduta(base, { programma: nextProg });
      sedutaIdCorrente = salvata.id;
      sporco = false;
      statoSalva = 'salvato';
    } catch (e) {
      statoSalva = 'non salvato: ' + e.message;
    }
  }

  function aggiornaProg(nextProg, immediato = false) {
    progLocale = nextProg;
    if (!sedutaObj) return;
    sporco = true;
    clearTimeout(timerSalva);
    if (immediato) {
      salvaProgOra($state.snapshot(nextProg));
    } else {
      statoSalva = 'salvataggio…';
      timerSalva = setTimeout(() => salvaProgOra($state.snapshot(progLocale)), 500);
    }
  }

  $effect(() => () => {
    if (timerSalva) {
      clearTimeout(timerSalva);
      if (sporco && sedutaObj) salvaProgOra($state.snapshot(progLocale));
    }
  });

  // Timer 120 minuti sui 5 blocchi
  const blocchi = $derived(catalogo.blocchi || []);
  let bloccoTimerIdx = $state(0);
  let secondiRimanenti = $state(untrack(() => (catalogo.blocchi?.[0]?.durataMin || 25) * 60));
  let timerInCorso = $state(false);

  $effect(() => {
    if (!timerInCorso) return;
    const id = setInterval(() => {
      if (secondiRimanenti <= 1) {
        timerInCorso = false;
        secondiRimanenti = 0;
      } else {
        secondiRimanenti -= 1;
      }
    }, 1000);
    return () => clearInterval(id);
  });

  function selezionaBlocco(idx, durataMin) {
    timerInCorso = false;
    bloccoTimerIdx = idx;
    secondiRimanenti = (durataMin || 20) * 60;
  }

  // Materiali pre-seduta per checklist
  const materialiPreSeduta = $derived.by(() => {
    const codici = (unita.schede || []).map((s) => `${s.codice} (${s.titolo})`).join(', ');
    return [
      { id: `${unita.id}::mat-schede`, testo: codici ? `Materiali / schede: ${codici}` : 'Fogli bianchi e penne per il gruppo' },
      { id: `${unita.id}::mat-lavagna`, testo: `Lavagna o proiettore per «${unita.lavagnaSST.titolo}»` },
      { id: `${unita.id}::mat-pausa`, testo: 'Cartoncini «Pausa / Passo» + angolo di quiete sensoriale pronto' },
      { id: `${unita.id}::mat-copione`, testo: `Concordare ruoli A/B sullo scenario: «${unita.modellamentoAB.scenario}»` },
    ];
  });

  const vpxCorrente = $derived(leggiVpx(progLocale, unita.id));

  function apriSchedaDaRif(_modId, targetUnitaId, codice) {
    if (targetUnitaId !== unita.id) {
      onCambiaUnita?.(targetUnitaId, { fase: 'materiali', scheda: codice });
      return;
    }
    schedaCodice = codice;
    vistaMateriali = 'schede';
    fase = 'materiali';
  }
</script>

<div class="a3-wrap">
  <!-- TESTATA UNITÀ -->
  <header class="a3-testa no-stampa">
    <div class="a3-testa-riga">
      <div class="a3-azioni">
        {#if sedutaObj}
          <a class="a3-torna" href={'#/seduta/' + encodeURIComponent(sedutaObj.id)}>← Torna alla seduta ({breve(sedutaObj.data)})</a>
          <span class="sotto">·</span>
        {/if}
        <button type="button" class="btn nudo piccolo" onclick={onTornaPercorso}>Percorso A3</button>
      </div>
      <div class="a3-azioni">
        {#if statoSalva}<span class="sotto piccolo" aria-live="polite">{statoSalva}</span>{/if}
        <div role="group" aria-label="Fascia età" class="a3-azioni">
          {#each [['tutte', 'Tutte'], ['11-13', '11–13'], ['14-16', '14–16']] as [val, et] (val)}
            <button type="button" class="btn piccolo" class:pieno={fasciaEta === val} aria-pressed={fasciaEta === val} onclick={() => { fasciaToccata = true; fasciaEta = val; }}>{et}</button>
          {/each}
        </div>
        <button type="button" class="btn piccolo" onclick={() => (proiettoreAperto = true)}>
          <Icona nome="proiettore" /> Proiettore
        </button>
      </div>
    </div>

    <div class="a3-mod-identita" style={`--mod-col: ${modulo.coloreCategoria}; align-items: center;`}>
      <MiniaturaModuloA3 moduloId={modulo.id} colore={modulo.coloreCategoria} dimensione="lg" />
      <div style="display: grid; gap: 4px;">
        <p class="eti">
          <span class="a3-mod-badge">{modulo.numero}</span>
          {' '}{nomeContesto} · {unita.codice}
          {#if indiceCorrente >= 0} · {indiceCorrente + 1}/{sequenzaUnita.length}{/if}
        </p>
        <h1 class="display">{unita.titolo}</h1>
        <p class="sotto">{unita.sottotitolo}</p>
      </div>
    </div>

    {#if unitaPrecedente || unitaSuccessiva}
      <div class="a3-azioni">
        {#if unitaPrecedente}
          <button type="button" class="btn piccolo nudo" onclick={() => onCambiaUnita?.(unitaPrecedente.unita.id, { fase })}>
            ← {unitaPrecedente.unita.codice}
          </button>
        {/if}
        {#if unitaSuccessiva}
          <button type="button" class="btn piccolo nudo" onclick={() => onCambiaUnita?.(unitaSuccessiva.unita.id, { fase })}>
            {unitaSuccessiva.unita.codice} →
          </button>
        {/if}
      </div>
    {/if}
  </header>

  <!-- BARRA DELLE 4 FASI -->
  <nav class="a3-fasi no-stampa" aria-label="Fasi della seduta">
    {#each [
      ['prepara', '1 · Prepara', 'Checklist e teoria', 'documento'],
      ['aula', '2 · In aula', 'Timer e attività', 'play'],
      ['materiali', '3 · Materiali', 'Lab e schede A4', 'laboratorio'],
      ['chiudi', '4 · Chiudi', 'V/P/X e note', 'spunta'],
    ] as [idFase, tit, sub, ico] (idFase)}
      <button
        type="button"
        class="a3-fase-btn"
        aria-pressed={fase === idFase}
        onclick={() => (fase = idFase)}
      >
        <strong style="display: inline-flex; align-items: center; gap: 6px;"><Icona nome={ico} /> {tit}</strong>
        <small>{sub}</small>
      </button>
    {/each}
  </nav>

  <!-- CONTENUTO FASE -->
  {#if fase === 'prepara'}
    <SedutaPreparaA3
      {modulo}
      {unita}
      {capitolo}
      {materialiPreSeduta}
      checklistStato={progLocale.checklist || {}}
      onToggleChecklist={(id) => aggiornaProg(alternaChecklist(progLocale, id), true)}
      onApriProiettore={() => (proiettoreAperto = true)}
      onVaiInAula={() => (fase = 'aula')}
      onVaiMateriali={() => (fase = 'materiali')}
    />
  {:else if fase === 'aula'}
    <SedutaInAulaA3
      {unita}
      {fasciaEta}
      {blocchi}
      catalogoPause={catalogo.pause || []}
      {proposteUnita}
      schede={schedeTutte}
      {bloccoTimerIdx}
      {secondiRimanenti}
      {timerInCorso}
      onSelezionaBloccoTimer={selezionaBlocco}
      onToggleTimer={() => (timerInCorso = !timerInCorso)}
      onAzzeraTimer={() => selezionaBlocco(bloccoTimerIdx, blocchi[bloccoTimerIdx]?.durataMin || 20)}
      onApriProiettore={() => (proiettoreAperto = true)}
      onApriLaboratorio={() => { vistaMateriali = 'laboratorio'; fase = 'materiali'; }}
      onApriScheda={apriSchedaDaRif}
      onApriStrumento={onApriStrumentoRapido}
      onVaiChiudi={() => (fase = 'chiudi')}
    />
  {:else if fase === 'materiali'}
    <div style="display: grid; gap: var(--s-4);">
      <div class="a3-testa-riga no-stampa">
        <div class="a3-azioni" role="tablist" aria-label="Tipo di materiale">
          {#if labModulo}
            <button type="button" role="tab" class="btn piccolo" class:pieno={vistaMateriali === 'laboratorio'} aria-selected={vistaMateriali === 'laboratorio'} onclick={() => (vistaMateriali = 'laboratorio')}>
              Laboratorio interattivo ({labModulo.codice})
            </button>
          {/if}
          <button type="button" role="tab" class="btn piccolo" class:pieno={vistaMateriali === 'schede'} aria-selected={vistaMateriali === 'schede'} onclick={() => (vistaMateriali = 'schede')}>
            Schede A4 compilabili ({schedeUnita.length})
          </button>
        </div>
      </div>

      {#if vistaMateriali === 'laboratorio' && labModulo}
        {#key labModulo.moduloId + unita.id}
          <LaboratorioInterattivoA3 laboratorio={labModulo} unitaIdIniziale={unita.id} />
        {/key}
      {:else if schedeUnita.length}
        <div class="a3-lab-scelte no-stampa" role="group" aria-label="Scegli la scheda operativa">
          {#each schedeUnita as s (s.codice)}
            <button
              type="button"
              class="a3-scelta-btn"
              aria-pressed={schedaAttiva?.codice === s.codice}
              onclick={() => (schedaCodice = s.codice)}
            >
              <strong>{s.codice}</strong> · {s.titolo}
            </button>
          {/each}
        </div>
        {#if schedaAttiva}
          <SchedaPersonaleA3
            scheda={schedaAttiva}
            {unita}
            gruppoNome={nomeContesto}
            data={sedutaObj?.data || oggi()}
            membri={membriReali}
            programmaSeduta={progLocale}
            puoCompilare={!!sedutaObj}
            onRisposta={(destId, campoId, valore) =>
              aggiornaProg(impostaRispostaScheda(progLocale, schedaAttiva.codice, destId, campoId, valore), false)}
          />
        {/if}
      {:else}
        <p class="a3-scheda sotto">Nessuna scheda operativa associata a questa unità.</p>
      {/if}
    </div>
  {:else}
    <SedutaChiudiA3
      {unita}
      vpx={vpxCorrente}
      nota={progLocale.noteA3 || ''}
      inSeduta={!!sedutaObj}
      sedutaId={sedutaObj?.id || ''}
      {unitaPrecedente}
      {unitaSuccessiva}
      onRegistraVPX={(tipo) => aggiornaProg(registraVpx(progLocale, unita.id, tipo), true)}
      onAnnullaUltimoVPX={() => aggiornaProg(annullaUltimoVpx(progLocale, unita.id), true)}
      onResetVPX={() => aggiornaProg(azzeraVpx(progLocale, unita.id), true)}
      onChangeNota={(val) => aggiornaProg({ ...progLocale, noteA3: val }, false)}
      onApriUnita={(uid) => onCambiaUnita?.(uid, { fase: 'chiudi' })}
    />
  {/if}
</div>

<ProiettoreA3 aperto={proiettoreAperto} {modulo} {unita} onChiudi={() => (proiettoreAperto = false)} />
