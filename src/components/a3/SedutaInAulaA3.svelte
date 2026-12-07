<script>
  import PropostaLaboratorioA3 from './PropostaLaboratorioA3.svelte';
  import RiferimentiSchedeA3 from './RiferimentiSchedeA3.svelte';

  let {
    unita,
    fasciaEta = 'tutte',
    blocchi = [],
    catalogoPause = [],
    proposteUnita = [],
    schede = [],
    bloccoTimerIdx = 0,
    secondiRimanenti = 1500,
    timerInCorso = false,
    onSelezionaBloccoTimer,
    onToggleTimer,
    onAzzeraTimer,
    onApriProiettore,
    onApriLaboratorio,
    onApriScheda,
    onApriStrumento,
    onVaiChiudi,
  } = $props();

  let filtroPausa = $state('tutte');
  const pauseFiltrate = $derived(
    filtroPausa === 'tutte' ? catalogoPause : catalogoPause.filter((p) => p.tipo === filtroPausa)
  );

  function formatTimer(secondiTotali) {
    const sec = Math.max(0, Math.floor(Number(secondiTotali) || 0));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function trovaProposta(passo) {
    return (
      proposteUnita.find(
        (p) => p.titoloOriginale === passo.titolo && p.descrizioneOriginale === passo.descrizione
      ) ||
      proposteUnita.find((p) => p.titoloOriginale === passo.titolo) ||
      null
    );
  }
</script>

<div style="display: grid; gap: var(--s-4);">
  <!-- 1. BARRA REGIA 120 MINUTI -->
  <section class="a3-regia no-stampa" aria-label="Scaletta 120 minuti e timer">
    <div class="a3-timer-riga">
      <div class="a3-azioni">
        <span class="a3-timer-cifra" aria-live="off">{formatTimer(secondiRimanenti)}</span>
        <button
          type="button"
          class="btn"
          class:spot={timerInCorso}
          class:pieno={!timerInCorso}
          onclick={onToggleTimer}
        >
          {timerInCorso ? 'Pausa' : 'Avvia'}
        </button>
        <button type="button" class="btn piccolo" onclick={onAzzeraTimer}>Azzera blocco</button>
      </div>
      <div class="a3-azioni">
        <button type="button" class="btn" onclick={onApriLaboratorio}>Laboratorio interattivo</button>
        <button type="button" class="btn" onclick={onApriProiettore}>Proietta lavagna</button>
      </div>
    </div>

    {#if secondiRimanenti === 0}
      <p class="piccolo" role="status" style="color: var(--spot-testo); font-weight: 600;">
        Tempo del blocco concluso ({blocchi[bloccoTimerIdx]?.etichetta}). Puoi passare al blocco successivo.
      </p>
    {/if}

    <div class="a3-blocchi" role="group" aria-label="Blocchi della seduta da 120 minuti">
      {#each blocchi as b, i (b.id)}
        <button
          type="button"
          class="a3-blocco-btn"
          aria-pressed={bloccoTimerIdx === i}
          onclick={() => onSelezionaBloccoTimer?.(i, b.durataMin)}
        >
          <span class="eti" style="color: var(--spot-testo);">{b.minuti}</span>
          <strong class="piccolo">{b.etichetta}</strong>
        </button>
      {/each}
    </div>
    {#if blocchi[bloccoTimerIdx]}
      <p class="sotto piccolo">{blocchi[bloccoTimerIdx].descrizione}</p>
    {/if}
  </section>

  <!-- 2. ATTIVITÀ DEL LABORATORIO -->
  <section class="a3-scheda" aria-label="Attività in aula">
    <p class="eti">Attività del laboratorio (65–110 min)</p>
    <div style="display: grid; gap: var(--s-3);">
      {#each unita.laboratorio || [] as passo, idx (idx)}
        {@const proposta = trovaProposta(passo)}
        <article class="a3-box" id={proposta?.id}>
          <div class="a3-testa-riga">
            <h3 class="display" style="font-size: var(--t-md);">
              <span class="a3-num-spot">{String(idx + 1).padStart(2, '0')} ·</span>
              <RiferimentiSchedeA3 testo={proposta?.titoloBreve || passo.titolo} {schede} unitaId={unita.id} {onApriScheda} />
            </h3>
            <span class="eti" style="color: var(--spot-testo);">{passo.minuti}</span>
          </div>

          {#if proposta}
            <PropostaLaboratorioA3
              {proposta}
              {schede}
              unitaId={unita.id}
              {onApriScheda}
              {onApriStrumento}
            />
          {/if}

          <details open={!proposta}>
            <summary class="piccolo" style="cursor: pointer; font-weight: 600;">Consegna originale e adattamenti per età</summary>
            <div style="display: grid; gap: 8px; margin-top: 8px;">
              <p class="piccolo"><RiferimentiSchedeA3 testo={passo.descrizione} {schede} unitaId={unita.id} {onApriScheda} /></p>
              <div class="a3-griglia-2">
                {#if fasciaEta === 'tutte' || fasciaEta === '11-13'}
                  <div class="a3-box">
                    <span class="eti">11–13 anni</span>
                    <p class="piccolo"><RiferimentiSchedeA3 testo={passo.adattamento11_13} {schede} unitaId={unita.id} {onApriScheda} /></p>
                  </div>
                {/if}
                {#if fasciaEta === 'tutte' || fasciaEta === '14-16'}
                  <div class="a3-box">
                    <span class="eti">14–16 anni</span>
                    <p class="piccolo"><RiferimentiSchedeA3 testo={passo.adattamento14_16} {schede} unitaId={unita.id} {onApriScheda} /></p>
                  </div>
                {/if}
              </div>
            </div>
          </details>
        </article>
      {/each}
    </div>
  </section>

  <!-- 3. MISSIONE SETTIMANALE SU 3 LIVELLI -->
  <section class="a3-scheda" aria-label="Missione settimanale">
    <p class="eti">Missione settimanale a 3 livelli (110–120 min)</p>
    <div class="a3-griglia-2">
      <div class="a3-box">
        <span class="eti" style="color: var(--g-verde);">1 · Osservare</span>
        <p class="piccolo"><RiferimentiSchedeA3 testo={unita.missioni.osservare} {schede} unitaId={unita.id} {onApriScheda} /></p>
      </div>
      <div class="a3-box">
        <span class="eti" style="color: var(--g-arancio);">2 · Provare con supporto</span>
        <p class="piccolo"><RiferimentiSchedeA3 testo={unita.missioni.provareConSupporto} {schede} unitaId={unita.id} {onApriScheda} /></p>
      </div>
      <div class="a3-box">
        <span class="eti" style="color: var(--spot-testo);">3 · Sperimentare in sicurezza</span>
        <p class="piccolo"><RiferimentiSchedeA3 testo={unita.missioni.sperimentareInSicurezza} {schede} unitaId={unita.id} {onApriScheda} /></p>
      </div>
    </div>
  </section>

  <!-- 4. PAUSE DI REGOLAZIONE -->
  <details class="a3-scheda">
    <summary style="cursor: pointer; font-weight: 600;">
      Catalogo pause di regolazione (55–65 min) · <span class="sotto">{catalogoPause.length} opzioni</span>
    </summary>
    <div style="display: grid; gap: var(--s-3); margin-top: var(--s-3);">
      <div class="a3-azioni" role="group" aria-label="Filtra tipo di pausa">
        {#each ['tutte', 'Somatica / TIPP', 'Mindfulness Pontis', 'Quiete Sensoriale'] as tipo (tipo)}
          <button
            type="button"
            class="btn piccolo"
            class:pieno={filtroPausa === tipo}
            aria-pressed={filtroPausa === tipo}
            onclick={() => (filtroPausa = tipo)}
          >
            {tipo === 'tutte' ? 'Tutte' : tipo}
          </button>
        {/each}
      </div>
      {#each pauseFiltrate as p (p.id)}
        <div class="a3-box">
          <div class="a3-testa-riga">
            <strong>{p.titolo}</strong>
            <span class="eti" style="color: var(--spot-testo);">{p.durata} · {p.tipo}</span>
          </div>
          <p class="piccolo">{p.istruzione}</p>
          <span class="sotto piccolo">Fonte: {p.fonte}</span>
        </div>
      {/each}
    </div>
  </details>

  <!-- 5. PASSAGGIO A CHIUDI -->
  <div class="a3-scheda a3-testa-riga no-stampa">
    <div>
      <span class="mano">fine dell’incontro</span>
      <h3 class="display" style="font-size: var(--t-md);">Registra osservazioni V/P/X e chiudi la seduta</h3>
    </div>
    <button type="button" class="btn pieno" onclick={onVaiChiudi}>Vai a Chiudi seduta</button>
  </div>
</div>
