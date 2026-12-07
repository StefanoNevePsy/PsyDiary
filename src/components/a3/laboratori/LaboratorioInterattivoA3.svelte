<script>
  import { untrack } from 'svelte';
  import { mischiaMazzo } from '../../../lib/a3/sessione.js';
  import { generaHtmlLaboratorioA4 } from '../../../lib/a3/stampa.js';
  import IllustrazioniLabA3 from './IllustrazioniLabA3.svelte';
  import StrumentoModuloWidgetA3 from './StrumentoModuloWidgetA3.svelte';
  import SelfLaboratorio from './LaboratorioInterattivoA3.svelte';

  let {
    laboratorio,
    unitaIdIniziale = '',
    inProiettore = false,
    onChiudiProiettore = null,
  } = $props();

  function trovaIndiceIniziale(lab, uid) {
    if (!uid || !lab?.attivita?.length) return 0;
    const i = lab.attivita.findIndex((a) => a.unitaId === uid);
    return i >= 0 ? i : 0;
  }

  let indiceAttivita = $state(untrack(() => trovaIndiceIniziale(laboratorio, unitaIdIniziale)));
  let indiceCaso = $state(0);
  let mazzi = $state({});
  let opzioniMescolate = $state({});
  let mostraImmagini = $state(true);

  let sceltaAttiva = $state(null);
  let ordinate = $state({ sinistra: [], destra: [] });
  let tessereScelte = $state([]);
  let bozze = $state({});
  let pisteVisibili = $state(0);
  let selezioneCassetta = $state([]);

  let proiettoreAperto = $state(false);
  let htmlStampa = $state('');
  let framePronto = $state(false);
  let proiettoreDialogEl = $state(null);
  let stampaDialogEl = $state(null);
  let frameEl = $state(null);

  $effect(() => {
    indiceAttivita = trovaIndiceIniziale(laboratorio, unitaIdIniziale);
    indiceCaso = 0;
    resetInterazioneCaso();
  });

  $effect(() => {
    if (!proiettoreDialogEl) return;
    if (proiettoreAperto && !proiettoreDialogEl.open) proiettoreDialogEl.showModal();
    else if (!proiettoreAperto && proiettoreDialogEl.open) proiettoreDialogEl.close();
  });

  $effect(() => {
    if (!stampaDialogEl) return;
    if (htmlStampa && !stampaDialogEl.open) {
      framePronto = false;
      stampaDialogEl.showModal();
    } else if (!htmlStampa && stampaDialogEl.open) {
      stampaDialogEl.close();
    }
  });

  const attivita = $derived(laboratorio.attivita[indiceAttivita] || laboratorio.attivita[0]);
  const casiCorrenti = $derived(mazzi[attivita.id] || attivita.casi);
  const caso = $derived(casiCorrenti[indiceCaso] || casiCorrenti[0]);
  const carteOrdina = $derived(opzioniMescolate[caso.id] || caso.carte || []);
  const opzioniScelta = $derived(opzioniMescolate[caso.id] || caso.opzioni || []);
  const tutteGiaOrdinate = $derived(
    attivita.tipo === 'ordina_due' &&
      carteOrdina.length > 0 &&
      ordinate.sinistra.length + ordinate.destra.length >= carteOrdina.length
  );
  const isPrimo = $derived(indiceAttivita === 0 && indiceCaso === 0);
  const isUltimo = $derived(
    indiceAttivita === laboratorio.attivita.length - 1 && indiceCaso === casiCorrenti.length - 1
  );

  function resetInterazioneCaso() {
    sceltaAttiva = null;
    ordinate = { sinistra: [], destra: [] };
    tessereScelte = [];
    pisteVisibili = 0;
  }

  function vaiAdAttivita(idx) {
    indiceAttivita = idx;
    indiceCaso = 0;
    resetInterazioneCaso();
  }

  function spostaCaso(passo) {
    const prossimo = indiceCaso + passo;
    if (prossimo < 0) {
      if (indiceAttivita === 0) return;
      const precAtt = laboratorio.attivita[indiceAttivita - 1];
      const len = (mazzi[precAtt.id] || precAtt.casi).length;
      indiceAttivita -= 1;
      indiceCaso = Math.max(0, len - 1);
      resetInterazioneCaso();
    } else if (prossimo >= casiCorrenti.length) {
      if (indiceAttivita >= laboratorio.attivita.length - 1) return;
      indiceAttivita += 1;
      indiceCaso = 0;
      resetInterazioneCaso();
    } else {
      indiceCaso = prossimo;
      resetInterazioneCaso();
    }
  }

  function rimescola() {
    let nuovoMazzo = mischiaMazzo(attivita.casi);
    if (nuovoMazzo.length > 1 && nuovoMazzo[0].id === caso?.id) {
      nuovoMazzo = [...nuovoMazzo.slice(1), nuovoMazzo[0]];
    }
    const nuoveOpz = {};
    for (const c of nuovoMazzo) {
      if (c.carte && attivita.tipo === 'ordina_due') nuoveOpz[c.id] = mischiaMazzo(c.carte);
      else if (c.opzioni && attivita.id === 'lab-m2-stop') nuoveOpz[c.id] = mischiaMazzo(c.opzioni);
    }
    mazzi = { ...mazzi, [attivita.id]: nuovoMazzo };
    opzioniMescolate = { ...opzioniMescolate, ...nuoveOpz };
    indiceCaso = 0;
    resetInterazioneCaso();
  }

  function parseChat(riga, idx) {
    if (riga.includes(' · ')) {
      const [mittente, ...resto] = riga.split(' · ');
      return { mittente, testo: resto.join(' · ') };
    }
    return { mittente: idx === 0 ? 'Messaggio' : 'Risposta', testo: riga };
  }

  function apriStampa() {
    htmlStampa = generaHtmlLaboratorioA4({
      lab: laboratorio,
      mostraImmagini,
      mazziPerAttivita: mazzi,
      selezioneCassetta,
    });
  }
</script>

<div class="a3-scheda" data-immagini={mostraImmagini ? 'visibili' : 'nascoste'}>
  <!-- BARRA CONTROLLI -->
  <header class="a3-testa-riga no-stampa">
    <div>
      <span class="eti" style="color: var(--spot-testo);">{laboratorio.codice} · Aula 3</span>
      <h3 class="display" style="font-size: var(--t-lg);">{laboratorio.titolo}</h3>
    </div>
    <div class="a3-azioni">
      {#if !inProiettore}
        <button type="button" class="btn piccolo" onclick={() => (proiettoreAperto = true)}>Proietta</button>
      {:else}
        <button type="button" class="btn piccolo" onclick={() => onChiudiProiettore?.()}>Esci da proiezione</button>
      {/if}
      <button type="button" class="btn piccolo" onclick={() => (mostraImmagini = !mostraImmagini)}>
        {mostraImmagini ? 'Nascondi immagini' : 'Mostra immagini'}
      </button>
      <button type="button" class="btn piccolo" onclick={rimescola}>Rimescola</button>
      <button type="button" class="btn pieno piccolo" onclick={apriStampa}>Stampa A4</button>
    </div>
  </header>

  <!-- TAB ATTIVITÀ -->
  <nav class="a3-tabs no-stampa" aria-label={`Attività di ${laboratorio.titolo}`}>
    {#each laboratorio.attivita as att, idx (att.id)}
      <button
        type="button"
        class="a3-tab"
        aria-current={idx === indiceAttivita ? 'step' : undefined}
        onclick={() => vaiAdAttivita(idx)}
      >
        <span>{idx + 1}. {att.tab}</span>
      </button>
    {/each}
  </nav>

  <!-- SCHERMATA ATTIVA -->
  <section style="display: grid; gap: var(--s-3);" aria-labelledby={`a3-lab-${attivita.id}`}>
    <p class="eti" style="font-variant-numeric: tabular-nums;">
      {attivita.durata} · Unità {attivita.unitaId.replace('u-', '').replace('-', '.')} · Esempio {indiceCaso + 1} di {casiCorrenti.length}
    </p>
    <h4 id={`a3-lab-${attivita.id}`} class="display" style="font-size: var(--t-md);">{attivita.titolo}</h4>
    <p class="sotto piccolo">{attivita.consegna}</p>

    <div class="a3-lab-stage">
      <!-- STIMOLO CONCRETO -->
      <div class="a3-box">
        {#if mostraImmagini && caso.illustrazione}
          <IllustrazioniLabA3 chiave={caso.illustrazione} />
        {/if}

        {#if caso.chat?.length}
          <div style="display: grid; gap: 6px;" aria-label="Messaggi di esempio">
            {#each caso.chat as msg, i (i)}
              {@const p = parseChat(msg, i)}
              <div class="a3-fumetto">
                <strong class="piccolo">{p.mittente}</strong>
                <span class="piccolo">{p.testo}</span>
              </div>
            {/each}
          </div>
        {:else if caso.citazione}
          <blockquote style="margin: 0; padding: 10px 12px; border-left: 3px solid var(--spot); background: var(--carta-2); font-style: italic;">
            {caso.citazione}
          </blockquote>
        {/if}

        {#if caso.scena}<p class="piccolo">{caso.scena}</p>{/if}

        {#if attivita.tipo === 'confronto'}
          <div class="a3-griglia-2">
            <div class="a3-box a3-box-tratteggiato">
              <strong class="piccolo">{caso.sinistraTitolo || 'Lato A'}</strong>
              <p class="piccolo sotto">{caso.sinistraTesto}</p>
            </div>
            <div class="a3-box a3-box-tratteggiato">
              <strong class="piccolo">{caso.destraTitolo || 'Lato B'}</strong>
              <p class="piccolo sotto">{caso.destraTesto}</p>
            </div>
          </div>
        {/if}

        {#if attivita.tipo === 'cerchi_bersaglio' && caso.anelli}
          <div style="display: grid; gap: 6px;" aria-label="Cerchi concentrici">
            {#each caso.anelli as anello, i (anello)}
              <div class="a3-box" style={sceltaAttiva === anello ? 'border-color: var(--spot); background: var(--spot-tenue);' : ''}>
                <span class="piccolo"><strong class="a3-num-spot">{i + 1}.</strong> {anello}</span>
              </div>
            {/each}
          </div>
        {/if}
      </div>

      <!-- CONTROLLI INTERATTIVI (7 TIPI) -->
      <div class="a3-box">
        {#if attivita.tipo === 'strumento' && attivita.strumento}
          <StrumentoModuloWidgetA3 strumento={attivita.strumento} onCambiaCassetta={(s) => (selezioneCassetta = s)} />
        {:else if attivita.tipo === 'scelta' || attivita.tipo === 'confronto'}
          <p class="piccolo"><strong>{caso.domanda || 'Quale scelta o lettura proviamo qui?'}</strong></p>
          <div class="a3-lab-scelte">
            {#each opzioniScelta as opz (opz)}
              <button type="button" class="a3-scelta-btn" aria-pressed={sceltaAttiva === opz} onclick={() => (sceltaAttiva = opz)}>{opz}</button>
            {/each}
            <button type="button" class="a3-scelta-btn a3-pass-btn" aria-pressed={sceltaAttiva === 'PASS'} onclick={() => (sceltaAttiva = 'PASS')}>
              Osservo / Passo questo turno
            </button>
          </div>
        {:else if attivita.tipo === 'cerchi_bersaglio' && caso.anelli}
          <p class="piccolo"><strong>{caso.domanda || 'In quale cerchio lo metti oggi?'}</strong></p>
          <div class="a3-lab-scelte">
            {#each caso.anelli as anello (anello)}
              <button type="button" class="a3-scelta-btn" aria-pressed={sceltaAttiva === anello} onclick={() => (sceltaAttiva = anello)}>{anello}</button>
            {/each}
            <button type="button" class="a3-scelta-btn a3-pass-btn" aria-pressed={sceltaAttiva === 'PASS'} onclick={() => (sceltaAttiva = 'PASS')}>
              Osservo / Passo
            </button>
          </div>
        {:else if attivita.tipo === 'ordina_due'}
          <p class="piccolo"><strong>1 · Scegli una carta da spostare</strong></p>
          <div class="a3-lab-scelte">
            {#each carteOrdina as carta (carta)}
              {@const usata = ordinate.sinistra.includes(carta) || ordinate.destra.includes(carta)}
              <button type="button" class="a3-scelta-btn" disabled={usata} aria-pressed={sceltaAttiva === carta} onclick={() => (sceltaAttiva = carta)}>{carta}</button>
            {/each}
          </div>
          <div class="a3-griglia-2">
            <div class="a3-box a3-box-tratteggiato">
              <strong class="piccolo">{caso.zone?.[0] || 'Gruppo A'}</strong>
              <ul style="margin: 0; padding-left: 18px;">{#each ordinate.sinistra as c (c)}<li class="piccolo">{c}</li>{/each}</ul>
              <button type="button" class="btn piccolo" disabled={!sceltaAttiva || sceltaAttiva === 'PASS'} onclick={() => { ordinate = { ...ordinate, sinistra: [...ordinate.sinistra, sceltaAttiva] }; sceltaAttiva = null; }}>Metti qui</button>
            </div>
            <div class="a3-box a3-box-tratteggiato">
              <strong class="piccolo">{caso.zone?.[1] || 'Gruppo B'}</strong>
              <ul style="margin: 0; padding-left: 18px;">{#each ordinate.destra as c (c)}<li class="piccolo">{c}</li>{/each}</ul>
              <button type="button" class="btn piccolo" disabled={!sceltaAttiva || sceltaAttiva === 'PASS'} onclick={() => { ordinate = { ...ordinate, destra: [...ordinate.destra, sceltaAttiva] }; sceltaAttiva = null; }}>Metti qui</button>
            </div>
          </div>
          <div class="a3-azioni">
            <button type="button" class="btn piccolo" onclick={() => { ordinate = { sinistra: [], destra: [] }; sceltaAttiva = null; }}>Rimetti le carte sul tavolo</button>
            <button type="button" class="a3-scelta-btn a3-pass-btn" aria-pressed={sceltaAttiva === 'PASS'} onclick={() => (sceltaAttiva = 'PASS')}>Osservo / Passo</button>
          </div>
        {:else if attivita.tipo === 'tessere_costruttore'}
          <p class="piccolo"><strong>Quali elementi o passaggi servono qui?</strong></p>
          <div class="a3-lab-scelte">
            {#each caso.carte || [] as tessera (tessera)}
              {@const attiva = tessereScelte.includes(tessera)}
              <button
                type="button"
                class="a3-scelta-btn"
                aria-pressed={attiva}
                onclick={() => (tessereScelte = attiva ? tessereScelte.filter((x) => x !== tessera) : [...tessereScelte, tessera])}
              >{tessera}</button>
            {/each}
            <button type="button" class="a3-scelta-btn a3-pass-btn" aria-pressed={sceltaAttiva === 'PASS'} onclick={() => (sceltaAttiva = 'PASS')}>Osservo / Passo</button>
          </div>
          <p class="a3-box a3-box-tratteggiato piccolo" aria-live="polite">
            {tessereScelte.length ? tessereScelte.join(' · ') : 'I mattoncini scelti compaiono qui.'}
          </p>
          <label class="campo">
            <span>La nostra formulazione (facoltativa, solo sessione)</span>
            <textarea
              class="input"
              rows="2"
              placeholder="Scrivi qui una frase breve, oppure dilla a voce o passa…"
              value={bozze[caso.id] || ''}
              oninput={(e) => (bozze = { ...bozze, [caso.id]: e.currentTarget.value })}
            ></textarea>
          </label>
        {:else if attivita.tipo === 'dado_piste' && caso.piste}
          <p class="piccolo"><strong>{caso.domanda || 'Lancia il dado per scoprire piste alternative'}</strong></p>
          <div class="a3-azioni">
            <button type="button" class="btn pieno piccolo" onclick={() => (pisteVisibili = Math.min(3, pisteVisibili + 1))}>
              {pisteVisibili === 0 ? 'Scopri Pista 1' : pisteVisibili < 3 ? `Scopri Pista ${pisteVisibili + 1}` : 'Tutte e 3 aperte'}
            </button>
            {#if pisteVisibili < 3}
              <button type="button" class="btn piccolo" onclick={() => (pisteVisibili = 3)}>Mostra tutte e 3</button>
            {/if}
            <button type="button" class="a3-scelta-btn a3-pass-btn" aria-pressed={sceltaAttiva === 'PASS'} onclick={() => (sceltaAttiva = 'PASS')}>Osservo / Passo</button>
          </div>
          {#if pisteVisibili > 0}
            <ol style="margin: 0; padding-left: 18px; display: grid; gap: 4px;" aria-live="polite">
              {#each caso.piste.slice(0, pisteVisibili) as pista, i (i)}
                <li class="piccolo">{pista}</li>
              {/each}
            </ol>
          {/if}
        {/if}

        <p class="piccolo" style="color: var(--spot-testo); font-weight: 600;" role="status">
          {#if sceltaAttiva === 'PASS'}
            Scelta: oggi osservo o passo — valido e rispettato.
          {:else if sceltaAttiva}
            Scelta selezionata: {sceltaAttiva}
          {:else if tutteGiaOrdinate}
            Tutte le carte sono state ordinate.
          {/if}
        </p>

        {#if caso.indizio}
          <details>
            <summary class="piccolo" style="cursor: pointer; font-weight: 600;">Scopri un indizio in più</summary>
            <p class="piccolo sotto" style="margin-top: 4px;">{caso.indizio}</p>
          </details>
        {/if}

        <details>
          <summary class="piccolo" style="cursor: pointer; font-weight: 600;">Mostra una possibile lettura</summary>
          <p class="piccolo sotto" style="margin-top: 4px;">{caso.lettura}</p>
        </details>
      </div>
    </div>

    <footer class="a3-testa-riga no-stampa">
      <button type="button" class="btn piccolo" disabled={isPrimo} onclick={() => spostaCaso(-1)}>Indietro</button>
      <span class="sotto piccolo">Integrazione A3 · È sempre valido osservare, chiedere aiuto o passare.</span>
      <button type="button" class="btn pieno piccolo" disabled={isUltimo} onclick={() => spostaCaso(1)}>
        {indiceCaso < casiCorrenti.length - 1 ? 'Prossimo esempio' : 'Prossima attività'}
      </button>
    </footer>
  </section>

  <!-- PROIETTORE FULL-VIEWPORT -->
  {#if !inProiettore}
    <dialog
      bind:this={proiettoreDialogEl}
      class="a3-proiettore no-stampa"
      aria-label={`Proiezione ${laboratorio.titolo}`}
      oncancel={(e) => { e.preventDefault(); proiettoreAperto = false; }}
    >
      {#if proiettoreAperto}
        <SelfLaboratorio
          {laboratorio}
          unitaIdIniziale={attivita.unitaId}
          inProiettore={true}
          onChiudiProiettore={() => (proiettoreAperto = false)}
        />
      {/if}
    </dialog>
  {/if}

  <!-- ANTEPRIMA STAMPA A4 CARTE -->
  <dialog
    bind:this={stampaDialogEl}
    class="a3-dialog-stampa no-stampa"
    aria-label={`Anteprima di stampa ${laboratorio.codice}`}
    oncancel={(e) => { e.preventDefault(); htmlStampa = ''; }}
  >
    <div class="a3-testa-riga">
      <div>
        <strong>{laboratorio.codice} · {laboratorio.titolo}</strong>
        <p class="sotto piccolo">Carte stampabili A4 · Aula 3 · Centro TICE</p>
      </div>
      <div class="a3-azioni">
        <button type="button" class="btn pieno piccolo" disabled={!framePronto} onclick={() => { frameEl?.contentWindow?.focus(); frameEl?.contentWindow?.print(); }}>Stampa / Salva PDF</button>
        <button type="button" class="btn piccolo" onclick={() => (htmlStampa = '')}>Chiudi</button>
      </div>
    </div>
    {#if htmlStampa}
      <iframe
        bind:this={frameEl}
        class="a3-cornice-stampa"
        title={`Anteprima stampa ${laboratorio.codice}`}
        srcdoc={htmlStampa}
        onload={() => (framePronto = true)}
      ></iframe>
    {/if}
  </dialog>
</div>
