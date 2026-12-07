<script>
  // Vignetta SVG leggera per i moduli del Protocollo A3 (nessuna dipendenza dai dati statici).
  let { moduloId = 'mod-1', colore = '', dimensione = 'md' } = $props();

  const COLORI_DEFAULT = {
    'mod-1': '#30747f',
    'mod-2': '#b07a20',
    'mod-3': '#488055',
    'mod-4': '#c74a31',
    'mod-5': '#834d7e',
    'mod-6': '#375587',
    'mod-7': '#a93279',
    'mod-8': '#0e6655',
  };
  const px = $derived(dimensione === 'sm' ? 38 : dimensione === 'lg' ? 68 : 52);
  const col = $derived(colore || COLORI_DEFAULT[moduloId] || 'var(--spot)');
</script>

<svg
  viewBox="0 0 88 88"
  width={px}
  height={px}
  class="miniatura-a3"
  style={`--mod-col: ${col};`}
  aria-hidden="true"
>
  <circle cx="44" cy="44" r="32" fill="color-mix(in oklch, var(--mod-col) 15%, transparent)" />
  {#if moduloId === 'mod-1'}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <circle cx="44" cy="44" r="26" stroke-dasharray="3 2" />
      <polygon points="44,20 52,40 68,44 52,50 44,68 36,50 20,44 36,40" fill="color-mix(in oklch, var(--mod-col) 30%, transparent)" stroke="var(--mod-col)" stroke-width="2" />
      <circle cx="44" cy="44" r="4" fill="var(--mod-col)" stroke="none" />
    </g>
  {:else if moduloId === 'mod-2'}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <rect x="18" y="24" width="34" height="24" rx="6" fill="var(--carta)" />
      <path d="M 26 48 L 22 56 L 34 48" fill="var(--carta)" />
      <circle cx="29" cy="36" r="2.2" fill="var(--mod-col)" stroke="none" />
      <circle cx="35" cy="36" r="2.2" fill="var(--inchiostro)" stroke="none" />
      <circle cx="41" cy="36" r="2.2" fill="var(--inchiostro)" stroke="none" />
      <path d="M 58 30 C 66 36, 66 52, 58 58" stroke="var(--mod-col)" stroke-width="2.2" stroke-linecap="round" />
      <path d="M 64 24 C 75 34, 75 54, 64 64" stroke="var(--mod-col)" stroke-width="1.6" stroke-dasharray="2 3" stroke-linecap="round" />
    </g>
  {:else if moduloId === 'mod-3'}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <rect x="34" y="16" width="20" height="56" rx="10" fill="var(--carta)" />
      <circle cx="44" cy="28" r="5" fill="#3f7a4d" stroke="none" />
      <circle cx="44" cy="44" r="5" fill="#b07a20" stroke="none" />
      <circle cx="44" cy="60" r="5" fill="#b23a23" stroke="none" />
      <path d="M 16 44 L 30 44 M 58 44 L 72 44" stroke="var(--mod-col)" stroke-width="2" stroke-linecap="round" />
    </g>
  {:else if moduloId === 'mod-4'}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <rect x="24" y="24" width="26" height="42" rx="5" fill="var(--carta)" />
      <rect x="31" y="19" width="12" height="5" rx="2" fill="var(--inchiostro)" />
      <rect x="28" y="46" width="18" height="16" rx="2" fill="#3f7a4d" stroke="none" />
      <rect x="28" y="34" width="18" height="9" rx="2" fill="#b07a20" stroke="none" />
      <path d="M 62 22 L 62 58" stroke="var(--mod-col)" stroke-width="3.5" stroke-linecap="round" />
      <circle cx="62" cy="62" r="6" fill="var(--mod-col)" stroke="none" />
    </g>
  {:else if moduloId === 'mod-5'}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <line x1="28" y1="28" x2="60" y2="28" stroke="var(--mod-col)" />
      <line x1="60" y1="28" x2="60" y2="60" stroke="var(--mod-col)" />
      <line x1="60" y1="60" x2="28" y2="60" stroke="var(--mod-col)" />
      <line x1="28" y1="60" x2="28" y2="28" stroke="var(--mod-col)" />
      <line x1="28" y1="28" x2="60" y2="60" stroke-dasharray="2 2" />
      <circle cx="28" cy="28" r="7" fill="var(--carta)" />
      <circle cx="60" cy="28" r="7" fill="var(--carta)" />
      <circle cx="60" cy="60" r="7" fill="var(--carta)" />
      <circle cx="28" cy="60" r="7" fill="var(--mod-col)" stroke="none" />
    </g>
  {:else if moduloId === 'mod-6'}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <path d="M 16 58 Q 44 24 72 58" stroke-width="2.2" />
      <path d="M 16 58 L 72 58" stroke-dasharray="3 2" />
      <path d="M 41 32 L 46 42 L 42 48 L 47 58" stroke="var(--mod-col)" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="26" cy="48" r="4" fill="var(--inchiostro)" stroke="none" />
      <circle cx="62" cy="48" r="4" fill="var(--inchiostro)" stroke="none" />
    </g>
  {:else if moduloId === 'mod-7'}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <circle cx="44" cy="44" r="28" stroke-dasharray="2 2" />
      <circle cx="44" cy="44" r="20" />
      <circle cx="44" cy="44" r="12" stroke="var(--mod-col)" stroke-width="2" />
      <circle cx="44" cy="44" r="5" fill="var(--mod-col)" stroke="none" />
    </g>
  {:else}
    <g stroke="var(--inchiostro)" stroke-width="1.8" fill="none">
      <rect x="20" y="32" width="48" height="32" rx="6" fill="var(--carta)" />
      <path d="M 34 32 L 34 25 C 34 22, 54 22, 54 25 L 54 32" />
      <line x1="20" y1="45" x2="68" y2="45" stroke="var(--mod-col)" stroke-width="2" />
      <rect x="40" y="41" width="8" height="8" rx="2" fill="var(--mod-col)" stroke="none" />
    </g>
  {/if}
</svg>

<style>
  .miniatura-a3 {
    flex: none;
    display: block;
    border-radius: 12px;
    border: 1.5px solid color-mix(in oklch, var(--mod-col) 48%, var(--matita));
    background: var(--carta);
  }
</style>
