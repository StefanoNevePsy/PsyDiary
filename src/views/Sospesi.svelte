<script>
  import { T, M } from '../lib/parole.svelte.js';
  // Tutte le idee in sospeso, separate per gruppi, classi e ragazzi.
  import { gruppiTerapeutici, classiVisibili, hrefGruppo, dati, nomeCompleto } from '../lib/dati.svelte.js';
  import ElencoSospesi from '../components/ElencoSospesi.svelte';

  const gruppi = $derived(gruppiTerapeutici().filter((g) => !g.archiviato));
  const classi = $derived(classiVisibili().filter((g) => !g.archiviato));
  const ragazzi = $derived(dati.ragazzi.filter((r) => r.stato !== 'concluso' && dati.sospesi.some((x) => x.ragazzoId === r.id && !x.usatoIn)));
  const totale = $derived(dati.sospesi.filter((x) => !x.usatoIn).length);
</script>

<section class="sospesi">
  <header>
    <p class="eti">{totale} promemoria da portare</p>
    <h1 class="display">Promemoria</h1>
    <p class="sotto intro">Idee e cose da fare prima o poi, senza una data. Quando è il momento, finiscono nella preparazione della prossima seduta con un tocco.</p>
  </header>
  {#if gruppi.length}
    <div class="sez">
      <p class="eti">Gruppi terapeutici</p>
      <div class="colonne">
        {#each gruppi as g (g.id)}
          <section class="blocco">
            <h2 class="display"><a href={hrefGruppo(g)}>{g.nome}</a></h2>
            <ElencoSospesi tipo="gruppo" id={g.id} titolo={false} />
          </section>
        {/each}
      </div>
    </div>
  {/if}
  {#if classi.length}
    <div class="sez">
      <p class="eti">Classi</p>
      <div class="colonne">
        {#each classi as g (g.id)}
          <section class="blocco">
            <h2 class="display"><a href={hrefGruppo(g)}>{g.nome}</a></h2>
            <ElencoSospesi tipo="gruppo" id={g.id} titolo={false} />
          </section>
        {/each}
      </div>
    </div>
  {/if}
  {#if ragazzi.length}
    <div class="sez">
      <p class="eti">{M('tanti')}</p>
      <div class="colonne">
        {#each ragazzi as r (r.id)}
          <section class="blocco">
            <h2 class="display"><a href={'#/ragazzo/' + r.id}>{nomeCompleto(r)}</a></h2>
            <ElencoSospesi tipo="ragazzo" id={r.id} titolo={false} />
          </section>
        {/each}
      </div>
    </div>
  {/if}
  <p class="sotto piccolo">Per appuntare un'idea su {T('un')}, aprilo dall'elenco {M('tanti')}.</p>
</section>

<style>
  .sospesi { max-width: 1240px; margin: 0 auto; padding: var(--s-6) var(--s-6) var(--s-8); display: grid; gap: var(--s-5); }
  h1 { font-size: var(--t-xl); line-height: 1; margin-top: 4px; }
  .intro { max-width: 60ch; margin-top: var(--s-2); }
  .sez { display: grid; gap: var(--s-3); }
  .colonne { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: var(--s-6) var(--s-6); align-items: start; }
  .blocco { display: grid; gap: var(--s-2); padding-top: var(--s-3); border-top: 1.5px solid var(--inchiostro); }
  h2 { font-size: var(--t-md); }
  h2 a { text-decoration: none; }
  h2 a:hover { text-decoration: underline; text-decoration-color: var(--spot); }
  @media (max-width: 720px) { .sospesi { padding: var(--s-4) var(--s-4) var(--s-7); } h1 { font-size: var(--t-lg); } .colonne { grid-template-columns: 1fr; } }
</style>
