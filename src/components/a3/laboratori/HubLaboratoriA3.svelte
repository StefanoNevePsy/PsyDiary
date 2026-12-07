<script>
  import { untrack } from 'svelte';
  import LaboratorioInterattivoA3 from './LaboratorioInterattivoA3.svelte';
  import MiniaturaModuloA3 from '../MiniaturaModuloA3.svelte';

  let { moduliLab = [], moduloIniziale = 'mod-1' } = $props();
  let selezionatoId = $state(untrack(() => moduloIniziale));

  const COLORI = {
    'mod-1': '#30747f', 'mod-2': '#b07a20', 'mod-3': '#488055', 'mod-4': '#c74a31',
    'mod-5': '#834d7e', 'mod-6': '#375587', 'mod-7': '#a93279', 'mod-8': '#0e6655',
  };

  $effect(() => {
    if (moduloIniziale && moduliLab.some((m) => m.moduloId === moduloIniziale)) {
      selezionatoId = moduloIniziale;
    }
  });

  const labAttivo = $derived(
    moduliLab.find((m) => m.moduloId === selezionatoId) || moduliLab[0] || null
  );
</script>

<div style="display: grid; gap: var(--s-4);">
  <section class="a3-lab-hub no-stampa" aria-label="Scegli il modulo del laboratorio">
    {#each moduliLab as lab (lab.moduloId)}
      {@const attivo = lab.moduloId === labAttivo?.moduloId}
      {@const totaleCasi = (lab.attivita || []).reduce((acc, a) => acc + (a.casi || []).length, 0)}
      <button
        type="button"
        class="a3-lab-card"
        style={`--mod-col: ${COLORI[lab.moduloId] || 'var(--spot)'};`}
        aria-pressed={attivo}
        onclick={() => (selezionatoId = lab.moduloId)}
      >
        <MiniaturaModuloA3 moduloId={lab.moduloId} colore={COLORI[lab.moduloId]} dimensione="sm" />
        <div style="display: grid; gap: 3px; flex: 1; min-width: 0;">
          <div class="a3-testa-riga">
            <span class="eti" style={`color: ${COLORI[lab.moduloId] || 'var(--spot-testo)'};`}>{lab.codice}</span>
            <span class="sotto piccolo">{lab.attivita.length} att. · {totaleCasi} stimoli</span>
          </div>
          <strong class="piccolo">{lab.titolo}</strong>
          <span class="sotto piccolo">{lab.sottotitolo}</span>
        </div>
      </button>
    {/each}
  </section>

  {#if labAttivo}
    <p class="a3-box sotto piccolo no-stampa">{labAttivo.descrizioneUso}</p>
    {#key labAttivo.moduloId}
      <LaboratorioInterattivoA3 laboratorio={labAttivo} />
    {/key}
  {/if}
</div>
