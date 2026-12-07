import { LAB_MODULO_1 } from "./labMod1.js";
import { LAB_MODULO_2 } from "./labMod2.js";
import { LAB_MODULO_3 } from "./labMod3.js";
import { LAB_MODULO_4 } from "./labMod4.js";
import { LAB_MODULO_5 } from "./labMod5.js";
import { LAB_MODULO_6 } from "./labMod6.js";
import { LAB_MODULO_7 } from "./labMod7.js";
import { LAB_MODULO_8 } from "./labMod8.js";
const LABORATORI_MODULI = [
  LAB_MODULO_1,
  LAB_MODULO_2,
  LAB_MODULO_3,
  LAB_MODULO_4,
  LAB_MODULO_5,
  LAB_MODULO_6,
  LAB_MODULO_7,
  LAB_MODULO_8
];
const LABORATORI_PER_MODULO = Object.fromEntries(
  LABORATORI_MODULI.map((lab) => [lab.moduloId, lab])
);
function trovaLaboratorioPerModulo(moduloId) {
  return LABORATORI_PER_MODULO[moduloId];
}
function trovaIndiceAttivitaPerUnita(lab, unitaId) {
  if (!unitaId) return 0;
  const idx = lab.attivita.findIndex((a) => a.unitaId === unitaId);
  return idx >= 0 ? idx : 0;
}
export {
  LABORATORI_MODULI,
  LABORATORI_PER_MODULO,
  trovaIndiceAttivitaPerUnita,
  trovaLaboratorioPerModulo
};
