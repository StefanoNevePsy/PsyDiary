<script module>
  // nomi delle persone abilitate, letti una volta (solo gli operatori possono)
  let nomiCondivisi = null;
</script>

<script>
  // Chi vede un paziente, o un gruppo/classe (g). È di chi lo crea: lo vede
  // tutto lui, e gli altri solo se li sceglie (o se lo apre a tutta l'aula).
  // Lo decide chi l'ha creato; chi ospita il custode riprende ciò che era di
  // chi non è più abilitato.
  import { T } from '../lib/parole.svelte.js';
  import { dati, io, eAdmin, accessoDi, accessoGruppo, accessoProgramma, salva, nomeCompleto, tipoGruppo } from '../lib/dati.svelte.js';
  import { REALE } from '../lib/centro/config.js';
  import { leggiAccessi, condividiPaziente, condividiGruppo, condividiProgramma, gestisceCondivisioni, gestisceCondivisioniGruppi, gestisceGruppiOperatori, gestisceCondivisioniProgrammi, sync } from '../lib/centro/sync.svelte.js';
  import Icona from './Icona.svelte';

  let { r = null, g = null, p = null } = $props();
  const o = $derived(g || p || r);
  const diProgramma = $derived(!!p);
  // un programma si comporta come un gruppo: "tutta l'aula" vale anche per i tirocinanti
  const diGruppo = $derived(!!g || !!p);
  const classe = $derived(diGruppo && tipoGruppo(g) === 'classe');
  // "questo paziente", "questo gruppo", "questa classe"
  const questo = $derived(diProgramma ? 'questo programma' : classe ? 'questa classe' : diGruppo ? 'questo gruppo' : 'questo ' + T('uno'));
  const a = $derived(diProgramma ? accessoProgramma(p.id) : g ? accessoGruppo(g.id) : accessoDi(r.id));
  const funziona = $derived(!REALE || (diProgramma ? gestisceCondivisioniProgrammi() : g ? gestisceCondivisioniGruppi() : gestisceCondivisioni()));
  const treLivelli = $derived(!!g && (!REALE || gestisceGruppiOperatori()));
  const ioId = () => (REALE ? io().email : io().id);
  const proprietarioCustode = () => REALE && !!sync.io?.proprietario;
  const puoDecidere = $derived(!!a && eAdmin() && (a.mio || a.daPrima || (a.orfano && proprietarioCustode())));

  // nomi delle persone (col custode li conosce solo chi legge gli accessi)
  let persone = $state(null);       // [{ id, nome, ruolo }]
  const maiuscola = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const nomeDi = (id) => persone?.find((p) => p.id === id)?.nome || (REALE ? maiuscola(String(id).split('@')[0]) : dati.persone.find((p) => p.id === id)?.nome || id);
  async function carica() {
    if (persone) return;
    if (!REALE) { persone = dati.persone.map((p) => ({ id: p.id, nome: p.nome, ruolo: p.ruolo })); return; }
    if (nomiCondivisi) { persone = nomiCondivisi; return; }
    const acc = await leggiAccessi();
    const l = Object.entries(acc.utenti || {}).filter(([, u]) => u.attivo !== false).map(([email, u]) => ({ id: email, nome: u.nome || email, ruolo: u.ruolo }));
    if (acc.proprietario && !l.some((p) => p.id === acc.proprietario)) l.unshift({ id: acc.proprietario, nome: acc.proprietario === io().email ? io().nome : maiuscola(acc.proprietario.split('@')[0]), ruolo: 'admin' });
    persone = nomiCondivisi = l;
  }
  // per il riassunto bastano i nomi: si caricano da soli se c'è qualcun altro da nominare
  $effect(() => {
    if (REALE && eAdmin() && a && !a.daPrima && (!a.mio || (a.condivisi || []).length) && !persone) carica().catch(() => {});
  });

  const riassunto = $derived.by(() => {
    if (!a) return '';
    if (a.daPrima) return classe ? 'di tutta l\'aula · la vedono tutti' : diGruppo ? 'di tutta l\'aula · lo vedono tutti' : 'di tutta l\'aula · tutti gli operatori';
    const altri = (a.condivisi || []).filter((x) => x !== ioId());
    const di = a.mio ? '' : 'di ' + nomeDi(a.proprietario) + ' · ';
    if (a.tutti) return di + (classe ? 'aperta a tutta l\'aula' : diGruppo ? 'aperto a tutta l\'aula' : 'aperto a tutti gli operatori');
    if (g && a.operatori) {
      const extra = altri.filter((id) => !persone || persone.find((x) => x.id === id)?.ruolo !== 'admin');
      const base = di + (classe ? 'aperta a tutti gli operatori' : 'aperto a tutti gli operatori');
      return extra.length ? base + ' · +' + extra.map(nomeDi).join(', ') : base;
    }
    if (!altri.length) return di + (classe ? (a.mio ? 'la vedi solo tu' : 'condivisa con te') : (a.mio ? 'lo vedi solo tu' : 'condiviso con te'));
    return di + (classe ? 'condivisa con ' : 'condiviso con ') + altri.map(nomeDi).join(', ');
  });

  let dialogo = $state(), scelti = $state([]), tutti = $state(false), livello = $state('scelti'), prendo = $state(false), lavoro = $state(false), errore = $state('');
  async function apri() {
    errore = '';
    try { await carica(); } catch (e) { errore = e.message; }
    scelti = [...(a.condivisi || [])];
    tutti = !!a.tutti || !!a.daPrima;
    livello = a.tutti || a.daPrima ? 'tutti' : g && a.operatori ? 'operatori' : 'scelti';
    prendo = false;
    dialogo?.showModal();
  }
  const alterna = (id) => (scelti = scelti.includes(id) ? scelti.filter((x) => x !== id) : [...scelti, id]);
  async function conferma() {
    lavoro = true; errore = '';
    try {
      let scelta;
      if (treLivelli) {
        const sceltiFinali = livello === 'tutti'
          ? []
          : livello === 'operatori'
            ? scelti.filter((id) => persone?.find((x) => x.id === id)?.ruolo !== 'admin')
            : scelti;
        scelta = { condivisi: sceltiFinali, tutti: livello === 'tutti', operatori: livello === 'operatori', ...(prendo ? { proprietario: io().email } : {}) };
      } else {
        scelta = { condivisi: scelti, tutti, ...(prendo ? { proprietario: io().email } : {}) };
      }
      if (REALE) await (diProgramma ? condividiProgramma(p.id, scelta) : g ? condividiGruppo(g.id, scelta) : condividiPaziente(r.id, scelta));
      else await salva(diProgramma ? 'programmi' : g ? 'gruppi' : 'ragazzi', { ...$state.snapshot(o), accesso: { proprietario: a.daPrima || prendo ? io().id : a.proprietario, condivisi: scelta.condivisi, tutti: scelta.tutti, ...(g ? { operatori: !!scelta.operatori } : {}) } });
      dialogo?.close();
    } catch (e) { errore = e.message || String(e); }
    lavoro = false;
  }
  const altrePersone = $derived((persone || []).filter((p) => p.id !== ioId() && p.id !== a?.proprietario));
  const personeMostrate = $derived(treLivelli && livello === 'operatori' ? altrePersone.filter((x) => x.ruolo !== 'admin') : altrePersone);
</script>

{#if a && funziona}
  <p class="condivisione">
    <Icona nome={a.tutti || a.daPrima || a.operatori ? 'persone' : 'lucchetto'} />
    <span>{riassunto}</span>
    {#if puoDecidere}<button type="button" class="btn piccolo condividi" onclick={apri}><Icona nome="persone" /> {a.mio || a.orfano ? (classe ? 'Condividi · chi la vede' : 'Condividi · chi lo vede') : (classe ? 'Rendila riservata' : 'Rendilo riservato')}</button>{/if}
  </p>
{:else if REALE && !funziona && eAdmin()}
  <!-- custode non ancora aggiornato: la condivisione c'è, ma il custode non la conosce -->
  <p class="condivisione">
    <Icona nome="persone" />
    <span>di tutta l'aula · per scegliere chi lo vede va aggiornato il custode (vedi la guida: «Aggiornare il custode»)</span>
  </p>
{/if}

<dialog bind:this={dialogo} class="dlg-cond" aria-labelledby="cond-titolo">
  {#if a}
    <h2 id="cond-titolo" class="display">Chi vede {diProgramma ? p.nome : g ? g.nome : nomeCompleto(r)}</h2>
    {#if a.daPrima}<p class="sotto piccolo">{questo[0].toUpperCase() + questo.slice(1)} è di prima dei riservati: oggi {classe ? 'la vedono tutti' : diGruppo ? 'lo vedono tutti' : 'lo vedono tutti gli operatori'}. {treLivelli ? 'Scegliendo un altro livello qui sotto' : 'Togliendo la spunta qui sotto'} diventa {classe ? 'tua' : 'tuo'} e {classe ? 'la vedono' : 'lo vedono'} solo le persone che scegli.</p>{/if}
    {#if a.orfano}<p class="avviso">Chi {classe ? "l'aveva creata" : "l'aveva creato"} non è più abilitato: puoi {classe ? 'prenderla' : 'prenderlo'} in carico tu.</p>{/if}
    {#if treLivelli}
      <div class="livelli" role="radiogroup" aria-label="Chi può accedere">
        <label class="opz"><input type="radio" bind:group={livello} value="scelti" /> <span><b>Solo le persone scelte</b><small class="sotto">{classe ? 'la vedi tu e solo chi scegli qui sotto' : 'lo vedi tu e solo chi scegli qui sotto'}</small></span></label>
        <label class="opz"><input type="radio" bind:group={livello} value="operatori" /> <span><b>Tutti gli operatori</b><small class="sotto">tutti gli operatori dell'aula; i tirocinanti solo se scelti qui sotto</small></span></label>
        <label class="opz"><input type="radio" bind:group={livello} value="tutti" /> <span><b>Tutta l'aula</b><small class="sotto">{classe ? 'sedute, alunni e note della classe li vedono tutti, operatori e tirocinanti' : 'sedute e note del gruppo li vedono tutti, operatori e tirocinanti'}</small></span></label>
      </div>
    {:else if diGruppo}
      <label class="opz"><input type="checkbox" bind:checked={tutti} /> <span><b>Tutta l'aula</b><small class="sotto">{diProgramma ? 'nella biblioteca comune: lo vedono e lo assegnano tutti' : 'come i gruppi di prima: sedute e note li vedono tutti, operatori e tirocinanti'}</small></span></label>
    {:else}
      <label class="opz"><input type="checkbox" bind:checked={tutti} /> <span><b>Tutti gli operatori dell'aula</b><small class="sotto">come i {T('tanti')} dei gruppi: anagrafica, individuali e note li vedono tutti gli operatori</small></span></label>
    {/if}
    {#if !((treLivelli && livello === 'tutti') || (diGruppo && !treLivelli && tutti))}
      <p class="eti">{treLivelli ? (livello === 'operatori' ? 'In più, questi tirocinanti' : 'Solo queste persone') : (tutti ? 'Inoltre' : 'Solo') + ' queste persone'}</p>
      {#if errore && !persone}<p class="avviso">{errore}</p>{/if}
      <ul class="persone">
        {#each personeMostrate as x (x.id)}
          <li><label class="opz"><input type="checkbox" checked={scelti.includes(x.id)} onchange={() => alterna(x.id)} />
            <span>{x.nome}<small class="sotto">{x.ruolo === 'admin' ? 'operatore' : diProgramma ? 'tirocinante: lo legge' : classe ? 'tirocinante: scrive incontri e note' : diGruppo ? 'tirocinante: scrive sedute e note' : 'tirocinante: vede anche individuali e anagrafica'}{REALE ? ' · ' + x.id : ''}</small></span></label></li>
        {:else}
          <li class="sotto piccolo">{persone ? (treLivelli && livello === 'operatori' ? 'Nessun tirocinante abilitato.' : 'Nessun altro abilitato.') : 'Carico le persone…'}</li>
        {/each}
      </ul>
    {/if}
    {#if a.orfano && proprietarioCustode()}<label class="opz"><input type="checkbox" bind:checked={prendo} /> <span>{classe ? 'Prendila in carico io' : 'Prendilo in carico io'}</span></label>{/if}
    <p class="sotto piccolo">Chi non è scelto non riceve niente di {questo}, nemmeno il nome{diProgramma ? '' : classe ? ', gli alunni, gli incontri e le note' : diGruppo ? ', le sedute e le note' : ''}. Puoi cambiare idea quando vuoi.</p>
    {#if errore && persone}<p class="avviso">{errore}</p>{/if}
    <div class="bottoni">
      <button type="button" class="btn nudo" onclick={() => dialogo?.close()} disabled={lavoro}>Annulla</button>
      <button type="button" class="btn pieno" onclick={conferma} disabled={lavoro}>{lavoro ? 'Salvo…' : 'Salva'}</button>
    </div>
  {/if}
</dialog>

<style>
  .condivisione { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 6px 0 0; font-size: var(--t-sm); color: var(--inchiostro-2); }
  .condividi { margin-left: 6px; min-height: 0; padding: 0 2px; border: 0; background: none; font-weight: 600; text-decoration: underline dotted; text-underline-offset: 3px; }
  .condividi :global(.ico) { display: none; }
  .condivisione :global(.ico) { width: 15px; height: 15px; }
  .link { all: unset; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; color: var(--inchiostro); font-weight: 600; margin-left: 4px; }
  .link:focus-visible { outline: 2px solid var(--spot); outline-offset: 2px; }
  .dlg-cond { width: min(94vw, 480px); padding: var(--s-5); border: 1px solid var(--matita-forte); border-radius: var(--r-grande); background: var(--carta); color: var(--inchiostro); }
  .dlg-cond::backdrop { background: oklch(0.2 0.02 265 / 0.5); }
  .dlg-cond[open] { display: grid; gap: var(--s-3); }
  h2 { margin: 0; font-size: var(--t-lg); }
  p { margin: 0; }
  .opz { display: grid; grid-template-columns: auto 1fr; gap: 0 var(--s-2); align-items: start; cursor: pointer; }
  .opz input { margin-top: 4px; accent-color: var(--spot); }
  .opz small { display: block; font-size: 12px; }
  .livelli { display: grid; gap: var(--s-2); padding: var(--s-2) 0; }
  .persone { list-style: none; margin: 0; padding: 0; max-height: 40vh; overflow: auto; display: grid; gap: 2px; }
  .persone li { padding: 6px 0; border-bottom: 1px dashed var(--matita); }
  .avviso { color: var(--spot-testo); font-size: var(--t-sm); }
  .bottoni { display: flex; justify-content: flex-end; gap: var(--s-2); }
</style>
