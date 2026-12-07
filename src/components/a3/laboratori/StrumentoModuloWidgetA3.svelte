<script>
  // I 6 strumenti tattili dei laboratori M1–M8.
  let { strumento, onCambiaCassetta = null } = $props();

  const ASSI_SPETTRO = [
    { id: 'focus', nome: 'Focus profondo (monotropismo)' },
    { id: 'sensoriale', nome: 'Sensibilità a suoni e luci' },
    { id: 'struttura', nome: 'Bisogno di scaletta chiara' },
    { id: 'sociale', nome: 'Socialità 1-a-1 vs gruppo' },
    { id: 'movimento', nome: 'Movimento / Stimming utile' },
    { id: 'recupero', nome: 'Tempo di ricarica solitaria' },
  ];

  const EVENTI_BATTERIA = [
    { label: 'Corridoio o mensa rumorosa', delta: -15 },
    { label: 'Cambio programma improvviso', delta: -20 },
    { label: 'Verifica o interrogazione', delta: -15 },
    { label: 'Mascheramento sociale lungo', delta: -25 },
    { label: 'Cuffie antirumore 10 min', delta: +15 },
    { label: 'Pausa nell’angolo quieto', delta: +15 },
    { label: 'Interesse speciale / hobby', delta: +20 },
    { label: 'Acqua fresca e respiro 4-6', delta: +10 },
  ];

  const RUOLI_PARTY = [
    { nome: 'Architetto', compito: 'Disegna e progetta sul foglio (non tocca i pezzi di costruzione).' },
    { nome: 'Magazziniere', compito: 'Conta, custodisce e passa i pezzi richiesti uno alla volta.' },
    { nome: 'Costruttore', compito: 'Assembla concretamente i materiali seguendo il progetto.' },
    { nome: 'Time Keeper', compito: 'Tiene il tempo visibile e ricorda le pause prima del picco.' },
    { nome: 'Osservatore / Pass', compito: 'Osserva con la griglia, segnala quando serve spazio o passa.' },
  ];

  const CARTE_IMPREVISTO = [
    'Regola Variabile: per 60 secondi si comunica solo con gesti o parole scritte.',
    'Imprevisto: avete perso 1 pezzo lungo — sostituite con due pezzi corti.',
    'Pausa di squadra: 20 secondi di silenzio per ricontrollare il piano.',
    'Scambio di mano: per questo turno si usa solo la mano non dominante.',
    'Rischio caos: il Time Keeper verifica se tutti hanno spazio sul tavolo.',
  ];

  const VOCI_CASSETTA = [
    { id: 'patto', label: 'Segnale di Pausa / Passo (M1)' },
    { id: 'manuale', label: '2 righe del Manuale Cervello (M1)' },
    { id: 'sguardo', label: 'Sguardo sostenibile sul punto neutro (M2)' },
    { id: 'mixer', label: 'Mixer Voce e Bolla comoda (M2)' },
    { id: 'porte', label: 'Semaforo & 3 Porte SST (M3)' },
    { id: 'trailer', label: 'Trailer da 30 secondi + Biglietto d’Uscita (M3)' },
    { id: 'batteria', label: 'Contabilità Energetica & STOP/TIPP (M4)' },
    { id: 'dado', label: 'Telecamera Fatti & Dado 3 Piste (M4)' },
    { id: 'party', label: 'Ruoli chiari & Spezza la Catena (M5)' },
    { id: 'repair', label: 'Crash & Repair + DEAR MAN (M6)' },
    { id: 'cerchi', label: '6 Cerchi & Legge F.R.I.E.S. (M7)' },
    { id: 'piano', label: 'Piano Cope Ahead (M8)' },
  ];

  // 1. Spettro profilo (M1)
  let assi = $state({ focus: 4, sensoriale: 4, struttura: 4, sociale: 3, movimento: 3, recupero: 5 });
  // 2. Mixer voce (M2)
  let volume = $state(3);
  let velocita = $state('Media');
  let bolla = $state('Braccio');
  // 3. Trailer & Gettoni (M3)
  let secTrailer = $state(30);
  let trailerAttivo = $state(false);
  let gettoni = $state([]);

  $effect(() => {
    if (!trailerAttivo) return;
    const t = setInterval(() => {
      if (secTrailer <= 1) {
        trailerAttivo = false;
        secTrailer = 0;
      } else {
        secTrailer -= 1;
      }
    }, 1000);
    return () => clearInterval(t);
  });

  // 4. Batteria & Termometro (M4)
  let energia = $state(75);
  let termometro = $state(2);
  // 5. Party Ruoli & Imprevisti (M5)
  let ruoliScelti = $state(['Architetto']);
  let imprevistoIdx = $state(0);
  // 6. Cassetta Builder (M8)
  let cassettaScelti = $state([
    'Segnale di Pausa / Passo (M1)',
    'Contabilità Energetica & STOP/TIPP (M4)',
    'Telecamera Fatti & Dado 3 Piste (M4)',
  ]);
</script>

{#if strumento === 'spettro_profilo'}
  <section class="a3-box" aria-label="Ruota interattiva del profilo">
    <strong class="piccolo">Ruota del Profilo (1 = poco presente ora · 5 = molto presente)</strong>
    <div style="display: grid; gap: 8px;">
      {#each ASSI_SPETTRO as a (a.id)}
        <div class="a3-testa-riga">
          <span class="piccolo">{a.nome}</span>
          <div class="a3-azioni" role="group" aria-label={a.nome}>
            {#each [1, 2, 3, 4, 5] as n (n)}
              <button
                type="button"
                class="btn piccolo"
                class:pieno={assi[a.id] === n}
                aria-pressed={assi[a.id] === n}
                onclick={() => (assi = { ...assi, [a.id]: n })}
              >{n}</button>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </section>
{:else if strumento === 'mixer_voce'}
  <section class="a3-box" aria-label="Mixer della voce e della bolla">
    <strong class="piccolo">Mixer Voce &amp; Bolla</strong>
    <div class="a3-testa-riga">
      <span class="piccolo">Volume: {volume}/5</span>
      <div class="a3-azioni">
        {#each [1, 2, 3, 4, 5] as v (v)}
          <button type="button" class="btn piccolo" class:pieno={volume === v} aria-pressed={volume === v} onclick={() => (volume = v)}>{v}</button>
        {/each}
      </div>
    </div>
    <div class="a3-testa-riga">
      <span class="piccolo">Velocità</span>
      <div class="a3-azioni">
        {#each ['Lenta', 'Media', 'Veloce'] as vel (vel)}
          <button type="button" class="btn piccolo" class:pieno={velocita === vel} aria-pressed={velocita === vel} onclick={() => (velocita = vel)}>{vel}</button>
        {/each}
      </div>
    </div>
    <div class="a3-testa-riga">
      <span class="piccolo">Distanza bolla</span>
      <div class="a3-azioni">
        {#each ['Stretta', 'Braccio', 'Larga'] as b (b)}
          <button type="button" class="btn piccolo" class:pieno={bolla === b} aria-pressed={bolla === b} onclick={() => (bolla = b)}>{b}</button>
        {/each}
      </div>
    </div>
  </section>
{:else if strumento === 'trailer_gettoni'}
  <section class="a3-box" aria-label="Timer Trailer 30 secondi e Torre dei Gettoni">
    <div class="a3-testa-riga">
      <strong class="piccolo">Trailer 30s &amp; Torre dei Gettoni</strong>
      <span class="a3-timer-cifra" style="font-size: 1.5rem;">{secTrailer}s</span>
    </div>
    <div class="a3-azioni">
      <button type="button" class="btn pieno piccolo" onclick={() => (trailerAttivo = !trailerAttivo)}>
        {trailerAttivo ? 'Pausa' : 'Avvia 30s'}
      </button>
      <button type="button" class="btn piccolo" onclick={() => { trailerAttivo = false; secTrailer = 30; }}>30s</button>
    </div>
    <div class="a3-lab-scelte">
      <button type="button" class="a3-scelta-btn" onclick={() => (gettoni = [...gettoni, 'Domanda (Blu)'].slice(-10))}>+ Gettone Domanda</button>
      <button type="button" class="a3-scelta-btn" onclick={() => (gettoni = [...gettoni, 'Risposta (Verde)'].slice(-10))}>+ Gettone Risposta</button>
      <button type="button" class="a3-scelta-btn" onclick={() => (gettoni = [...gettoni, 'Aggancio (Giallo)'].slice(-10))}>+ Gettone Aggancio</button>
      <button type="button" class="a3-scelta-btn" onclick={() => (gettoni = [])}>Svuota torre</button>
    </div>
    <p class="sotto piccolo" aria-live="polite">
      {gettoni.length === 0 ? 'Torre vuota: alterna i gettoni tra chi parla e chi ascolta.' : `Torre (${gettoni.length}): ${gettoni.join(' · ')}`}
    </p>
  </section>
{:else if strumento === 'batteria_energia'}
  <section class="a3-box" aria-label="Simulatore batteria e termometro">
    <div class="a3-testa-riga">
      <strong class="piccolo">Batteria {energia}% · Termometro {termometro}/5</strong>
      <button type="button" class="btn piccolo" onclick={() => { energia = 75; termometro = 2; }}>Reset</button>
    </div>
    <div style="width: 100%; height: 10px; border-radius: 5px; background: var(--carta-3); overflow: hidden;" aria-hidden="true">
      <div style={`height: 100%; width: ${energia}%; background: var(--spot); transition: width 160ms;`}></div>
    </div>
    <div class="a3-lab-scelte">
      {#each EVENTI_BATTERIA as ev (ev.label)}
        <button type="button" class="a3-scelta-btn" onclick={() => (energia = Math.max(0, Math.min(100, energia + ev.delta)))}>
          {ev.label} ({ev.delta > 0 ? `+${ev.delta}%` : `${ev.delta}%`})
        </button>
      {/each}
    </div>
    <div class="a3-testa-riga">
      <span class="piccolo">Termometro adesso:</span>
      <div class="a3-azioni">
        {#each [0, 1, 2, 3, 4, 5] as n (n)}
          <button type="button" class="btn piccolo" class:pieno={termometro === n} aria-pressed={termometro === n} onclick={() => (termometro = n)}>{n}</button>
        {/each}
      </div>
    </div>
  </section>
{:else if strumento === 'party_ruoli'}
  <section class="a3-box" aria-label="Ruoli del party e carte imprevisto">
    <div class="a3-testa-riga">
      <strong class="piccolo">Ruoli di Squadra (scegli o osserva)</strong>
      <button type="button" class="btn piccolo" onclick={() => (imprevistoIdx = (imprevistoIdx + 1) % CARTE_IMPREVISTO.length)}>
        Pesca Imprevisto
      </button>
    </div>
    <div class="a3-lab-scelte">
      {#each RUOLI_PARTY as r (r.nome)}
        {@const attivo = ruoliScelti.includes(r.nome)}
        <button
          type="button"
          class="a3-scelta-btn"
          aria-pressed={attivo}
          onclick={() => (ruoliScelti = attivo ? ruoliScelti.filter((x) => x !== r.nome) : [...ruoliScelti, r.nome])}
        >
          <strong>{r.nome}:</strong> {r.compito}
        </button>
      {/each}
    </div>
    <p class="a3-box a3-box-tratteggiato piccolo" aria-live="polite">
      <strong>Carta Imprevisto attiva:</strong> {CARTE_IMPREVISTO[imprevistoIdx]}
    </p>
  </section>
{:else}
  <section class="a3-box" aria-label="Compositore della Cassetta Tascabile">
    <strong class="piccolo">I tuoi strumenti tascabili ({cassettaScelti.length}/6)</strong>
    <div class="a3-lab-scelte">
      {#each VOCI_CASSETTA as v (v.id)}
        {@const scelto = cassettaScelti.includes(v.label)}
        {@const bloccato = !scelto && cassettaScelti.length >= 6}
        <button
          type="button"
          class="a3-scelta-btn"
          aria-pressed={scelto}
          disabled={bloccato}
          onclick={() => {
            const prossimi = scelto ? cassettaScelti.filter((x) => x !== v.label) : [...cassettaScelti, v.label];
            cassettaScelti = prossimi;
            onCambiaCassetta?.(prossimi);
          }}
        >
          {scelto ? '✓ ' : '+ '}{v.label}
        </button>
      {/each}
    </div>
  </section>
{/if}
