<script>
  import IllustrazioniA3 from './IllustrazioniA3.svelte';

  let {
    modulo,
    unita,
    capitolo = null,
    materialiPreSeduta = [],
    checklistStato = {},
    onToggleChecklist,
    onApriProiettore,
    onVaiInAula,
    onVaiMateriali,
  } = $props();
</script>

<div style="display: grid; gap: var(--s-4);">
  <!-- 1. CHECKLIST RAPIDA + OBIETTIVI OSSERVABILI -->
  <section class="a3-scheda" aria-label="Preparazione rapida">
    <div class="a3-griglia-2">
      <div>
        <p class="eti" style="margin-bottom: 8px;">Cosa preparare prima di entrare</p>
        <ul class="a3-checklist">
          {#each materialiPreSeduta as mat (mat.id)}
            {@const spuntato = !!checklistStato[mat.id]}
            <li>
              <button
                type="button"
                class="a3-check-btn"
                aria-pressed={spuntato}
                onclick={() => onToggleChecklist?.(mat.id)}
              >
                <span aria-hidden="true">{spuntato ? '☑' : '☐'}</span>
                <span class="piccolo">{mat.testo}</span>
              </button>
            </li>
          {/each}
        </ul>
      </div>
      <div>
        <p class="eti" style="margin-bottom: 8px;">Obiettivi osservabili (senza forzature)</p>
        <ul style="margin: 0; padding-left: 18px; display: grid; gap: 6px;">
          {#each unita.obiettiviOsservabili || [] as ob, i (i)}
            <li class="piccolo">{ob}</li>
          {/each}
        </ul>
      </div>
    </div>
  </section>

  <!-- 2. COSA SPIEGARE AI RAGAZZI (11–16 ANNI) -->
  {#if capitolo?.concettiDaSpiegareInSeduta?.length}
    <section class="a3-scheda" aria-label="Cosa spiegare al gruppo">
      <p class="eti">Cosa spiegare in aula · Parole pronte (11–16 anni)</p>
      {#each capitolo.concettiDaSpiegareInSeduta as conc, cIdx (cIdx)}
        <article class="a3-box">
          <h3 class="display" style="font-size: var(--t-md);">
            <span class="a3-num-spot">{String(cIdx + 1).padStart(2, '0')} ·</span> {conc.titolo}
          </h3>
          <div class="a3-griglia-2">
            <div>
              <span class="eti">Come dirlo al gruppo</span>
              <p class="piccolo" style="font-style: italic; margin-top: 4px;">{conc.comeSpiegarloAiRagazzi}</p>
            </div>
            <div>
              <span class="eti">Esempio concreto</span>
              <p class="piccolo" style="margin-top: 4px;">{conc.esempioAdolescenti}</p>
            </div>
          </div>
          <details>
            <summary class="piccolo sotto" style="cursor: pointer;">Razionale clinico</summary>
            <p class="piccolo sotto" style="margin-top: 6px;">{conc.spiegazioneConduttore}</p>
          </details>
        </article>
      {/each}
    </section>
  {/if}

  <!-- 3. LAVAGNA VISIVA & COPIONE A/B -->
  <section class="a3-scheda" aria-label="Lavagna e copione">
    <div class="a3-testa-riga">
      <p class="eti">Lavagna visiva SST &amp; Modellamento A/B (25–55 min)</p>
      <button type="button" class="btn piccolo" onclick={onApriProiettore}>Proietta lavagna</button>
    </div>

    <div class="a3-lavagna retino">
      <h3 class="display" style="font-size: var(--t-lg);">{unita.lavagnaSST.titolo}</h3>
      <ol class="a3-passi-num">
        {#each unita.lavagnaSST.passiChiave || [] as p, i (i)}
          <li>
            <span class="a3-num-spot">{String(i + 1).padStart(2, '0')}</span>
            <span>{p}</span>
          </li>
        {/each}
      </ol>
    </div>

    <details>
      <summary style="cursor: pointer; font-weight: 600;">
        Copione conduttori A/B · <span class="sotto">{unita.modellamentoAB.scenario}</span>
      </summary>
      <div style="display: grid; gap: var(--s-3); margin-top: var(--s-3);">
        {#if unita.lavagnaSST.voceDelGruppo?.length}
          <div class="a3-box a3-box-tratteggiato">
            <span class="eti">Spunti «La voce del gruppo»</span>
            <ul style="margin: 0; padding-left: 18px;">
              {#each unita.lavagnaSST.voceDelGruppo as v, i (i)}
                <li class="piccolo" style="font-style: italic;">{v}</li>
              {/each}
            </ul>
          </div>
        {/if}
        <div class="a3-griglia-2">
          <div class="a3-box">
            <span class="eti" style="color: var(--spot-testo);">{unita.modellamentoAB.disfunzionale.titolo}</span>
            <ul style="margin: 0; padding-left: 18px; display: grid; gap: 4px;">
              {#each unita.modellamentoAB.disfunzionale.battute || [] as b, i (i)}
                <li class="piccolo">
                  <strong>{b.ruolo}:</strong> {b.testo}
                  {#if b.notaRegia}<span class="sotto"> (Regia: {b.notaRegia})</span>{/if}
                </li>
              {/each}
            </ul>
            <p class="piccolo sotto"><strong>Analisi col gruppo:</strong> {unita.modellamentoAB.disfunzionale.analisiGruppo}</p>
          </div>
          <div class="a3-box" style="border-color: var(--g-verde);">
            <span class="eti" style="color: var(--g-verde);">{unita.modellamentoAB.funzionale.titolo}</span>
            <ul style="margin: 0; padding-left: 18px; display: grid; gap: 4px;">
              {#each unita.modellamentoAB.funzionale.battute || [] as b, i (i)}
                <li class="piccolo">
                  <strong style="color: var(--spot-testo);">{b.ruolo}:</strong> {b.testo}
                  {#if b.notaRegia}<span class="sotto"> (Regia: {b.notaRegia})</span>{/if}
                </li>
              {/each}
            </ul>
            <p class="piccolo sotto"><strong>Analisi col gruppo:</strong> {unita.modellamentoAB.funzionale.analisiGruppo}</p>
          </div>
        </div>
      </div>
    </details>
  </section>

  <!-- 4. SCHEMA VISIVO -->
  <section class="a3-scheda" aria-label="Schema visivo">
    <IllustrazioniA3 moduloId={modulo.id} unitaId={unita.id} />
  </section>

  <!-- 5. ATTENZIONI CLINICHE, TEORIA ESTESA E FONTI -->
  <section class="a3-scheda" aria-label="Approfondimento e attenzioni cliniche">
    {#if capitolo?.erroriCliniciDaEvitare?.length}
      <div>
        <p class="eti" style="margin-bottom: 6px;">Attenzioni cliniche · Cosa evitare</p>
        <ul style="margin: 0; padding-left: 18px; display: grid; gap: 4px;">
          {#each capitolo.erroriCliniciDaEvitare as err, eIdx (eIdx)}
            <li class="piccolo"><strong style="color: var(--spot-testo);">Attenzione:</strong> {err}</li>
          {/each}
        </ul>
      </div>
    {/if}

    <details>
      <summary style="cursor: pointer; font-weight: 600;">
        Capitolo teorico esteso ({unita.codice}) · <span class="sotto">{capitolo ? capitolo.titoloCapitolo : 'Inquadramento teorico'}</span>
      </summary>
      <div style="display: grid; gap: var(--s-3); margin-top: var(--s-3);">
        {#if capitolo}
          {#each capitolo.paragrafiTeorici as par, pIdx (pIdx)}
            <div class="a3-box">
              <h4 class="display" style="font-size: var(--t-md);">{par.titolo}</h4>
              <p class="piccolo">{par.testo}</p>
            </div>
          {/each}
        {:else}
          <div class="a3-box">
            <span class="eti" style="color: var(--spot-testo);">Inquadramento teorico</span>
            <p class="piccolo">{unita.sintesiTeorica}</p>
          </div>
          <div class="a3-box">
            <span class="eti" style="color: var(--spot-testo);">Integrazione clinica A3</span>
            <p class="piccolo">{unita.notaIntegrazioneA3}</p>
          </div>
        {/if}
      </div>
    </details>

    <details>
      <summary style="cursor: pointer; font-weight: 600;">
        Fonti e riferimenti dai manuali · <span class="sotto">{unita.passiSST}</span>
      </summary>
      <div style="display: grid; gap: 8px; margin-top: var(--s-3);">
        <p class="sotto piccolo">{unita.lavagnaSST.riferimentoAppendice}</p>
        {#if capitolo}
          {#each capitolo.approfondimentiDaiManuali as app, aIdx (aIdx)}
            <div class="a3-box">
              <span class="eti" style="color: var(--spot-testo);">[FONTE WORKSPACE] · {app.manuale}</span>
              <strong>{app.concettoChiave}</strong>
              <p class="piccolo">{app.contenutoTeorico}</p>
            </div>
          {/each}
        {/if}
        {#each unita.fonti || [] as f, fIdx (fIdx)}
          <div class="a3-box">
            <span class="eti" style="color: var(--spot-testo);">
              {f.tipo === 'WORKSPACE' ? '[FONTE WORKSPACE]' : '[INTEGRAZIONE CLINICA A3]'}
            </span>
            <strong>{f.titolo}</strong>
            <p class="piccolo">{f.dettaglio}</p>
          </div>
        {/each}
      </div>
    </details>
  </section>

  <!-- 6. PASSAGGIO IN AULA -->
  <div class="a3-scheda a3-testa-riga no-stampa">
    <div>
      <span class="mano">pronto per il gruppo</span>
      <h3 class="display" style="font-size: var(--t-md);">Passa alla conduzione in aula di {unita.codice}</h3>
    </div>
    <div class="a3-azioni">
      <button type="button" class="btn pieno" onclick={onVaiInAula}>Vai a In aula</button>
      <button type="button" class="btn" onclick={onVaiMateriali}>Apri materiali</button>
    </div>
  </div>
</div>
