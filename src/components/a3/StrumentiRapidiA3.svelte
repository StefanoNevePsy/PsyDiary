<script>
  import PropostaLaboratorioA3 from './PropostaLaboratorioA3.svelte';
  import RiferimentiSchedeA3 from './RiferimentiSchedeA3.svelte';

  let {
    moduli = [],
    propostePerUnita = {},
    materialiRapidi = [],
    catalogoPause = [],
    onApriUnita,
    onApriScheda,
  } = $props();

  const unitaConProposte = $derived(
    moduli.flatMap((m) =>
      (m.unita || [])
        .filter((u) => (propostePerUnita[u.id] || []).length > 0)
        .map((u) => ({ m, u }))
    )
  );
  const schedeTutte = $derived(
    moduli.flatMap((m) =>
      (m.unita || []).flatMap((u) =>
        (u.schede || []).map((s) => ({ moduloId: m.id, unitaId: u.id, scheda: s }))
      )
    )
  );

  let unitaSceltaId = $state('u-1-1');
  const proposte = $derived(propostePerUnita[unitaSceltaId] || []);

  // Strumenti tattili rapidi
  let energia = $state(50);
  let secondi = $state(30);
  let timerAttivo = $state(false);
  let ruolo = $state('');

  $effect(() => {
    if (!timerAttivo) return;
    const id = setInterval(() => {
      if (secondi <= 1) {
        timerAttivo = false;
        secondi = 0;
      } else {
        secondi -= 1;
      }
    }, 1000);
    return () => clearInterval(id);
  });

  const VOCI_CASSETTA = [
    'Segnale di Pausa / Passo (M1)',
    '2 righe del Manuale Cervello (M1)',
    'Sguardo sostenibile sul punto neutro (M2)',
    'Mixer Voce e Bolla comoda (M2)',
    'Semaforo & 3 Porte SST (M3)',
    'Trailer 30s + Biglietto d’Uscita (M3)',
    'Contabilità Energetica & STOP/TIPP (M4)',
    'Telecamera Fatti & Dado 3 Piste (M4)',
    'Ruoli asimmetrici & Spezza la Catena (M5)',
    'Crash & Repair + DEAR MAN (M6)',
    '6 Cerchi & Legge F.R.I.E.S. (M7)',
    'Piano Cope Ahead (M8)',
  ];
  let cassetta = $state(VOCI_CASSETTA.slice(0, 3));
  function toggleCassetta(voce) {
    if (cassetta.includes(voce)) cassetta = cassetta.filter((x) => x !== voce);
    else if (cassetta.length < 6) cassetta = [...cassetta, voce];
  }
</script>

<div style="display: grid; gap: var(--s-4);">
  <section class="a3-scheda">
    <p class="eti">Aula 3 · Pronti da usare</p>
    <h2 class="display" style="font-size: var(--t-lg);">Meno spiegazioni, più pratica</h2>
    <p class="sotto piccolo">Una prova breve, una scheda da tenere. Si può parlare, scrivere, osservare o passare.</p>
  </section>

  <!-- Attività per ogni unità -->
  <section class="a3-scheda" aria-label="Proposte rapide per unità">
    <p class="eti">Proposte operative per unità (38 attività)</p>
    {#if unitaConProposte.length}
      <label class="campo">
        <span>Scegli l’unità</span>
        <select class="input" bind:value={unitaSceltaId}>
          {#each unitaConProposte as { m, u } (u.id)}
            <option value={u.id}>{m.numero} · {u.codice} · {u.titolo}</option>
          {/each}
        </select>
      </label>
      <div style="display: grid; gap: var(--s-2);">
        {#each proposte as p (p.id)}
          <details class="a3-box">
            <summary style="cursor: pointer; font-weight: 600;">
              {p.titoloBreve} <span class="sotto piccolo">({p.minuti})</span>
            </summary>
            <div style="margin-top: 8px;">
              <PropostaLaboratorioA3 proposta={p} schede={schedeTutte} unitaId={unitaSceltaId} {onApriScheda} />
            </div>
          </details>
        {/each}
      </div>
    {/if}
  </section>

  <!-- 3 strumenti rapidi inline -->
  <div class="a3-griglia-2">
    <section class="a3-scheda" id="a3-tool-batteria">
      <p class="eti">La batteria di adesso</p>
      <p class="sotto piccolo">Quanto spazio hai per questa attività? È un’indicazione, non un voto.</p>
      <label class="campo" for="a3-energia-rapida">
        <span>Energia disponibile: {energia}%</span>
        <input id="a3-energia-rapida" type="range" min="0" max="100" step="10" bind:value={energia} />
      </label>
      <div class="a3-testa-riga sotto piccolo">
        <span>Ho bisogno di ricaricare</span>
        <span>Ho energia disponibile</span>
      </div>
      <RiferimentiSchedeA3 testo="Conserva la tua scelta sulla scheda R4" schede={schedeTutte} {onApriScheda} />
    </section>

    <section class="a3-scheda" id="a3-tool-timer">
      <p class="eti">Trailer da 30 secondi</p>
      <p class="sotto piccolo">Una prima presentazione della tua passione, poi chiedi se l’altro vuole saperne di più.</p>
      <output class="a3-timer-cifra" aria-label="Secondi rimanenti">00:{String(secondi).padStart(2, '0')}</output>
      <p class="sotto piccolo" role="status">
        {secondi === 0 ? 'Tempo concluso. Ti va di continuare? Chiedilo all’altro.' : 'Il timer è facoltativo: puoi fermarti quando vuoi.'}
      </p>
      <div class="a3-azioni">
        <button type="button" class="btn pieno piccolo" disabled={secondi === 0} onclick={() => (timerAttivo = !timerAttivo)}>
          {timerAttivo ? 'Pausa' : 'Avvia'}
        </button>
        <button type="button" class="btn piccolo" onclick={() => { timerAttivo = false; secondi = 30; }}>Ricomincia</button>
      </div>
      <RiferimentiSchedeA3 testo="Prepara il tuo trailer sulla scheda R3" schede={schedeTutte} {onApriScheda} />
    </section>
  </div>

  <!-- Ruoli e Cassetta -->
  <section class="a3-scheda" id="a3-tool-ruoli">
    <p class="eti">Come vuoi partecipare?</p>
    <div class="a3-lab-scelte">
      {#each ['Attore', 'Osservatore', 'Sceneggiatore', 'Regista', 'Passo per ora'] as r (r)}
        <button type="button" class="a3-scelta-btn" aria-pressed={ruolo === r} onclick={() => (ruolo = r)}>{r}</button>
      {/each}
    </div>
    <p class="sotto piccolo" role="status">{ruolo ? `Hai scelto: ${ruolo}. Puoi cambiare idea.` : 'Scegli un ruolo; puoi anche osservare o passare.'}</p>
  </section>

  <section class="a3-scheda">
    <p class="eti">Cassetta degli attrezzi personali ({cassetta.length}/6 selezionati)</p>
    <p class="sotto piccolo">Scegli fino a 6 strategie tascabili a basso costo energetico da tenere a portata in aula.</p>
    <div class="a3-lab-scelte">
      {#each VOCI_CASSETTA as v (v)}
        {@const sel = cassetta.includes(v)}
        <button
          type="button"
          class="a3-scelta-btn"
          aria-pressed={sel}
          disabled={!sel && cassetta.length >= 6}
          onclick={() => toggleCassetta(v)}
        >
          {sel ? '✓ ' : '+ '}{v}
        </button>
      {/each}
    </div>
  </section>

  <!-- Schede introduttive rapide R1-R8 -->
  <section class="a3-scheda">
    <p class="eti">Schede introduttive rapide (R1–R8)</p>
    <div style="display: grid; gap: 8px;">
      {#each materialiRapidi as r (r.codice)}
        <details class="a3-box">
          <summary style="cursor: pointer; font-weight: 600;">
            {r.codice} · {r.titolo} <span class="sotto piccolo">({r.durata})</span>
          </summary>
          <div style="display: grid; gap: 8px; margin-top: 8px;">
            <p class="piccolo">{r.consegna}</p>
            <ol style="margin: 0; padding-left: 18px;">
              {#each r.passi as p, i (i)}<li class="piccolo">{p}</li>{/each}
            </ol>
            {#if onApriUnita}
              <button type="button" class="btn piccolo" onclick={() => onApriUnita(r.unitaId, r.codice)}>Apri {r.codice} nell’unità</button>
            {/if}
          </div>
        </details>
      {/each}
    </div>
  </section>

  <!-- Pause sensoriali rapide -->
  <section class="a3-scheda">
    <p class="eti">Pause sensoriali, TIPP e mindfulness ({catalogoPause.length})</p>
    <div class="a3-griglia-2">
      {#each catalogoPause as p (p.id)}
        <div class="a3-box">
          <div class="a3-testa-riga">
            <strong>{p.titolo}</strong>
            <span class="eti" style="color: var(--spot-testo);">{p.durata}</span>
          </div>
          <p class="piccolo">{p.istruzione}</p>
          <span class="sotto piccolo">{p.tipo} · {p.fonte}</span>
        </div>
      {/each}
    </div>
  </section>
</div>
