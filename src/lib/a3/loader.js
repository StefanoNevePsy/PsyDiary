// Caricamento pigro (code-splitting Vite) dei contenuti completi del Protocollo A3.
// In questo modo i ~600 KB di teoria, copioni, schede e laboratori non pesano
// sull'avvio di PsyDiary e non entrano mai nelle voci cifrate.

let cacheCatalogo = null;
let cacheLaboratori = null;

export function caricaCatalogoA3() {
  if (!cacheCatalogo) {
    cacheCatalogo = Promise.all([
      import('./protocolData.js'),
      import('./teoriaManualeData.js'),
      import('./materialiPerAttivita.js'),
      import('./materialiRapidi.js'),
      import('./schedeVisive.js'),
    ]).then(([protocol, teoria, materiali, rapidi, visive]) => ({
      moduli: protocol.MODULI_PROTOCOLLO_A3,
      blocchi: protocol.BLOCCHI_120_MINUTI,
      pause: protocol.CATALOGO_PAUSE,
      capitoliTeorici: teoria.CAPITOLI_TEORICI_UNITA,
      attivitaRapidePerUnita: teoria.ATTIVITA_RAPIDE_PER_UNITA,
      propostePerUnita: teoria.PROPOSTE_PER_UNITA,
      indiceLaboratoriModulo: teoria.INDICE_LABORATORI_MODULO,
      proposteLaboratorio: materiali.PROPOSTE_LABORATORIO,
      schedeAttivita: materiali.SCHEDE_ATTIVITA,
      ordinaSchedePerLaboratori: materiali.ordinaSchedePerLaboratori,
      trovaPropostaLaboratorio: materiali.trovaPropostaLaboratorio,
      materialiRapidi: rapidi.MATERIALI_RAPIDI,
      schedeVisive: visive.SCHEDE_VISIVE,
    }));
  }
  return cacheCatalogo;
}

export function caricaLaboratoriA3() {
  if (!cacheLaboratori) {
    cacheLaboratori = import('./laboratori/index.js').then((mod) => ({
      moduli: mod.LABORATORI_MODULI,
      perModulo: mod.LABORATORI_PER_MODULO,
      trovaPerModulo: mod.trovaLaboratorioPerModulo,
      trovaIndiceAttivita: mod.trovaIndiceAttivitaPerUnita,
    }));
  }
  return cacheLaboratori;
}

export async function trovaUnitaA3(unitaId) {
  const [cat, lab] = await Promise.all([caricaCatalogoA3(), caricaLaboratoriA3()]);
  for (const modulo of cat.moduli) {
    const unita = (modulo.unita || []).find((u) => u.id === unitaId);
    if (unita) {
      return {
        modulo,
        unita,
        teoria: cat.capitoliTeorici[unita.id] || null,
        laboratorioModulo: lab.trovaPerModulo(modulo.id) || null,
        proposte: cat.propostePerUnita[unita.id] || [],
        rapido: cat.attivitaRapidePerUnita[unita.id] || null,
      };
    }
  }
  return null;
}
