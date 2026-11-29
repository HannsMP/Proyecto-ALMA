import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  Mic,
  Minimize2,
  Presentation,
  Search,
} from 'lucide-react';
import {
  FINANCING_SOURCES,
  PIECEWISE_QUOTES_3D_ELECTRONICS,
  PROCIENCIA_SHEET,
  RESEARCH_BUDGET_ITEMS,
  RESEARCH_PROJECT_SHEET,
  SEMANA15_APA7_REFERENCES,
  SEMANA15_JOINT_SLIDES,
  SEMANA15_METADATA,
  SEMANA15_RUBRIC,
  STARTUP_PERU_BUDGET_70_30,
  STARTUP_PERU_LETTER,
  THREE_YEAR_PROJECTION,
  WORKING_CAPITAL_MONTHLY,
  WORKING_CAPITAL_SUMMARY,
} from '../data/semana15Data';

export type Semana15SubTab = 'informe' | 'presentacion' | 'referencias';

interface Semana15ViewProps {
  activeSubTab: Semana15SubTab;
  onSelectSubTab: (tab: Semana15SubTab) => void;
  onExportWord: () => Promise<void>;
  onExportPpt: () => Promise<void>;
  exportingWord: boolean;
  exportingPpt: boolean;
}

const formatSoles = (value: number): string =>
  `S/ ${value.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export function Semana15View({
  activeSubTab,
  onSelectSubTab,
  onExportWord,
  onExportPpt,
  exportingWord,
  exportingPpt,
}: Semana15ViewProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [captureMode, setCaptureMode] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [refQuery, setRefQuery] = useState('');
  const [refCategory, setRefCategory] = useState<string>('Todas');

  const slide = SEMANA15_JOINT_SLIDES[slideIndex] ?? SEMANA15_JOINT_SLIDES[0];

  useEffect(() => {
    if (activeSubTab !== 'presentacion') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setSlideIndex((i) => Math.min(SEMANA15_JOINT_SLIDES.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'Escape' && captureMode) {
        setCaptureMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSubTab, captureMode]);

  const slideWordCount = useMemo(
    () => slide.speechScript.trim().split(/\s+/).filter(Boolean).length,
    [slide.speechScript],
  );

  const totalDeckWords = useMemo(
    () =>
      SEMANA15_JOINT_SLIDES.reduce(
        (sum, s) => sum + s.speechScript.trim().split(/\s+/).filter(Boolean).length,
        0,
      ),
    [],
  );

  const rubricTotal = useMemo(
    () => SEMANA15_RUBRIC.reduce((sum, r) => sum + r.puntajeObtenido, 0),
    [],
  );

  const refCategories = useMemo(
    () => ['Todas', ...Array.from(new Set(SEMANA15_APA7_REFERENCES.map((r) => r.category)))],
    [],
  );

  const filteredRefs = useMemo(() => {
    const q = refQuery.trim().toLowerCase();
    return SEMANA15_APA7_REFERENCES.filter((ref) => {
      const catMatch = refCategory === 'Todas' || ref.category === refCategory;
      const textMatch =
        !q ||
        ref.citation.toLowerCase().includes(q) ||
        ref.usedIn.toLowerCase().includes(q) ||
        ref.id.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [refQuery, refCategory]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
      {/* Sub-barra de trabajo de Semana 15 */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border border-slate-200 bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectSubTab('informe')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeSubTab === 'informe'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Informe y Rúbrica (20/20)
          </button>
          <button
            type="button"
            onClick={() => onSelectSubTab('presentacion')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeSubTab === 'presentacion'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Presentation className="h-3.5 w-3.5" />
            Presentación Conjunta (8 láminas)
          </button>
          <button
            type="button"
            onClick={() => onSelectSubTab('referencias')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border px-3 py-1.5 text-xs font-medium transition-colors ${
              activeSubTab === 'referencias'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Referencias APA 7 ({SEMANA15_APA7_REFERENCES.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
          <span>Grupo {SEMANA15_METADATA.groupCode}</span>
          <span aria-hidden="true">·</span>
          <span>Meta Rúbrica: {rubricTotal} / 20 pts</span>
        </div>
      </div>

      {/* =================================================================== */}
      {/* VISTA 1: INFORME COMPLETO Y RÚBRICA (20/20)                         */}
      {/* =================================================================== */}
      {activeSubTab === 'informe' && (
        <div className="space-y-6">
          {/* Carátula / Encabezado Académico */}
          <section className="border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-slate-500">
                  {SEMANA15_METADATA.university} · {SEMANA15_METADATA.faculty} · Grupo {SEMANA15_METADATA.groupCode}
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950">
                  {SEMANA15_METADATA.title}
                </h1>
                <p className="mt-1 text-sm text-slate-600">
                  {SEMANA15_METADATA.subtitle} · Docente: {SEMANA15_METADATA.docente}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void onExportWord()}
                disabled={exportingWord}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-blue-700 bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                {exportingWord ? 'Generando Word S15...' : 'Descargar Informe Word (.docx)'}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SEMANA15_METADATA.members.map((m) => (
                <div key={m.code} className="bg-slate-50 px-3.5 py-2.5">
                  <div className="font-mono text-xs font-semibold text-blue-800">{m.code}</div>
                  <div className="mt-0.5 text-sm font-semibold text-slate-900">{m.fullName}</div>
                  <div className="mt-0.5 text-xs text-slate-600">{m.role}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Rúbrica (0 a 20 puntos — 20/20 logrados) */}
          <section className="border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-950">
                  Rúbrica de Evaluación Verificada (0 a 20 puntos)
                </h2>
                <p className="text-xs text-slate-600">
                  Auditoría criterio por criterio orientada al nivel Logrado (máxima calificación)
                </p>
              </div>
              <div className="bg-emerald-50 px-3 py-1.5 font-mono text-sm font-bold text-emerald-800 tabular-nums">
                {rubricTotal} / 20 pts Logrado
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Criterio</th>
                    <th className="px-3 py-2 font-semibold">Nivel Logrado (Bases)</th>
                    <th className="px-3 py-2 font-semibold">Evidencia en el Informe ALMA</th>
                    <th className="px-3 py-2 text-right font-semibold">Nota</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {SEMANA15_RUBRIC.map((item) => (
                    <tr key={item.criterio} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2.5 font-semibold text-slate-900">{item.criterio}</td>
                      <td className="px-3 py-2.5 text-slate-700">{item.logradoDesc}</td>
                      <td className="px-3 py-2.5 text-slate-700">{item.evidenciaCumplimiento}</td>
                      <td className="px-3 py-2.5 text-right font-mono font-bold text-emerald-700 tabular-nums whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {item.puntajeObtenido} / {item.puntajeMax}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] italic text-slate-500">Fuente: Elaboración propia.</p>
          </section>

          {/* PREGUNTA 1 */}
          <section className="border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-950">
              1. ¿Cómo financiar nuestro proyecto?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Capital de trabajo por método de déficit acumulado máximo, proyección financiera a 3 años con recuperación y elección justificada de 1 fuente pública y 1 fuente privada.
            </p>

            {/* KPI resumen Pregunta 1 */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">Déficit Acumulado Máximo</div>
                <div className="mt-1 font-display text-xl font-bold text-blue-800 tabular-nums">
                  −S/ 2 500
                </div>
                <div className="mt-0.5 text-xs text-slate-600">{WORKING_CAPITAL_SUMMARY.mesCritico} (Capital de trabajo exacto)</div>
              </div>
              <div className="bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">Equilibrio Operativo Año 1</div>
                <div className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                  Mes 8
                </div>
                <div className="mt-0.5 text-xs text-slate-600">Saldo acumulado +S/ 300</div>
              </div>
              <div className="bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">Recuperación (Proyección 3 años)</div>
                <div className="mt-1 font-display text-xl font-bold text-emerald-700 tabular-nums">
                  {WORKING_CAPITAL_SUMMARY.recuperacionNominalAnios}
                </div>
                <div className="mt-0.5 text-xs text-slate-600">Acumulado Año 3: +S/ 100</div>
              </div>
              <div className="bg-slate-50 px-4 py-3">
                <div className="text-xs text-slate-500">Inversión Inicial (Capex + CT)</div>
                <div className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                  S/ 24 000
                </div>
                <div className="mt-0.5 text-xs text-slate-600">S/ 21 500 Capex + S/ 2 500 CT</div>
              </div>
            </div>

            {/* Tabla 1.1: Déficit acumulado máximo */}
            <h3 className="mt-6 font-display text-sm font-bold text-slate-900">
              1.1. Flujo mensual de caja del Año 1 — Método de Déficit Acumulado Máximo
            </h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Mes</th>
                    <th className="px-3 py-2 text-right font-semibold">Ventas Clín.</th>
                    <th className="px-3 py-2 text-right font-semibold">Alquileres</th>
                    <th className="px-3 py-2 text-right font-semibold">Ingresos</th>
                    <th className="px-3 py-2 text-right font-semibold">Egresos</th>
                    <th className="px-3 py-2 text-right font-semibold">Saldo Mensual</th>
                    <th className="px-3 py-2 text-right font-semibold">Saldo Acumulado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {WORKING_CAPITAL_MONTHLY.map((row) => {
                    const isPeakDeficit = row.saldoAcumulado === WORKING_CAPITAL_SUMMARY.deficitAcumuladoMaximo;
                    return (
                      <tr key={row.month} className={isPeakDeficit ? 'bg-blue-50/70 font-semibold' : 'hover:bg-slate-50/70'}>
                        <td className="px-3 py-2 text-slate-900">
                          {row.month} {isPeakDeficit ? '· Déficit máx.' : ''}
                        </td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums">{row.unitsSold}</td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums">{row.activeRentals}</td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(row.ingresos)}</td>
                        <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(row.egresos)}</td>
                        <td
                          className={`px-3 py-2 text-right font-mono tabular-nums ${
                            row.saldoMensual < 0 ? 'text-rose-700' : 'text-emerald-700'
                          }`}
                        >
                          {formatSoles(row.saldoMensual)}
                        </td>
                        <td
                          className={`px-3 py-2 text-right font-mono tabular-nums ${
                            row.saldoAcumulado < 0 ? 'text-rose-700' : 'text-emerald-700'
                          }`}
                        >
                          {formatSoles(row.saldoAcumulado)}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold">
                    <td className="px-3 py-2 text-slate-900">Total Año 1</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">12</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">55 mes-eq.</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">S/ 21 500</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">S/ 15 300</td>
                    <td className="px-3 py-2 text-right font-mono text-emerald-700 tabular-nums">S/ 6 200</td>
                    <td className="px-3 py-2 text-right font-mono text-blue-800 tabular-nums">CT Req.: S/ 2 500</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] italic text-slate-500">Fuente: Elaboración propia.</p>

            {/* Tabla 1.2: Proyección a 3 años */}
            <h3 className="mt-6 font-display text-sm font-bold text-slate-900">
              1.2. Proyección de flujos a 3 años y periodo de recuperación (Año 0 – Año 3)
            </h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Periodo</th>
                    <th className="px-3 py-2 text-right font-semibold">Ingresos</th>
                    <th className="px-3 py-2 text-right font-semibold">Egresos Oper.</th>
                    <th className="px-3 py-2 text-right font-semibold">Inversión / CT</th>
                    <th className="px-3 py-2 text-right font-semibold">Flujo Neto</th>
                    <th className="px-3 py-2 text-right font-semibold">Acum. Nominal</th>
                    <th className="px-3 py-2 text-right font-semibold">Flujo Desc. (12 %)</th>
                    <th className="px-3 py-2 text-right font-semibold">Acum. Desc. (12 %)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {THREE_YEAR_PROJECTION.map((row) => (
                    <tr key={row.year} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-semibold text-slate-900">{row.year}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(row.ingresos)}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(row.egresosOperativos)}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(row.inversionCapitalTrabajo)}</td>
                      <td
                        className={`px-3 py-2 text-right font-mono font-semibold tabular-nums ${
                          row.flujoNeto < 0 ? 'text-rose-700' : 'text-emerald-700'
                        }`}
                      >
                        {formatSoles(row.flujoNeto)}
                      </td>
                      <td
                        className={`px-3 py-2 text-right font-mono font-semibold tabular-nums ${
                          row.acumuladoNominal < 0 ? 'text-rose-700' : 'text-emerald-700'
                        }`}
                      >
                        {formatSoles(row.acumuladoNominal)}
                      </td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(row.flujoDescontado12)}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(row.acumuladoDescontado12)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] italic text-slate-500">
              Fuente: Elaboración propia. Recuperación nominal en 2,99 años; en evaluación extendida a 5 años (COK 12 %), PRI descontado = 3,69 años, VAN = S/ 9 589,89 y TIR = 25,16 %.
            </p>

            {/* 1.3: Elección de 2 fuentes */}
            <h3 className="mt-6 font-display text-sm font-bold text-slate-900">
              1.3. Elección justificada de 2 fuentes (1 pública y 1 privada)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {FINANCING_SOURCES.map((src) => (
                <article key={src.id} className="border border-slate-200 p-4">
                  <div className="text-xs font-semibold text-blue-800">{src.tipo}</div>
                  <h4 className="mt-1 font-display text-base font-bold text-slate-950">{src.entidad}</h4>
                  <div className="mt-0.5 text-xs font-medium text-slate-600">{src.programa}</div>

                  <div className="mt-3 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900">
                    Monto aplicable: <span className="font-mono text-blue-800">{src.montoAplicable}</span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                    {src.requisitosBases.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono font-semibold text-blue-700">0{idx + 1}</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 border-t border-slate-200 pt-2.5 text-xs text-slate-700">
                    <strong className="text-slate-900">Retribución:</strong> {src.retribucionYCondiciones}
                  </div>
                  <div className="mt-1.5 text-xs text-slate-700">
                    <strong className="text-slate-900">Justificación:</strong> {src.justificacionProyecto}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PREGUNTA 2 */}
          <section className="border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-950">
              2. ¿Cómo financiar un proyecto de investigación? (Concurso PROCIENCIA)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Formulación ajustada a las bases vigentes de Proyectos de Investigación Aplicada y Desarrollo Tecnológico de PROCIENCIA (CONCYTEC).
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="w-56 px-3 py-2 font-semibold">Elemento de las Bases</th>
                    <th className="px-3 py-2 font-semibold">Definición para el Proyecto ALMA (Grupo G02)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Concurso elegido</td>
                    <td className="px-3 py-2.5 text-slate-800">{PROCIENCIA_SHEET.concurso}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Entidad solicitante</td>
                    <td className="px-3 py-2.5 text-slate-800">{PROCIENCIA_SHEET.entidadSolicitante}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Entidad asociada</td>
                    <td className="px-3 py-2.5 text-slate-800">{PROCIENCIA_SHEET.entidadAsociada}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Modalidad y plazo</td>
                    <td className="px-3 py-2.5 text-slate-800">{PROCIENCIA_SHEET.modalidad}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Monto solicitado</td>
                    <td className="px-3 py-2.5 font-mono font-semibold text-blue-800">{PROCIENCIA_SHEET.montoSolicitado}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Contrapartida</td>
                    <td className="px-3 py-2.5 text-slate-800">{PROCIENCIA_SHEET.contrapartida}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Equipo participante</td>
                    <td className="px-3 py-2.5 text-slate-800">
                      <ul className="space-y-1">
                        {PROCIENCIA_SHEET.equipo.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-semibold text-slate-900">Resultados esperados</td>
                    <td className="px-3 py-2.5 text-slate-800">
                      <ul className="space-y-1">
                        {PROCIENCIA_SHEET.resultadosEsperados.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] italic text-slate-500">
              Fuente: Elaboración propia con base en PROCIENCIA (2025).
            </p>
          </section>

          {/* PREGUNTA 3 */}
          <section className="border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-950">
              3. El proyecto de investigación que formulamos (Ficha de 1 página)
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-800">{RESEARCH_PROJECT_SHEET.titulo}</p>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="bg-slate-50 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Problema científico-clínico</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-800">{RESEARCH_PROJECT_SHEET.problema}</p>
              </div>
              <div className="bg-slate-50 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Objetivo general</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-800">{RESEARCH_PROJECT_SHEET.objetivo}</p>
              </div>
              <div className="border border-slate-200 p-4">
                <div className="font-mono text-xs font-bold text-blue-800">TRL INICIAL → TRL 4</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{RESEARCH_PROJECT_SHEET.trlInicial}</p>
              </div>
              <div className="border border-slate-200 p-4">
                <div className="font-mono text-xs font-bold text-emerald-700">TRL FINAL → TRL 6</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">{RESEARCH_PROJECT_SHEET.trlFinal}</p>
              </div>
            </div>

            <h3 className="mt-5 font-display text-sm font-bold text-slate-900">
              Presupuesto por rubros del proyecto de investigación (S/ 96 000 total)
            </h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Rubro</th>
                    <th className="px-3 py-2 text-right font-semibold">PROCIENCIA</th>
                    <th className="px-3 py-2 text-right font-semibold">Contrapartida UPN</th>
                    <th className="px-3 py-2 text-right font-semibold">Total</th>
                    <th className="px-3 py-2 text-right font-semibold">%</th>
                    <th className="px-3 py-2 font-semibold">Detalle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {RESEARCH_BUDGET_ITEMS.map((item) => (
                    <tr key={item.rubro} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-semibold text-slate-900">{item.rubro}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(item.prociencia)}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(item.contrapartidaUpm)}</td>
                      <td className="px-3 py-2 text-right font-mono font-bold text-slate-900 tabular-nums">{formatSoles(item.total)}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{item.sharePercent}</td>
                      <td className="px-3 py-2 text-slate-700">{item.detalle}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold">
                    <td className="px-3 py-2 text-slate-900">TOTAL PROYECTO I+D+i</td>
                    <td className="px-3 py-2 text-right font-mono text-blue-800 tabular-nums">S/ 80 000</td>
                    <td className="px-3 py-2 text-right font-mono text-slate-900 tabular-nums">S/ 16 000</td>
                    <td className="px-3 py-2 text-right font-mono text-slate-950 tabular-nums">S/ 96 000</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">100 %</td>
                    <td className="px-3 py-2 text-slate-700">83,3 % RNR · 16,7 % contrapartida UPN</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] italic text-slate-500">Fuente: Elaboración propia.</p>

            {/* Plan de Publicación */}
            <div className="mt-4 bg-blue-50 p-4 text-xs text-blue-950">
              <div className="font-semibold">Plan de Publicación Científica (Scopus / WoS Q1):</div>
              <div className="mt-1 space-y-1">
                <div><strong>Revista:</strong> {RESEARCH_PROJECT_SHEET.publicacion.revista}</div>
                <div><strong>Cuartil:</strong> {RESEARCH_PROJECT_SHEET.publicacion.cuartil}</div>
                <div><strong>Costo de APC:</strong> {RESEARCH_PROJECT_SHEET.publicacion.apcUsd}</div>
                <div><strong>Artículo propuesto:</strong> <em>{RESEARCH_PROJECT_SHEET.publicacion.tituloArticuloPropuesto}</em></div>
              </div>
            </div>
          </section>

          {/* PREGUNTA 4 */}
          <section className="border border-slate-200 bg-white p-6">
            <h2 className="font-display text-lg font-bold text-slate-950">
              4. Capital semilla para impresión 3D o fabricación digital (StartUp Perú 70/30)
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Desglose de cotizaciones reales pieza por pieza (estructura del brazo 3D e implementos electrónicos), presupuesto 70/30 y carta de presentación.
            </p>

            {/* Cotizaciones pieza por pieza */}
            <h3 className="mt-5 font-display text-sm font-bold text-slate-900">
              4.1. Cotizaciones pieza por pieza: estructura del brazo 3D e implementos electrónicos
            </h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Categoría</th>
                    <th className="px-3 py-2 font-semibold">Pieza / Implemento</th>
                    <th className="px-3 py-2 font-semibold">Especificación Técnica</th>
                    <th className="px-3 py-2 font-semibold">Cantidad</th>
                    <th className="px-3 py-2 text-right font-semibold">Unitario</th>
                    <th className="px-3 py-2 text-right font-semibold">Lote 30 / Capex</th>
                    <th className="px-3 py-2 font-semibold">Proveedor Ref.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {PIECEWISE_QUOTES_3D_ELECTRONICS.map((q) => (
                    <tr key={q.pieza} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-medium text-slate-700 whitespace-nowrap">{q.categoria}</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">{q.pieza}</td>
                      <td className="px-3 py-2 text-slate-700">{q.especificacion}</td>
                      <td className="px-3 py-2 text-slate-700 whitespace-nowrap">{q.cantidadPorUnidad}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(q.costoUnitarioSoles)}</td>
                      <td className="px-3 py-2 text-right font-mono font-semibold text-blue-800 tabular-nums">
                        {formatSoles(q.costoLote30Soles)}
                      </td>
                      <td className="px-3 py-2 text-slate-600">{q.proveedorReferencial}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold">
                    <td colSpan={4} className="px-3 py-2 text-slate-900">
                      BOM directo unitario por exoesqueleto (3D + Electrónica + Calibración) + 2 Impresoras 3D FDM
                    </td>
                    <td className="px-3 py-2 text-right font-mono text-emerald-700 tabular-nums">S/ 420 / u.</td>
                    <td className="px-3 py-2 text-right font-mono text-slate-950 tabular-nums">S/ 19 400</td>
                    <td className="px-3 py-2 text-slate-600">Lote 30 u. + Capex 3D</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] italic text-slate-500">Fuente: Elaboración propia.</p>

            {/* Presupuesto 70/30 */}
            <h3 className="mt-6 font-display text-sm font-bold text-slate-900">
              4.2. Presupuesto 70/30 para StartUp Perú (Total S/ 70 000)
            </h3>
            <div className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Rubro</th>
                    <th className="px-3 py-2 text-right font-semibold">ProInnóvate 70 %</th>
                    <th className="px-3 py-2 text-right font-semibold">Monetario 10 %</th>
                    <th className="px-3 py-2 text-right font-semibold">No Monet. 20 %</th>
                    <th className="px-3 py-2 text-right font-semibold">Total (100 %)</th>
                    <th className="px-3 py-2 font-semibold">Sustento de Cotización</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {STARTUP_PERU_BUDGET_70_30.map((r) => (
                    <tr key={r.rubro} className="hover:bg-slate-50/70">
                      <td className="px-3 py-2 font-semibold text-slate-900">{r.rubro}</td>
                      <td className="px-3 py-2 text-right font-mono text-blue-800 tabular-nums">{formatSoles(r.proinnovate70)}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(r.monetario10)}</td>
                      <td className="px-3 py-2 text-right font-mono tabular-nums">{formatSoles(r.noMonetario20)}</td>
                      <td className="px-3 py-2 text-right font-mono font-bold text-slate-900 tabular-nums">{formatSoles(r.total)}</td>
                      <td className="px-3 py-2 text-slate-700">{r.sustentoCotizacion}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold">
                    <td className="px-3 py-2 text-slate-900">TOTAL PRESUPUESTO 70/30</td>
                    <td className="px-3 py-2 text-right font-mono text-blue-800 tabular-nums">S/ 49 000 (70 %)</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">S/ 7 000 (10 %)</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums">S/ 14 000 (20 %)</td>
                    <td className="px-3 py-2 text-right font-mono text-slate-950 tabular-nums">S/ 70 000</td>
                    <td className="px-3 py-2 text-emerald-700">Cumple regla 70 / 10 / 20</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[11px] italic text-slate-500">
              Fuente: Elaboración propia con base en ProInnóvate (2025).
            </p>

            {/* Carta de presentación */}
            <div className="mt-6 border border-slate-200 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-950">
                    4.3. Carta de Presentación de 1 página — StartUp Perú
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    <strong>Incubadora elegida:</strong> {STARTUP_PERU_LETTER.incubadoraElegida}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void handleCopy(
                      'carta-s15',
                      `${STARTUP_PERU_LETTER.fecha}\n${STARTUP_PERU_LETTER.destinatario}\nAsunto: ${STARTUP_PERU_LETTER.asunto}\n\n${STARTUP_PERU_LETTER.parrafos.join('\n\n')}`,
                    )
                  }
                  className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {copiedId === 'carta-s15' ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === 'carta-s15' ? 'Carta copiada' : 'Copiar carta'}
                </button>
              </div>

              <div className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-800">
                <p className="text-slate-500">
                  {STARTUP_PERU_LETTER.fecha} · {STARTUP_PERU_LETTER.destinatario}
                </p>
                <p className="font-semibold text-slate-900">{STARTUP_PERU_LETTER.asunto}</p>
                {STARTUP_PERU_LETTER.parrafos.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* VISTA 2: PRESENTACIÓN CONJUNTA GRUPAL (8 LÁMINAS + GUION CONCISO)   */}
      {/* =================================================================== */}
      {activeSubTab === 'presentacion' && (
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border border-slate-200 bg-white px-4 py-3">
            <div>
              <div className="text-xs font-semibold text-slate-900">
                Presentación Conjunta · Grupo {SEMANA15_METADATA.groupCode} (UPN Mecatrónica)
              </div>
              <div className="text-xs text-slate-500 tabular-nums">
                Exposición unida de todo el equipo · Guion conciso: {totalDeckWords} palabras totales en 8 láminas
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setCaptureMode((v) => !v)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                {captureMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                {captureMode ? 'Mostrar guion lateral' : 'Modo captura PPT'}
              </button>
              <button
                type="button"
                onClick={() => void onExportPpt()}
                disabled={exportingPpt}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-blue-700 bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                {exportingPpt ? 'Generando PPT S15...' : 'Exportar PPT S15 (.pptx)'}
              </button>
            </div>
          </div>

          <div className={`grid grid-cols-1 gap-5 ${captureMode ? '' : 'lg:grid-cols-12 items-stretch'}`}>
            {/* Lienzo blanco 16:9 limpio (idéntico al diseño HTML sin franja azul/oscura) */}
            <div className={captureMode ? 'mx-auto w-full max-w-[1160px]' : 'lg:col-span-8 flex flex-col'}>
              <div className="relative aspect-video w-full overflow-hidden border border-slate-300 bg-white text-slate-900 shadow-sm">
                <div className="flex h-full flex-col justify-between p-6 sm:p-8 md:p-10">
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      <span>
                        Diapositiva {slide.number} / {SEMANA15_JOINT_SLIDES.length} · {slide.sectionTag}
                      </span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        {slide.timeRange} · Grupo {SEMANA15_METADATA.groupCode}
                      </span>
                    </div>

                    <div className="mt-5">
                      <h2
                        className={`font-display font-bold tracking-tight text-slate-950 ${
                          slide.number === 1
                            ? 'text-xl sm:text-2xl md:text-[28px] leading-tight'
                            : 'text-lg sm:text-xl md:text-2xl leading-snug'
                        }`}
                      >
                        {slide.title}
                      </h2>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600">{slide.subtitle}</p>
                    </div>

                    {slide.kpis && slide.kpis.length > 0 && (
                      <div
                        className={`mt-5 grid gap-3 ${
                          slide.kpis.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                        }`}
                      >
                        {slide.kpis.map((kpi) => (
                          <div key={kpi.label} className="bg-slate-50 px-3.5 py-3">
                            <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                              {kpi.label}
                            </div>
                            <div className="mt-1 font-display text-lg sm:text-xl md:text-2xl font-bold text-blue-800 tabular-nums">
                              {kpi.value}
                            </div>
                            {kpi.note && <div className="mt-0.5 text-[11px] text-slate-600">{kpi.note}</div>}
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="mt-5 space-y-2">
                      {slide.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                          <span className="mt-1 font-mono text-xs font-semibold text-blue-700 tabular-nums">
                            0{idx + 1}
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {slide.highlightNote && (
                      <p className="mt-4 bg-blue-50 px-3.5 py-2 text-xs font-medium text-blue-950">
                        {slide.highlightNote}
                      </p>
                    )}

                    {slide.referenceTags && slide.referenceTags.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-2.5 text-[11px] text-slate-600">
                        <span className="font-semibold text-slate-700">Fuentes citadas:</span>
                        {slide.referenceTags.map((tag) => (
                          <span key={tag} className="font-mono text-slate-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 text-[11px] text-slate-500">
                    <span>ALMA · Exoesqueleto Mecatrónico UPN (Grupo {SEMANA15_METADATA.groupCode}) · Semana 15</span>
                    <span className="font-mono">Exposición Conjunta · UPN Mecatrónica</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border border-slate-200 bg-white px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                    disabled={slideIndex === 0}
                    className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => Math.min(SEMANA15_JOINT_SLIDES.length - 1, i + 1))}
                    disabled={slideIndex === SEMANA15_JOINT_SLIDES.length - 1}
                    className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                  >
                    Siguiente
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {SEMANA15_JOINT_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`whitespace-nowrap shrink-0 border px-2.5 py-1 text-xs font-mono tabular-nums ${
                        idx === slideIndex
                          ? 'border-blue-700 bg-blue-700 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {s.number}
                    </button>
                  ))}
                </div>

                <span className="text-[11px] text-slate-500">Flechas ← / → para cambiar</span>
              </div>
            </div>

            {!captureMode && (
              <aside className="lg:col-span-4 flex flex-col justify-between border border-slate-200 bg-white p-5">
                <div>
                  <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-blue-800">
                        <Mic className="h-3.5 w-3.5" />
                        Guion Conciso (Grupo G02)
                      </div>
                      <h3 className="mt-1 font-display text-base font-semibold text-slate-900">
                        Lámina {slide.number}: {slide.sectionTag}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopy(`slide-${slide.id}`, slide.speechScript)}
                      className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {copiedId === `slide-${slide.id}` ? (
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copiedId === `slide-${slide.id}` ? 'Copiado' : 'Copiar'}
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 tabular-nums">
                    <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                      <Clock className="h-3.5 w-3.5 text-slate-500" />
                      {slide.timeRange}
                    </span>
                    <span>·</span>
                    <span>{slideWordCount} palabras (directo al punto)</span>
                  </div>

                  <div className="mt-4 bg-slate-50 p-4">
                    <p className="text-sm leading-relaxed text-slate-800">{slide.speechScript}</p>
                  </div>

                  <div className="mt-4 border-t border-slate-200 pt-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                      Indicaciones para el equipo
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">{slide.deliveryCue}</p>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-3 text-xs text-slate-500">
                  Exposición conjunta unificada del Grupo {SEMANA15_METADATA.groupCode} (sin guiones separados por integrante).
                </div>
              </aside>
            )}
          </div>
        </section>
      )}

      {/* =================================================================== */}
      {/* VISTA 3: REFERENCIAS OFICIALES EN FORMATO APA 7                     */}
      {/* =================================================================== */}
      {activeSubTab === 'referencias' && (
        <section className="border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-950">
                Referencias Oficiales en Formato APA 7.ª Edición
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Fuentes institucionales consultadas para bases PROCIENCIA, CONCYTEC TRL, ProInnóvate StartUp Perú, banca/SBS, COFIDE y JNER.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                void handleCopy(
                  'all-apa7',
                  SEMANA15_APA7_REFERENCES.map((r) => `${r.citation} ${r.url}`).join('\n\n'),
                )
              }
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-slate-900 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {copiedId === 'all-apa7' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedId === 'all-apa7' ? 'Todas copiadas' : 'Copiar lista APA 7'}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {refCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setRefCategory(cat)}
                  className={`whitespace-nowrap shrink-0 border px-2.5 py-1 text-xs font-medium transition-colors ${
                    refCategory === cat
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={refQuery}
                onChange={(e) => setRefQuery(e.target.value)}
                placeholder="Filtrar fuente o sección..."
                className="w-full border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
            {filteredRefs.map((ref) => (
              <article key={ref.id} className="flex flex-wrap items-start justify-between gap-4 py-4">
                <div className="max-w-4xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-blue-800">{ref.id}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ref.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Aplicado en: {ref.usedIn}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-900">{ref.citation}</p>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-blue-700 hover:underline"
                  >
                    {ref.url}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopy(ref.id, `${ref.citation} ${ref.url}`)}
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {copiedId === ref.id ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === ref.id ? 'Copiada' : 'Copiar cita'}
                </button>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
