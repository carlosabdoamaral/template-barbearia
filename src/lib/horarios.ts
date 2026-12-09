import { DIAS, type Negocio, type Textos } from '../content/schema';

type Dia = (typeof DIAS)[number];

/** Agrupa dias consecutivos: [ter, qua, qui, sex] -> "Ter a Sex"; [seg, qua] -> "Seg, Qua". */
export function rotuloDias(dias: Dia[], textos: Textos): string {
  const ordenados = [...new Set(dias)].sort((a, b) => DIAS.indexOf(a) - DIAS.indexOf(b));
  const idx = ordenados.map((d) => DIAS.indexOf(d));
  const consecutivos = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  const nome = (d: Dia) => textos.ui.dias[d];
  if (ordenados.length > 2 && consecutivos) {
    return `${nome(ordenados[0])} ${textos.ui.ate} ${nome(ordenados[ordenados.length - 1])}`;
  }
  return ordenados.map(nome).join(', ');
}

export interface LinhaHorario {
  dias: string;
  horas: string | null;
}

/** Linhas da tabela de horários, incluindo os dias fechados. */
export function tabelaHorarios(negocio: Negocio, textos: Textos): LinhaHorario[] {
  const linhas: LinhaHorario[] = negocio.horarios.map((h) => ({
    dias: rotuloDias(h.dias, textos),
    horas: `${h.abre} ${textos.ui.ate} ${h.fecha}`,
  }));
  const abertos = new Set(negocio.horarios.flatMap((h) => h.dias));
  const fechados = DIAS.filter((d) => !abertos.has(d));
  if (negocio.horarios.length && fechados.length) linhas.push({ dias: rotuloDias(fechados, textos), horas: null });
  return linhas;
}

const SCHEMA_DIAS: Record<Dia, string> = {
  seg: 'Monday',
  ter: 'Tuesday',
  qua: 'Wednesday',
  qui: 'Thursday',
  sex: 'Friday',
  sab: 'Saturday',
  dom: 'Sunday',
};

/** openingHoursSpecification do schema.org. */
export function horariosSchemaOrg(negocio: Negocio) {
  return negocio.horarios.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.dias.map((d) => `https://schema.org/${SCHEMA_DIAS[d]}`),
    opens: h.abre,
    closes: h.fecha,
  }));
}
