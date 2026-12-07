<script>
  // Tavole visive in stile Taccuino per ciascun modulo/unità A3.
  let { moduloId = 'mod-1', unitaId = '' } = $props();
  const chiave = $derived(unitaId || moduloId);
</script>

{#if chiave === 'u-1-2'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Lo Spettro Circolare a 8 domini</span>
      <span class="mano">niente «alto» o «basso» funzionamento</span>
    </div>
    <div class="a3-griglia-2" style="align-items: center;">
      <svg viewBox="0 0 320 220" style="width: 100%; max-height: 210px; display: block;" role="img" aria-label="Diagramma radar dello spettro circolare a 8 domini">
        <circle cx="160" cy="110" r="82" fill="var(--carta)" stroke="var(--matita-forte)" stroke-width="1" stroke-dasharray="3 3" />
        <circle cx="160" cy="110" r="56" fill="none" stroke="var(--matita)" stroke-width="1" />
        <circle cx="160" cy="110" r="30" fill="none" stroke="var(--matita)" stroke-width="1" />
        <line x1="160" y1="22" x2="160" y2="198" stroke="var(--matita)" stroke-width="1" />
        <line x1="72" y1="110" x2="248" y2="110" stroke="var(--matita)" stroke-width="1" />
        <line x1="98" y1="48" x2="222" y2="172" stroke="var(--matita)" stroke-width="1" />
        <line x1="222" y1="48" x2="98" y2="172" stroke="var(--matita)" stroke-width="1" />
        <polygon points="160,36 208,68 232,110 192,148 160,178 118,150 96,110 132,74" fill="var(--spot-tenue)" stroke="var(--spot)" stroke-width="2" />
        {#each [[160, 36], [208, 68], [232, 110], [192, 148], [160, 178], [118, 150], [96, 110], [132, 74]] as [x, y], i (i)}
          <circle cx={x} cy={y} r="4" fill="var(--spot)" />
        {/each}
        <text x="160" y="15" text-anchor="middle" fill="var(--inchiostro)" font-size="9.5" font-weight="600">INTERESSI ASSORBENTI</text>
        <text x="255" y="66" text-anchor="start" fill="var(--inchiostro-2)" font-size="9">SENSORIALITÀ</text>
        <text x="256" y="113" text-anchor="start" fill="var(--inchiostro-2)" font-size="9">DETTAGLI</text>
        <text x="250" y="162" text-anchor="start" fill="var(--inchiostro-2)" font-size="9">ENERGIA</text>
        <text x="160" y="212" text-anchor="middle" fill="var(--inchiostro-2)" font-size="9">PIANIFICAZIONE</text>
        <text x="68" y="162" text-anchor="end" fill="var(--inchiostro-2)" font-size="9">MOVIMENTO</text>
        <text x="64" y="113" text-anchor="end" fill="var(--inchiostro-2)" font-size="9">SOCIALITÀ</text>
        <text x="68" y="66" text-anchor="end" fill="var(--inchiostro-2)" font-size="9">LINGUAGGIO</text>
      </svg>
      <div style="display: grid; gap: 8px;">
        <div class="a3-box">
          <span class="eti" style="color: var(--spot-testo);">Equazione di Beardon</span>
          <strong class="display">Neurodivergenza + Ambiente = Risultato</strong>
          <p class="sotto piccolo">Non modifichiamo la persona per forzare il masking: progettiamo gli accomodamenti ambientali.</p>
        </div>
        <div class="a3-box">
          <span class="eti">Doppia empatia (Milton)</span>
          <p class="sotto piccolo">L’incomprensione tra neurotipici e neurodivergenti è bidirezionale, come due sistemi operativi diversi che necessitano di un traduttore condiviso.</p>
        </div>
      </div>
    </div>
  </div>
{:else if moduloId === 'mod-1'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Finestra di Johari autodeterminata &amp; DNA-V</span>
      <span class="mano">decido io cosa condividere</span>
    </div>
    <div class="a3-griglia-2">
      <div class="a3-box" style="border-color: var(--g-verde);">
        <span class="eti" style="color: var(--g-verde);">1 · Area aperta (pubblica)</span>
        <p class="piccolo">Ciò che scelgo liberamente di far sapere al gruppo oggi (passioni, musica, segnale di pausa).</p>
      </div>
      <div class="a3-box">
        <span class="eti" style="color: var(--spot-testo);">2 · Area privata (protetta)</span>
        <p class="piccolo">Ciò che so di me ma tengo per me: in Aula 3 la privacy è un diritto, mai un segreto da forzare.</p>
      </div>
      <div class="a3-box">
        <span class="eti">3 · Punto cieco (feedback gentile)</span>
        <p class="piccolo">Punti di forza o segnali non verbali che gli altri notano di me e possono restituirmi con rispetto.</p>
      </div>
      <div class="a3-box">
        <span class="eti" style="color: var(--g-arancio);">4 · Area esploratore (DNA-V)</span>
        <p class="piccolo">Talenti e abilità che né io né il gruppo conosciamo ancora e che scopriremo provando in sicurezza.</p>
      </div>
    </div>
  </div>
{:else if moduloId === 'mod-2'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Sguardo sostenibile, prossemica &amp; bussola del sarcasmo</span>
      <span class="mano">ascoltare senza bruciare batteria</span>
    </div>
    <div class="a3-griglia-2" style="align-items: center;">
      <svg viewBox="0 0 320 175" style="width: 100%; max-height: 175px; display: block;" role="img" aria-label="Schema del triangolo dello sguardo sostenibile e distanza di un braccio">
        <circle cx="95" cy="65" r="34" fill="var(--carta)" stroke="var(--inchiostro)" stroke-width="1.5" />
        <path d="M 45 155 C 45 112, 145 112, 145 155" fill="var(--carta)" stroke="var(--inchiostro)" stroke-width="1.5" />
        <circle cx="82" cy="58" r="3" fill="var(--inchiostro)" />
        <circle cx="108" cy="58" r="3" fill="var(--inchiostro)" />
        <polygon points="78,48 112,48 95,70" fill="var(--spot-tenue)" stroke="var(--spot)" stroke-width="1.8" />
        <circle cx="95" cy="62" r="4" fill="var(--spot)" />
        <circle cx="132" cy="122" r="5" fill="none" stroke="var(--spot)" stroke-width="1.8" stroke-dasharray="2 2" />
        <line x1="112" y1="56" x2="168" y2="42" stroke="var(--spot)" stroke-width="1" />
        <text x="172" y="45" fill="var(--spot-testo)" font-size="10" font-weight="700">1. Ponte nasale / Sopracciglia</text>
        <line x1="136" y1="122" x2="168" y2="112" stroke="var(--spot)" stroke-width="1" />
        <text x="172" y="115" fill="var(--inchiostro)" font-size="10" font-weight="600">2. Spalla + Cenni («Mmh, ok»)</text>
        <text x="172" y="138" fill="var(--inchiostro-2)" font-size="9.5">3. Distanza: ~1 braccio (Zona Sociale)</text>
      </svg>
      <div class="a3-box">
        <span class="eti" style="color: var(--spot-testo);">Test in 3 secondi: ironia vs sarcasmo</span>
        <p class="piccolo"><strong style="color: var(--g-verde);">✓ Ironia benigna:</strong> c’è alleanza, ridiamo <em>insieme</em>, se dico «non mi fa ridere» l’altro si ferma subito.</p>
        <p class="piccolo"><strong style="color: var(--g-rosso);">✗ Sarcasmo ostile:</strong> tono freddo o occhi al cielo, gli altri ridono <em>di me</em> per umiliarmi davanti al gruppo.</p>
      </div>
    </div>
  </div>
{:else if moduloId === 'mod-3'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Semaforo del Trailer da 30 secondi &amp; reciprocità</span>
      <span class="mano">condividere le passioni senza perdere l’altro</span>
    </div>
    <div class="a3-griglia-2">
      <div class="a3-box" style="border-color: var(--g-verde);"><span class="eti" style="color: var(--g-verde);">Verde (0–30 s) · Il Trailer</span><p class="piccolo">Lancio 3 frasi chiare sulla mia passione e osservo l’interlocutore: fa domande? Annuisce?</p></div>
      <div class="a3-box" style="border-color: var(--g-arancio);"><span class="eti" style="color: var(--g-arancio);">Giallo (30–60 s) · Il Ponte</span><p class="piccolo">Faccio una domanda-ponte per passare la palla («Ti è mai capitato? Tu a cosa giochi?»).</p></div>
      <div class="a3-box" style="border-color: var(--g-rosso);"><span class="eti" style="color: var(--g-rosso);">Rosso (&gt;60 s) · Cambio pista</span><p class="piccolo">Se l’altro guarda il telefono o risponde a monosillabi, salvo il tema per dopo.</p></div>
    </div>
  </div>
{:else if moduloId === 'mod-4'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Termometro 1–5, STOP/TIPP &amp; Energy Accounting</span>
      <span class="mano">intervenire sul livello 3 prima del meltdown</span>
    </div>
    <div class="a3-griglia-2">
      {#each [
        ['1 · Calma', '--g-verde', 'Batteria stabile: posso esplorare e partecipare.'],
        ['2 · Attivazione', '--g-verde', 'Primi segnali corporei: uso stimming o respiro lento.'],
        ['3 · Pre-Allarme', '--g-arancio', 'PUNTO CHIAVE: alzo il cartoncino Pausa + Skill STOP.'],
        ['4 · Sovraccarico', '--spot-testo', 'Zero domande verbali: spazio quieto + Acqua fresca (TIPP).'],
        ['5 · Meltdown/Shutdown', '--g-rosso', 'Solo protezione sensoriale e decompressione senza giudizio.'],
      ] as [liv, col, az] (liv)}
        <div class="a3-box">
          <span class="eti" style={`color: var(${col})`}>{liv}</span>
          <p class="piccolo">{az}</p>
        </div>
      {/each}
    </div>
  </div>
{:else if moduloId === 'mod-5'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Cooperazione a 4 ruoli asimmetrici</span>
      <span class="mano">zero caos verbale, ognuno ha un mandato chiaro</span>
    </div>
    <div class="a3-griglia-2">
      {#each [
        ['1 · Architetto / Regista', 'Custodisce il piano visivo complessivo e verifica i passaggi.'],
        ['2 · Ricercatore / Analista', 'Cerca i dati, i materiali o gli indizi necessari alla squadra.'],
        ['3 · Costruttore / Artista', 'Assembla, disegna o realizza concretamente il prototipo.'],
        ['4 · Custode del Tempo & Clima', 'Monitora il timer, i turni di parola e il volume sensoriale.'],
      ] as [ruolo, desc] (ruolo)}
        <div class="a3-box">
          <span class="eti" style="color: var(--spot-testo);">{ruolo}</span>
          <p class="piccolo">{desc}</p>
        </div>
      {/each}
    </div>
  </div>
{:else if moduloId === 'mod-6'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Protocollo «Crash &amp; Repair» in 4 passi</span>
      <span class="mano">riparare un attrito senza ghosting né fawning</span>
    </div>
    <div class="a3-griglia-2">
      {#each [
        ['01 · Riconoscere il Crash', 'Notare il malinteso senza catastrofizzare («Abbiamo avuto un corto circuito»).'],
        ['02 · Pausa di Raffreddamento', 'Non discutere a caldo: aspettare che il Termometro torni sotto il livello 2.'],
        ['03 · Messaggio di Riparazione', 'Spiegare la propria intenzione reale e validare cosa ha provato l’altro (GIVE).'],
        ['04 · Patto per il Futuro', 'Concordare una regola pratica per la prossima volta (DEAR MAN).'],
      ] as [p, d] (p)}
        <div class="a3-box">
          <span class="eti" style="color: var(--spot-testo);">{p}</span>
          <p class="piccolo">{d}</p>
        </div>
      {/each}
    </div>
  </div>
{:else if moduloId === 'mod-7'}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Bersaglio a 6 Cerchi &amp; Legge F.R.I.E.S. del Consenso</span>
      <span class="mano">il centro del bersaglio appartiene solo a me</span>
    </div>
    <div class="a3-griglia-2" style="align-items: center;">
      <svg viewBox="0 0 320 200" style="width: 100%; max-height: 195px; display: block;" role="img" aria-label="Bersaglio a 6 cerchi concentrici della distanza relazionale">
        <circle cx="110" cy="100" r="92" fill="var(--carta)" stroke="var(--matita-forte)" stroke-width="1" />
        <circle cx="110" cy="100" r="74" fill="none" stroke="var(--matita-forte)" stroke-width="1" />
        <circle cx="110" cy="100" r="56" fill="none" stroke="var(--matita-forte)" stroke-width="1" />
        <circle cx="110" cy="100" r="38" fill="none" stroke="var(--matita-forte)" stroke-width="1" />
        <circle cx="110" cy="100" r="22" fill="var(--spot-tenue)" stroke="var(--spot)" stroke-width="1.8" />
        <text x="110" y="103" text-anchor="middle" fill="var(--spot-testo)" font-size="9.5" font-weight="700">1. IO</text>
        <text x="214" y="36" fill="var(--spot-testo)" font-size="9.5" font-weight="700">1 · IO (Sovranità corporea)</text>
        <text x="214" y="60" fill="var(--inchiostro)" font-size="9.5" font-weight="600">2 · Intimi / Fiducia profonda</text>
        <text x="214" y="84" fill="var(--inchiostro)" font-size="9.5">3 · Amici stretti</text>
        <text x="214" y="108" fill="var(--inchiostro-2)" font-size="9.5">4 · Compagni / Conoscenti</text>
        <text x="214" y="132" fill="var(--inchiostro-2)" font-size="9.5">5 · Ruoli professionali</text>
        <text x="214" y="156" fill="var(--inchiostro-3)" font-size="9.5">6 · Sconosciuti (On/Offline)</text>
      </svg>
      <div class="a3-box">
        <span class="eti" style="color: var(--spot-testo);">I 5 requisiti del consenso (F.R.I.E.S.)</span>
        <p class="piccolo"><strong>F · Freely given:</strong> scelto senza ricatti o paura.</p>
        <p class="piccolo"><strong>R · Reversible:</strong> posso dire «Stop» in qualsiasi istante.</p>
        <p class="piccolo"><strong>I · Informed:</strong> so esattamente cosa succede.</p>
        <p class="piccolo"><strong>E · Enthusiastic:</strong> silenzio o dubbio = sempre <strong>NO</strong>.</p>
        <p class="piccolo"><strong>S · Specific:</strong> sì a una cosa non vale per un’altra.</p>
      </div>
    </div>
  </div>
{:else}
  <div class="a3-box retino">
    <div class="a3-testa-riga">
      <span class="eti">Tavola visiva · Passaporto di autoregolazione e autoefficacia</span>
      <span class="mano">cosa porto con me fuori dal gruppo</span>
    </div>
    <div class="a3-griglia-2">
      <div class="a3-box"><span class="eti" style="color: var(--g-verde);">1 · I miei sensori</span><p class="piccolo">Come mi accorgo che la batteria scende al livello 3 prima di andare in tilt.</p></div>
      <div class="a3-box"><span class="eti" style="color: var(--spot-testo);">2 · I miei attrezzi rapidi</span><p class="piccolo">Le 3 strategie (sensoriali, conversazionali o emotive) che funzionano per me.</p></div>
      <div class="a3-box"><span class="eti">3 · La mia rete sicura</span><p class="piccolo">Le persone dei Cerchi 2 e 3 a cui chiedere supporto o verifica.</p></div>
    </div>
  </div>
{/if}
