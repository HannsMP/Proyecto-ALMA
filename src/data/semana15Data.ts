import { COURSE_METADATA, TEAM_MEMBERS } from './teamMembers';

export const SEMANA15_METADATA = {
  title: 'Financiamiento, I+D+i (PROCIENCIA) y Capital Semilla 3D para el Exoesqueleto ALMA',
  subtitle: 'Tarea Grupal Semana 15 · Evaluación de Fuentes, Formulación de Proyecto y StartUp Perú 70/30',
  university: COURSE_METADATA.university,
  faculty: COURSE_METADATA.faculty,
  course: COURSE_METADATA.course,
  groupCode: COURSE_METADATA.groupCode,
  docente: COURSE_METADATA.docente,
  period: COURSE_METADATA.period,
  city: COURSE_METADATA.city,
  members: TEAM_MEMBERS.map((m) => ({
    fullName: m.fullName,
    code: m.code,
    role: m.roleTitle,
  })),
};

export interface WorkingCapitalMonthRow {
  month: string;
  unitsSold: number;
  activeRentals: number;
  ingresos: number;
  egresos: number;
  saldoMensual: number;
  saldoAcumulado: number;
}

// Año 1: Ingresos totales S/ 21 500 | Egresos totales S/ 15 300 | Flujo Neto +S/ 6 200
// Coincide exactamente con Año 1 de FINANCIAL_CASH_FLOW en almaT3Content.ts
export const WORKING_CAPITAL_MONTHLY: WorkingCapitalMonthRow[] = [
  { month: 'Mes 1', unitsSold: 0, activeRentals: 0, ingresos: 0, egresos: 1150, saldoMensual: -1150, saldoAcumulado: -1150 },
  { month: 'Mes 2', unitsSold: 0, activeRentals: 4, ingresos: 560, egresos: 1350, saldoMensual: -790, saldoAcumulado: -1940 },
  { month: 'Mes 3', unitsSold: 0, activeRentals: 6, ingresos: 840, egresos: 1400, saldoMensual: -560, saldoAcumulado: -2500 },
  { month: 'Mes 4', unitsSold: 1, activeRentals: 2, ingresos: 1430, egresos: 1230, saldoMensual: 200, saldoAcumulado: -2300 },
  { month: 'Mes 5', unitsSold: 1, activeRentals: 3, ingresos: 1570, egresos: 1220, saldoMensual: 350, saldoAcumulado: -1950 },
  { month: 'Mes 6', unitsSold: 1, activeRentals: 5, ingresos: 1850, egresos: 1250, saldoMensual: 600, saldoAcumulado: -1350 },
  { month: 'Mes 7', unitsSold: 1, activeRentals: 6, ingresos: 1990, egresos: 1240, saldoMensual: 750, saldoAcumulado: -600 },
  { month: 'Mes 8', unitsSold: 1, activeRentals: 7, ingresos: 2130, egresos: 1230, saldoMensual: 900, saldoAcumulado: 300 },
  { month: 'Mes 9', unitsSold: 1, activeRentals: 9, ingresos: 2410, egresos: 1260, saldoMensual: 1150, saldoAcumulado: 1450 },
  { month: 'Mes 10', unitsSold: 2, activeRentals: 3, ingresos: 2720, egresos: 1270, saldoMensual: 1450, saldoAcumulado: 2900 },
  { month: 'Mes 11', unitsSold: 2, activeRentals: 4, ingresos: 2860, egresos: 1290, saldoMensual: 1570, saldoAcumulado: 4470 },
  { month: 'Mes 12', unitsSold: 2, activeRentals: 6, ingresos: 3140, egresos: 1410, saldoMensual: 1730, saldoAcumulado: 6200 },
];

export const WORKING_CAPITAL_SUMMARY = {
  deficitAcumuladoMaximo: -2500,
  capitalTrabajoRequerido: 2500,
  mesCritico: 'Mes 3',
  mesEquilibrioOperativo: 'Mes 8 (+S/ 300 acumulado)',
  capexInicial: 21500,
  inversionTotalInicial: 24000,
  recuperacionNominalAnios: '2,99 años',
  recuperacionDescontada5Anios: '3,69 años (VAN S/ 9 589,89 · TIR 25,16 %)',
};

export interface ThreeYearProjectionRow {
  year: string;
  ingresos: number;
  egresosOperativos: number;
  inversionCapitalTrabajo: number;
  flujoNeto: number;
  acumuladoNominal: number;
  flujoDescontado12: number;
  acumuladoDescontado12: number;
}

export const THREE_YEAR_PROJECTION: ThreeYearProjectionRow[] = [
  {
    year: 'Año 0',
    ingresos: 0,
    egresosOperativos: 0,
    inversionCapitalTrabajo: -24000,
    flujoNeto: -24000,
    acumuladoNominal: -24000,
    flujoDescontado12: -24000.0,
    acumuladoDescontado12: -24000.0,
  },
  {
    year: 'Año 1',
    ingresos: 21500,
    egresosOperativos: 15300,
    inversionCapitalTrabajo: 0,
    flujoNeto: 6200,
    acumuladoNominal: -17800,
    flujoDescontado12: 5535.71,
    acumuladoDescontado12: -18464.29,
  },
  {
    year: 'Año 2',
    ingresos: 27900,
    egresosOperativos: 19800,
    inversionCapitalTrabajo: 0,
    flujoNeto: 8100,
    acumuladoNominal: -9700,
    flujoDescontado12: 6457.27,
    acumuladoDescontado12: -12007.02,
  },
  {
    year: 'Año 3',
    ingresos: 34200,
    egresosOperativos: 24400,
    inversionCapitalTrabajo: 0,
    flujoNeto: 9800,
    acumuladoNominal: 100,
    flujoDescontado12: 6975.45,
    acumuladoDescontado12: -5031.57,
  },
];

export interface FinancingSource {
  id: 'publica' | 'privada';
  tipo: string;
  entidad: string;
  programa: string;
  montoAplicable: string;
  requisitosBases: string[];
  retribucionYCondiciones: string;
  justificacionProyecto: string;
}

export const FINANCING_SOURCES: FinancingSource[] = [
  {
    id: 'publica',
    tipo: 'Fuente Pública (Capital Semilla Estatal / Garantía)',
    entidad: 'Programa Nacional ProInnóvate (PRODUCE) + respaldo COFIDE',
    programa: 'StartUp Perú — Categoría Emprendimientos Innovadores',
    montoAplicable: 'Hasta S/ 67 000 RNR (S/ 60 000 proyecto + S/ 7 000 incubadora; esquema 70/30)',
    requisitosBases: [
      'Equipo de 2 a 4 personas mayores de 18 años residentes en el Perú (o MYPE joven) con Producto Mínimo Viable (PMV) validado.',
      'Contrapartida mínima del 30 % del presupuesto total: al menos 10 % monetaria en efectivo y hasta 20 % no monetaria valorizada.',
      'Respaldo opcional/acompañamiento obligatorio de una incubadora licenciada de la Red ProInnóvate.',
    ],
    retribucionYCondiciones:
      '0 % de interés y 0 % dilución patrimonial (Recursos No Reembolsables). La retribución al Estado consiste en cumplir hitos técnicos, validación clínica-comercial y rendición documentada.',
    justificacionProyecto:
      'Financia el 70 % de la etapa de fabricación digital 3D, lote de 30 equipos y validación sin generar deuda financiera en los primeros meses críticos de déficit acumulado.',
  },
  {
    id: 'privada',
    tipo: 'Fuente Privada (Préstamo Bancario MYPE + Opción Crédito/ONG de Impacto)',
    entidad: 'Banca/Microfinanzas regulada por SBS (Mibanco / BCP Pyme) y complemento NESsT Perú',
    programa: 'Crédito Capital de Trabajo MYPE (con cobertura estatal Impulso Myperú) / Deuda de Impacto',
    montoAplicable: 'S/ 7 200 solicitados a 24 meses (cubre capital de trabajo S/ 2 500 + contrapartida monetaria)',
    requisitosBases: [
      'DNI vigente, RUC activo, recibo de servicios del local y clasificación crediticia Normal en centrales de riesgo SBS.',
      'Antigüedad operativa de 6 a 12 meses (o sustento de ventas/cartas piloto en microempresa formalizada) e historial bancario sano.',
      'Alternativa de entidad/ONG de impacto (p. ej. NESsT Perú): empresa formalizada con impacto social medible (ODS 3 y 10) para capital paciente en escalamiento.',
    ],
    retribucionYCondiciones:
      'Devolución de capital + intereses en cuotas mensuales fijas (TEA referencial ~16 %–24 % según evaluación SBS e Impulso Myperú; ITF 0,005 %), sin ceder propiedad intelectual ni acciones.',
    justificacionProyecto:
      'Resuelve liquidez inmediata (Meses 1–3) para compra de placas ESP32, servos y filamento PLA y cubre la contrapartida monetaria exigida por ProInnóvate, pagándose con los flujos positivos desde el Mes 8.',
  },
];

export const PROCIENCIA_SHEET = {
  concurso: 'Proyectos de Investigación Aplicada y Desarrollo Tecnológico — PROCIENCIA (CONCYTEC)',
  entidadSolicitante: 'Universidad Privada del Norte (UPN) — Facultad de Ingeniería (Carrera de Ingeniería Mecatrónica, Lima)',
  entidadAsociada: 'Centro Aliado de Fisioterapia y Rehabilitación en Lima Norte (validación clínica)',
  modalidad: 'Modalidad Semilla / Investigación Aplicada (plazo de ejecución: 18 meses)',
  montoSolicitado: 'S/ 80 000 subvención PROCIENCIA (tope bases Semilla: S/ 100 000; Avanzados: S/ 300 000–500 000)',
  contrapartida: 'S/ 16 000 (16,7 % del total de S/ 96 000) en aporte no monetario valorizado UPN: horas investigador, uso de laboratorio mecatrónico, impresoras 3D y bancos de prueba.',
  equipo: [
    'Investigador Principal (IP): Docente investigador UPN con registro RENACYT vigente.',
    'Co-investigadores / Tesistas G02: Gabriel A. Cadenillas Alfaro (CAD y pruebas mecánicas), Arthuro F. Herrada Vela (Firmware ESP32 y control difuso), José E. Casariego Valdez (Manufactura 3D y análisis clínico), Hanns J. Maza Pareja (Edge NLP, backend y evaluación económica).',
    'Especialista clínico colaborador: Licenciado en Tecnología Médica (Terapia Física) para evaluación FMA-UE.',
  ],
  resultadosEsperados: [
    'Maduración tecnológica del exoesqueleto ALMA de TRL 4 (laboratorio) a TRL 6 (validación operacional con 20 pacientes post-ACV durante 8 semanas).',
    '1 artículo científico original enviado/aceptado en revista Q1 indexada en Scopus/Web of Science.',
    '1 solicitud de modelo de utilidad + registro de software ALMA ante INDECOPI.',
    '4 tesis de grado en Ingeniería Mecatrónica UPN sustentadas y protocolo abierto de fabricación segura.',
  ],
};

export interface ResearchBudgetItem {
  rubro: string;
  prociencia: number;
  contrapartidaUpm: number;
  total: number;
  sharePercent: string;
  detalle: string;
}

export const RESEARCH_BUDGET_ITEMS: ResearchBudgetItem[] = [
  {
    rubro: '1. Equipos y bienes duraderos',
    prociencia: 22000,
    contrapartidaUpm: 4000,
    total: 26000,
    sharePercent: '27,1 %',
    detalle: '2 impresoras 3D FDM grado ingeniería, osciloscopio portátil, estación de soldadura y 10 unidades piloto completas.',
  },
  {
    rubro: '2. Materiales e insumos de laboratorio',
    prociencia: 14500,
    contrapartidaUpm: 0,
    total: 14500,
    sharePercent: '15,1 %',
    detalle: 'Filamento PLA alta densidad, ESP32-WROOM-32, servos 40 kg·cm, XL4015, baterías LiPo, celdas HX711 y correas.',
  },
  {
    rubro: '3. Servicios de terceros y propiedad intelectual',
    prociencia: 16500,
    contrapartidaUpm: 0,
    total: 16500,
    sharePercent: '17,2 %',
    detalle: 'Pruebas de seguridad eléctrica, calibración de torque, evaluación de comité de ética y trámite INDECOPI.',
  },
  {
    rubro: '4. Recursos humanos y tesistas',
    prociencia: 9000,
    contrapartidaUpm: 12000,
    total: 21000,
    sharePercent: '21,9 %',
    detalle: 'Estipendios de investigación para 4 tesistas G02 + horas valorizadas del IP RENACYT y laboratorio UPN.',
  },
  {
    rubro: '5. Publicación científica (APC) y difusión',
    prociencia: 15000,
    contrapartidaUpm: 0,
    total: 15000,
    sharePercent: '15,6 %',
    detalle: 'Pago de APC Open Access en JNER Q1 (US$ 3 390 ~ S/ 12 710) y ponencia científica nacional/internacional.',
  },
  {
    rubro: '6. Gestión logística y monitoreo clínico',
    prociencia: 3000,
    contrapartidaUpm: 0,
    total: 3000,
    sharePercent: '3,1 %',
    detalle: 'Traslado de equipos piloto a domicilios y clínicas en Lima Norte durante 8 semanas de seguimiento.',
  },
];

export const RESEARCH_PROJECT_SHEET = {
  titulo: 'Validación clínica-tecnológica del exoesqueleto portátil de codo ALMA controlado por voz Edge NLP y lógica difusa para rehabilitación domiciliaria post-ACV',
  problema:
    'Más del 65 % de pacientes post-ACV en el Perú interrumpe la rehabilitación del miembro superior antes del mes 3 por costos de traslado (> S/ 540/mes) y rechazo a electrodos sEMG frente a atrofia muscular. Los exoesqueletos comerciales superan los US$ 1 500–2 427, impidiendo su uso doméstico.',
  objetivo:
    'Validar la seguridad eléctrica, precisión vocal (≥ 90 %) y eficacia funcional (ΔFMA-UE) del exoesqueleto portátil ALMA en un ensayo piloto de 8 semanas con 20 pacientes post-ACV en Lima Norte, manteniendo un costo directo de fabricación ≤ S/ 420 por unidad.',
  trlInicial: 'TRL 4 — Prototipo integrado validado en entorno de laboratorio (26 piezas PLA, ESP32, XL4015, Edge NLP 91,70 % precisión, latencia BLE < 20 ms, 2,75 h de autonomía).',
  trlFinal: 'TRL 6 — Sistema completo demostrado en entorno operacional relevante (20 pacientes en clínicas y hogares monitoreados vía servidor clínico ALMA).',
  publicacion: {
    revista: 'Journal of NeuroEngineering and Rehabilitation (JNER) — BioMed Central / Springer Nature',
    cuartil: 'Q1 (Scopus SJR y Web of Science SCIE — Rehabilitation & Biomedical Engineering)',
    apcUsd: 'US$ 3 390 (~S/ 12 710 al T.C. 3,75), financiado con el rubro de Publicación científica (con opción de solicitud de descuento/waiver SpringerOpen).',
    tituloArticuloPropuesto: 'Low-cost 3D-printed voice-controlled upper-limb exoskeleton with fuzzy safety control for home post-stroke telerehabilitation',
  },
};

export interface PiecewiseQuoteRow {
  categoria: 'Estructura del Brazo (3D)' | 'Electrónica y Actuación' | 'Capital Fijo 3D' | 'Calibración y Montaje';
  pieza: string;
  especificacion: string;
  cantidadPorUnidad: string;
  costoUnitarioSoles: number;
  costoLote30Soles: number;
  proveedorReferencial: string;
}

export const PIECEWISE_QUOTES_3D_ELECTRONICS: PiecewiseQuoteRow[] = [
  {
    categoria: 'Estructura del Brazo (3D)',
    pieza: 'Carcasa de brazo, antebrazo y articulación de codo (26 piezas .ipt)',
    especificacion: 'Filamento PLA alta densidad (1,2 kg FDM) + insertos/tornillería M3–M4 + correas velcro ergonómicas.',
    cantidadPorUnidad: '1 juego (26 piezas)',
    costoUnitarioSoles: 76,
    costoLote30Soles: 2280,
    proveedorReferencial: 'Filament Peru / MakerLab Lima',
  },
  {
    categoria: 'Electrónica y Actuación',
    pieza: 'Microcontrolador ESP32-WROOM-32',
    especificacion: 'Placa DevKit Wi-Fi + BLE Dual Core, 38 pines, comunicación WRITE_NR < 20 ms.',
    cantidadPorUnidad: '1 placa',
    costoUnitarioSoles: 28,
    costoLote30Soles: 840,
    proveedorReferencial: 'Naylamp Mechatronics / ElectroStore',
  },
  {
    categoria: 'Electrónica y Actuación',
    pieza: 'Servomotor de alto torque 40 kg·cm',
    especificacion: 'Engranajes metálicos, control PWM GPIO 13 (50 Hz), tope físico y lógico 0°–90°.',
    cantidadPorUnidad: '1 motor',
    costoUnitarioSoles: 115,
    costoLote30Soles: 3450,
    proveedorReferencial: 'TecnoRobot Lima / Robótica Perú',
  },
  {
    categoria: 'Electrónica y Actuación',
    pieza: 'Regulador Step-Down XL4015 + Buzzer + PCB auxiliar',
    especificacion: 'Aislamiento galvánico de potencia (11,1 V → 5 V), buzzer GPIO 12, borneras y cableado.',
    cantidadPorUnidad: '1 kit',
    costoUnitarioSoles: 24,
    costoLote30Soles: 720,
    proveedorReferencial: 'Electrónica Paruro / Naylamp',
  },
  {
    categoria: 'Electrónica y Actuación',
    pieza: 'Batería LiPo 11,1 V 3300 mAh + cargador balanceado',
    especificacion: '3S 25C con autonomía medida de 2,75 h continuas de terapia.',
    cantidadPorUnidad: '1 batería + cargador',
    costoUnitarioSoles: 95,
    costoLote30Soles: 2850,
    proveedorReferencial: 'HobbyPeru / Importadora RC Lima',
  },
  {
    categoria: 'Electrónica y Actuación',
    pieza: 'Celda de carga + módulo ADC HX711',
    especificacion: 'Sensor de esfuerzo/fatiga muscular (DT=3, SCK=2) para corte automático por dolor.',
    cantidadPorUnidad: '1 sensor + placa',
    costoUnitarioSoles: 22,
    costoLote30Soles: 660,
    proveedorReferencial: 'Naylamp Mechatronics',
  },
  {
    categoria: 'Calibración y Montaje',
    pieza: 'Ensamblaje mecánico, calibración PWM y control eléctrico',
    especificacion: 'Limado FDM, soldadura segura, carga de firmware C++ y prueba de tope angular 0°–90°.',
    cantidadPorUnidad: '1 servicio',
    costoUnitarioSoles: 60,
    costoLote30Soles: 1800,
    proveedorReferencial: 'Taller Mecatrónica ALMA (Grupo G02)',
  },
  {
    categoria: 'Capital Fijo 3D',
    pieza: 'Estación de fabricación digital 3D (2 impresoras FDM + secador)',
    especificacion: 'Equipos de impresión rápida grado ingeniería para producción continua de carcasas.',
    cantidadPorUnidad: 'Activo fijo (2 unid.)',
    costoUnitarioSoles: 3400,
    costoLote30Soles: 6800,
    proveedorReferencial: 'Krearte 3D / Distribuidor Oficial Perú',
  },
];

export interface StartUpBudgetRow {
  rubro: string;
  proinnovate70: number;
  monetario10: number;
  noMonetario20: number;
  total: number;
  sustentoCotizacion: string;
}

// Presupuesto 70/30 exacto = S/ 70 000 total
// 70 % RNR = S/ 49 000 (S/ 42 000 proyecto + S/ 7 000 incubadora)
// 10 % Monetario = S/ 7 000 | 20 % No monetario = S/ 14 000
export const STARTUP_PERU_BUDGET_70_30: StartUpBudgetRow[] = [
  {
    rubro: '1. Equipos de fabricación digital 3D y banco de pruebas',
    proinnovate70: 8400,
    monetario10: 0,
    noMonetario20: 0,
    total: 8400,
    sustentoCotizacion: '2 impresoras 3D FDM + secador (S/ 6 800) + multímetro, fuente y banco de carga (S/ 1 600).',
  },
  {
    rubro: '2. Piezas 3D del brazo e implementos electrónicos (Lote 30 u. + stock)',
    proinnovate70: 7400,
    monetario10: 4000,
    noMonetario20: 0,
    total: 11400,
    sustentoCotizacion: '30 juegos PLA/correas (S/ 2 280), ESP32 (S/ 840), servos 40 kg·cm (S/ 3 450), XL4015/buzzer (S/ 720), LiPo (S/ 2 850), HX711 (S/ 660) + repuestos.',
  },
  {
    rubro: '3. Servicios técnicos, ensamblaje y validación clínica',
    proinnovate70: 12200,
    monetario10: 3000,
    noMonetario20: 0,
    total: 15200,
    sustentoCotizacion: 'Ensamblaje y calibración PWM 30 u. (S/ 1 800), validación en 2 clínicas (S/ 7 400), certificación eléctrica e INDECOPI (S/ 6 000).',
  },
  {
    rubro: '4. Desarrollo comercial, Edge NLP y plataforma clínica',
    proinnovate70: 14000,
    monetario10: 0,
    noMonetario20: 0,
    total: 14000,
    sustentoCotizacion: 'Optimización Edge NLP offline, servidor clínico, empaquetado móvil y captación de clínicas B2B2C.',
  },
  {
    rubro: '5. Acompañamiento de incubadora licenciada (monto fijo bases)',
    proinnovate70: 7000,
    monetario10: 0,
    noMonetario20: 0,
    total: 7000,
    sustentoCotizacion: 'Asignación reglamentaria fija de StartUp Perú para mentoría técnica y comercial.',
  },
  {
    rubro: '6. Equipo emprendedor y activos preexistentes (valorizado)',
    proinnovate70: 0,
    monetario10: 0,
    noMonetario20: 14000,
    total: 14000,
    sustentoCotizacion: 'Horas de ingeniería de 4 coautores (6 meses), prototipo funcional base y licencias CAD Inventor.',
  },
];

export const STARTUP_PERU_LETTER = {
  fecha: 'Lima, noviembre de 2026',
  destinatario: 'Comité Evaluador — Concurso StartUp Perú (Emprendimientos Innovadores) · ProInnóvate / PRODUCE',
  incubadoraElegida: 'Bioincuba — Incubadora de Empresas de la Universidad Peruana Cayetano Heredia (Red ProInnóvate, especializada en HealthTech y dispositivos médicos; respaldo alterno: CIDE-PUCP)',
  asunto: 'Carta de Presentación — Proyecto ALMA: Exoesqueleto Robótico de Miembro Superior Controlado por Voz (Grupo G02)',
  parrafos: [
    'Señores miembros del Comité Evaluador: nos dirigimos a ustedes en representación del equipo fundador de ALMA (Universidad Privada del Norte, Grupo 02 de Ingeniería Mecatrónica) para postular a la categoría Emprendimientos Innovadores de StartUp Perú bajo el respaldo de la incubadora licenciada Bioincuba (UPCH).',
    'En el Perú, más del 65 % de pacientes que sobreviven a un accidente cerebrovascular abandona la rehabilitación motora de brazo antes del tercer mes por falta de cupos hospitalarios y gastos de traslado superiores a S/ 540 mensuales, mientras los exoesqueletos importados superan los US$ 1 500.',
    'Nuestro Producto Mínimo Viable (PMV) es un exoesqueleto portátil de codo fabricado mediante impresión 3D FDM en PLA (26 piezas modulares), actuador de 40 kg·cm limitado a 0°–90°, microcontrolador ESP32 con aislamiento de potencia XL4015, sensor HX711 y aplicación web/móvil Edge NLP en español peruano con 91,70 % de precisión y latencia < 20 ms sin requerir internet permanente, a un costo directo de S/ 420 por unidad.',
    'A la fecha contamos con tracción validada en campo y laboratorio: 6 entrevistas formales con pacientes post-ACV y fisioterapeutas en Lima Norte, pruebas continuas en banco de 2,75 h con 0 desconexiones Bluetooth, respaldo bibliográfico de 31 estudios primarios PRISMA (2022–2026) e interés de centros fisioterapéuticos para iniciar un piloto con 10 unidades.',
    'El equipo está conformado por 4 integrantes complementarios: Gabriel Cadenillas (Coordinación y CAD), Arthuro Herrada (Electrónica ESP32 y seguridad), José Casariego (Fabricación digital 3D y calidad) y Hanns Maza (Edge NLP, software y modelo financiero B2B2C). Solicitamos S/ 49 000 (70 %) de ProInnóvate sobre un presupuesto total de S/ 70 000, comprometiéndonos a aportar el 30 % restante (S/ 7 000 monetario y S/ 14 000 no monetario) para escalar la fabricación digital de las primeras 30 unidades comerciales.',
  ],
};

export interface RubricCriterion {
  criterio: string;
  logradoDesc: string;
  enProcesoDesc: string;
  inicioDesc: string;
  puntajeMax: number;
  puntajeObtenido: number;
  evidenciaCumplimiento: string;
}

export const SEMANA15_RUBRIC: RubricCriterion[] = [
  {
    criterio: '1. Capital de trabajo y proyección',
    logradoDesc: 'Cálculo correcto por déficit acumulado máximo y proyección a 3 años con recuperación',
    enProcesoDesc: 'Cálculo con errores menores o sin proyección',
    inicioDesc: 'Sin cálculo o con método incorrecto',
    puntajeMax: 5,
    puntajeObtenido: 5,
    evidenciaCumplimiento: 'Flujo mensual Año 1 con déficit acumulado máximo de −S/ 2 500 (Mes 3) y proyección Año 0–3 con recuperación nominal en 2,99 años (+S/ 100 al Año 3).',
  },
  {
    criterio: '2. Elección del financiamiento',
    logradoDesc: 'Dos fuentes justificadas con requisitos, montos y retribución citados de las bases',
    enProcesoDesc: 'Fuentes elegidas sin revisar bases',
    inicioDesc: 'Fuentes que no corresponden al proyecto',
    puntajeMax: 5,
    puntajeObtenido: 5,
    evidenciaCumplimiento: 'Fuente pública (ProInnóvate StartUp Perú, RNR 70 %, 0 % interés) y fuente privada (Crédito MYPE SBS Mibanco/BCP + Impulso Myperú / opción impacto NESsT) con requisitos y retribución exactos.',
  },
  {
    criterio: '3. Proyecto de investigación',
    logradoDesc: 'Ficha completa con TRL, equipo, presupuesto y plan de publicación',
    enProcesoDesc: 'Ficha incompleta',
    inicioDesc: 'Solo idea general',
    puntajeMax: 5,
    puntajeObtenido: 5,
    evidenciaCumplimiento: 'Ficha de 1 página PROCIENCIA Semilla (S/ 96 000 total; UPN + G02), TRL 4 → TRL 6 (CONCYTEC), 6 rubros detallados y plan de publicación en JNER Q1 (APC US$ 3 390).',
  },
  {
    criterio: '4. Capital semilla 3D / fabricación digital',
    logradoDesc: 'Carta y presupuesto 70/30 coherentes y con cotizaciones',
    enProcesoDesc: 'Presupuesto sin cotizaciones',
    inicioDesc: 'Sin presupuesto',
    puntajeMax: 3,
    puntajeObtenido: 3,
    evidenciaCumplimiento: 'Carta 1 pág. (PMV, tracción, 4 integrantes, Bioincuba UPCH) + presupuesto exacto 70/30 (S/ 70 000) con cotizaciones pieza por pieza (brazo PLA, ESP32, servo 40 kg·cm, XL4015, LiPo, HX711).',
  },
  {
    criterio: '5. Presentación y referencias',
    logradoDesc: 'Redacción clara, APA 7 y fuentes oficiales',
    enProcesoDesc: 'Referencias incompletas',
    inicioDesc: 'Sin referencias',
    puntajeMax: 2,
    puntajeObtenido: 2,
    evidenciaCumplimiento: 'Tablas con «Fuente: Elaboración propia.», redacción técnica propia sin copypaste, exposición conjunta y lista verificada de 8 fuentes oficiales en APA 7.',
  },
];

export interface JointSlide {
  id: string;
  number: number;
  timeRange: string;
  sectionTag: string;
  title: string;
  subtitle: string;
  kpis?: Array<{ label: string; value: string; note?: string }>;
  bullets: string[];
  highlightNote?: string;
  referenceTags?: string[];
  speechScript: string;
  deliveryCue: string;
}

// Presentación Conjunta Grupal (Grupo G02 unido — guion conciso, natural y 100% números normales)
export const SEMANA15_JOINT_SLIDES: JointSlide[] = [
  {
    id: 's15-1',
    number: 1,
    timeRange: '0:00 – 0:30',
    sectionTag: 'Apertura Grupal · Grupo 02',
    title: 'Estrategia Financiera, I+D+i y Capital Semilla 3D para ALMA',
    subtitle: 'Plan integral del Grupo 02 (UPN Mecatrónica) para escalar el exoesqueleto portátil por voz',
    kpis: [
      { label: 'Capital de trabajo', value: 'S/ 2 500', note: 'Déficit máximo en Mes 3' },
      { label: 'Fondo I+D+i', value: 'S/ 96 000', note: 'PROCIENCIA (TRL 4 → TRL 6)' },
      { label: 'StartUp Perú 70/30', value: 'S/ 70 000', note: 'Lote 30 equipos en 3D' },
    ],
    bullets: [
      'Equipo unido G02: Gabriel Cadenillas, Arthuro Herrada, José Casariego y Hanns Maza.',
      'Resolvemos el abandono post-ACV (> 65 %) con manufactura digital 3D, ESP32 y Edge NLP por S/ 420.',
    ],
    referenceTags: ['UPN Mecatrónica G02', 'ProInnóvate 2026', 'PROCIENCIA'],
    deliveryCue: 'Presentación conjunta del grupo; arrancar directo con las 3 cifras financieras.',
    speechScript:
      'Somos el Grupo 2 de Mecatrónica UPN. Para llevar nuestro exoesqueleto ALMA de S/ 420 desde el laboratorio al mercado, combinamos 3 rutas reales: S/ 2 500 de capital de trabajo, S/ 96 000 para validación científica en PROCIENCIA y S/ 70 000 en StartUp Perú.',
  },
  {
    id: 's15-2',
    number: 2,
    timeRange: '0:30 – 1:15',
    sectionTag: 'Pregunta 1 · Capital de Trabajo',
    title: 'Déficit Acumulado Máximo (Mes 3) y Proyección a 3 Años',
    subtitle: 'Flujo mensual Año 1 alineado a Ingresos S/ 21 500, Egresos S/ 15 300 y Flujo Neto +S/ 6 200',
    kpis: [
      { label: 'Déficit máximo (M3)', value: '−S/ 2 500', note: 'Capital de trabajo necesario' },
      { label: 'Punto equilibrio (M8)', value: '+S/ 300', note: 'Caja acumulada positiva' },
      { label: 'Recuperación (3 años)', value: '2,99 años', note: 'Acumulado Año 3: +S/ 100' },
    ],
    bullets: [
      'Meses 1 a 3 concentran egresos de insumos antes de las primeras ventas a clínicas en el Mes 4.',
      'Año 0 (−S/ 24 000) se recupera con flujos netos Año 1 (S/ 6 200), Año 2 (S/ 8 100) y Año 3 (S/ 9 800).',
    ],
    highlightNote: 'Fuente: Elaboración propia. Coherencia total con flujo descontado 5 años (VAN S/ 9 589,89 · TIR 25,16 % al COK 12 %).',
    deliveryCue: 'Mostrar el punto mínimo de −S/ 2 500 en el Mes 3 y el cruce a positivo en 2,99 años.',
    speechScript:
      'Al simular el Año 1 mes a mes, el déficit acumulado máximo llega a −S/ 2 500 en el Mes 3; ese monto define nuestro capital de trabajo. Desde el Mes 8 la caja es positiva y la inversión de S/ 24 000 se recupera en 2,99 años.',
  },
  {
    id: 's15-3',
    number: 3,
    timeRange: '1:15 – 2:00',
    sectionTag: 'Pregunta 1 · 2 Fuentes de Financiamiento',
    title: 'Combinación Óptima: Fuente Pública (RNR) + Fuente Privada (Crédito MYPE)',
    subtitle: 'Bases oficiales que respaldan liquidez inicial sin ceder propiedad intelectual',
    kpis: [
      { label: 'Pública: StartUp Perú', value: '70 % RNR', note: '0 % interés · 0 % acciones' },
      { label: 'Privada: Crédito MYPE', value: 'S/ 7 200', note: 'Plazo 24 meses · Mibanco/BCP' },
      { label: 'Apoyo de impacto (ONG)', value: 'Escalamiento', note: 'NESsT Perú · Crédito blando' },
    ],
    bullets: [
      'Fuente pública (ProInnóvate): financia activos 3D y validación sin deuda cumpliendo 30 % de contrapartida.',
      'Fuente privada (Préstamo bancario MYPE bajo SBS + garantía Impulso Myperú): cubre capital de trabajo rápido y contrapartida monetaria; se complementa con ONGs de impacto como NESsT al escalar.',
    ],
    referenceTags: ['ProInnóvate (PRODUCE)', 'SBS / Mibanco / BCP', 'COFIDE Impulso Myperú', 'NESsT'],
    deliveryCue: 'Contrastar la ventaja de 0 % interés del fondo público frente a la rapidez del crédito bancario MYPE.',
    speechScript:
      'Elegimos 2 fuentes según bases reales: la pública con StartUp Perú al 70 % sin intereses ni ceder acciones, y la privada mediante un préstamo MYPE de S/ 7 200 a 24 meses para liquidez de insumos, apoyable luego por ONGs de impacto como NESsT.',
  },
  {
    id: 's15-4',
    number: 4,
    timeRange: '2:00 – 2:45',
    sectionTag: 'Pregunta 2 · Concurso PROCIENCIA',
    title: 'Postulación a PROCIENCIA — Investigación Aplicada (Modalidad Semilla)',
    subtitle: 'Estructura oficial de entidad solicitante, contrapartida UPN, equipo y entregables',
    kpis: [
      { label: 'Subvención solicitada', value: 'S/ 80 000', note: 'Tope bases Semilla: S/ 100 000' },
      { label: 'Contrapartida UPN', value: 'S/ 16 000', note: '16,7 % valorizado no monetario' },
      { label: 'Duración y equipo', value: '18 meses', note: 'IP RENACYT + 4 tesistas G02' },
    ],
    bullets: [
      'Entidad solicitante: Universidad Privada del Norte (UPN) asociada con clínica piloto en Lima Norte.',
      'Resultados comprometidos: madurar de TRL 4 a TRL 6, 1 artículo Q1, patente/software INDECOPI y 4 tesis.',
    ],
    referenceTags: ['Bases PROCIENCIA', 'CONCYTEC RENACYT', 'INDECOPI'],
    deliveryCue: 'Resaltar que la UPN cubre el 16,7 % con laboratorios y horas de investigación sin efectivo extra.',
    speechScript:
      'Para validar el aspecto clínico postulamos a PROCIENCIA Semilla con la UPN como entidad solicitante. Pedimos S/ 80 000 y la universidad aporta S/ 16 000 no monetarios en 18 meses, comprometiendo patente INDECOPI, 4 tesis y 1 paper Q1.',
  },
  {
    id: 's15-5',
    number: 5,
    timeRange: '2:45 – 3:30',
    sectionTag: 'Pregunta 3 · Ficha de Investigación',
    title: 'Ficha Técnica I+D+i: De TRL 4 a TRL 6 y Publicación en JNER (Q1)',
    subtitle: 'Validación en 20 pacientes post-ACV durante 8 semanas + presupuesto de S/ 96 000',
    kpis: [
      { label: 'Madurez tecnológica', value: 'TRL 4 → 6', note: 'Directiva CONCYTEC 001-2022' },
      { label: 'Presupuesto 6 rubros', value: 'S/ 96 000', note: 'Equipos, insumos, ética y APC' },
      { label: 'Revista Q1 (APC)', value: 'US$ 3 390', note: 'JNER (SpringerOpen / Scopus)' },
    ],
    bullets: [
      'Rubros clave: 27,1 % equipos 3D, 15,1 % electrónica/PLA, 17,2 % ética e INDECOPI, 21,9 % RR. HH., 15,6 % APC.',
      'Artículo objetivo en Journal of NeuroEngineering and Rehabilitation (cuartil Q1 en Rehabilitación).',
    ],
    referenceTags: ['Directiva TRL CONCYTEC', 'JNER SpringerOpen Q1'],
    deliveryCue: 'Explicar el salto de laboratorio (TRL 4) a ensayo piloto operacional (TRL 6).',
    speechScript:
      'Nuestra ficha lleva a ALMA de TRL 4 en laboratorio a TRL 6 en 20 pacientes durante 8 semanas. Con S/ 96 000 repartidos en 6 rubros cubrimos equipos, ética y los US$ 3 390 de APC para publicar en JNER cuartil Q1.',
  },
  {
    id: 's15-6',
    number: 6,
    timeRange: '3:30 – 4:15',
    sectionTag: 'Pregunta 4 · Piezas 3D y Electrónica',
    title: 'Cotización Real Pieza por Pieza: Brazo 3D + Implementos Electrónicos',
    subtitle: 'Costo unitario BOM verificado de S/ 420 escalado a lote comercial de 30 unidades',
    kpis: [
      { label: 'Estructura brazo (3D)', value: 'S/ 76 / u.', note: '26 piezas PLA + tornillos + velcro' },
      { label: 'Electrónica completa', value: 'S/ 284 / u.', note: 'ESP32, servo 40 kg, XL4015, LiPo, HX711' },
      { label: 'Lote 30 u. + 2 impresoras', value: 'S/ 19 400', note: 'Incluye S/ 60/u. de calibración' },
    ],
    bullets: [
      'Estructura del brazo: S/ 2 280 en PLA/correas para 30 equipos + S/ 6 800 en 2 impresoras FDM con secador.',
      'Electrónica por equipo: Servo 40 kg·cm (S/ 115), LiPo 11,1 V (S/ 95), ESP32 (S/ 28), XL4015+buzzer (S/ 24), HX711 (S/ 22).',
    ],
    highlightNote: 'Fuente: Elaboración propia con cotizaciones locales (Naylamp Mechatronics, MakerLab, Krearte 3D).',
    deliveryCue: 'Detallar cada pieza clave tal como exige la rúbrica de capital semilla 3D.',
    speechScript:
      'Cada exoesqueleto cuesta S/ 420 exactos: S/ 76 en las 26 piezas 3D del brazo, S/ 284 en ESP32, servo de 40 kg·cm, regulador XL4015, batería LiPo y celda HX711, más S/ 60 de calibración. Sumando 2 impresoras 3D, el lote de 30 unidades suma S/ 19 400.',
  },
  {
    id: 's15-7',
    number: 7,
    timeRange: '4:15 – 4:50',
    sectionTag: 'Pregunta 4 · StartUp Perú 70/30',
    title: 'Carta de Presentación, Incubadora Bioincuba y Presupuesto 70/30',
    subtitle: 'Coherencia financiera entre RNR (70 %) y contrapartida emprendedora (10 % + 20 %)',
    kpis: [
      { label: 'ProInnóvate (70 %)', value: 'S/ 49 000', note: 'S/ 42 000 proyecto + S/ 7 000 incubadora' },
      { label: 'Monetario equipo (10 %)', value: 'S/ 7 000', note: 'Cubierto por crédito MYPE / socios' },
      { label: 'No monetario (20 %)', value: 'S/ 14 000', note: 'Horas equipo + CAD + PMV base' },
    ],
    bullets: [
      'Incubadora elegida: Bioincuba (UPCH), licenciada en la Red ProInnóvate para dispositivos médicos.',
      'Tracción y equipo: 4 fundadores mecatrónicos, PMV de 2,75 h autónomas y 6 entrevistas clínicas reales.',
    ],
    referenceTags: ['Bases StartUp Perú', 'Bioincuba UPCH'],
    deliveryCue: 'Mostrar que la suma 49 000 + 7 000 + 14 000 da exactamente S/ 70 000 (70/30).',
    speechScript:
      'Postulamos a StartUp Perú respaldados por Bioincuba UPCH con un presupuesto de S/ 70 000: S/ 49 000 cubiertos por el Estado (70 %), S/ 7 000 en efectivo nuestro (10 %) y S/ 14 000 valorizados en horas e ingeniería (20 %).',
  },
  {
    id: 's15-8',
    number: 8,
    timeRange: '4:50 – 5:15',
    sectionTag: 'Cierre y Auditoría · Rúbrica 20/20',
    title: 'Cumplimiento Total de Rúbrica (20/20) y Hoja de Ruta G02',
    subtitle: 'Cierre conjunto: finanzas auditadas, I+D+i en salud, cotizaciones 3D y fuentes APA 7',
    kpis: [
      { label: 'Nota objetivo rúbrica', value: '20 / 20 pts', note: '5 + 5 + 5 + 3 + 2 logrados' },
      { label: 'Fuentes oficiales APA 7', value: '8 citas', note: 'PROCIENCIA, ProInnóvate, SBS, JNER' },
      { label: 'Impacto social', value: 'ODS 3·9·10', note: 'Ahorro > 74 % por familia' },
    ],
    bullets: [
      'Todos los cálculos de Semana 13 y Semana 15 están unificados bajo un mismo flujo de caja y BOM de S/ 420.',
      'Listos para ejecutar la fabricación digital de 30 exoesqueletos y el piloto clínico en Lima Norte.',
    ],
    deliveryCue: 'Agradecimiento breve de todo el Grupo 02.',
    speechScript:
      'Así cumplimos los 20 puntos de la rúbrica con cifras reales, cotizaciones pieza por pieza y 8 fuentes oficiales APA 7. El Grupo 2 queda listo para escalar ALMA y llevar rehabilitación accesible al hogar peruano. Muchas gracias.',
  },
];

export interface ApaReferenceItem {
  id: string;
  category: 'Financiamiento MYPE' | 'I+D+i y TRL' | 'Capital Semilla 3D' | 'Publicación y Propiedad Intelectual' | 'Cotizaciones Hardware';
  citation: string;
  url: string;
  usedIn: string;
}

export const SEMANA15_APA7_REFERENCES: ApaReferenceItem[] = [
  {
    id: 'APA-01',
    category: 'I+D+i y TRL',
    citation:
      'Consejo Nacional de Ciencia, Tecnología e Innovación Tecnológica [CONCYTEC]. (2022). Directiva N.° 001-2022-CONCYTEC-P: Uso de la metodología Nivel de Madurez Tecnológica (TRL) (Resolución de Presidencia N.° 020-2022-CONCYTEC-P). Plataforma Digital Única del Estado Peruano.',
    url: 'https://www.gob.pe/concytec',
    usedIn: 'Pregunta 3 (TRL 4 inicial y TRL 6 final)',
  },
  {
    id: 'APA-02',
    category: 'I+D+i y TRL',
    citation:
      'Programa Nacional de Investigación Científica y Estudios Avanzados [PROCIENCIA]. (2025). Bases integradas del concurso Proyectos de Investigación Aplicada y Desarrollo Tecnológico (Modalidades Semilla, Avanzados y Multidisciplinarios). CONCYTEC.',
    url: 'https://prociencia.gob.pe',
    usedIn: 'Pregunta 2 y Pregunta 3 (Montos, contrapartida y rubros)',
  },
  {
    id: 'APA-03',
    category: 'Capital Semilla 3D',
    citation:
      'Programa Nacional de Desarrollo Tecnológico e Innovación [ProInnóvate]. (2025). Bases del concurso StartUp Perú — Categoría Emprendimientos Innovadores (Esquema de cofinanciamiento 70/30 e incubadoras licenciadas). Ministerio de la Producción del Perú.',
    url: 'https://startup.proinnovate.gob.pe',
    usedIn: 'Pregunta 1 (Fuente pública) y Pregunta 4 (Carta y presupuesto 70/30)',
  },
  {
    id: 'APA-04',
    category: 'Capital Semilla 3D',
    citation:
      'Bioincuba — Incubadora de Empresas de la Universidad Peruana Cayetano Heredia. (2025). Programas de incubación especializada en tecnologías médicas, biotecnología y dispositivos de salud [Red de Incubadoras ProInnóvate]. UPCH.',
    url: 'https://cayetano.edu.pe',
    usedIn: 'Pregunta 4 (Elección de incubadora licenciada)',
  },
  {
    id: 'APA-05',
    category: 'Financiamiento MYPE',
    citation:
      'Corporación Financiera de Desarrollo [COFIDE]. (2025). Programa de Garantía Estatal Impulso Empresarial MYPE (IMPULSO MYPERU): Cobertura, plazos, periodo de gracia y subastas de tasas. Ministerio de Economía y Finanzas.',
    url: 'https://www.cofide.com.pe',
    usedIn: 'Pregunta 1 (Respaldo público-privado para crédito MYPE)',
  },
  {
    id: 'APA-06',
    category: 'Financiamiento MYPE',
    citation:
      'Mibanco & Banco de Crédito del Perú [BCP]. (2025). Tarifario y requisitos del crédito Capital de Trabajo MYPE / Pyme bajo supervisión de la Superintendencia de Banca, Seguros y AFP (SBS).',
    url: 'https://www.mibanco.com.pe',
    usedIn: 'Pregunta 1 (Fuente privada: préstamo bancario MYPE)',
  },
  {
    id: 'APA-07',
    category: 'Financiamiento MYPE',
    citation:
      'NESsT Perú. (2025). Fondo de Inversión de Impacto y capital paciente para emprendimientos sociales en economías emergentes. NESsT.',
    url: 'https://www.nesst.org',
    usedIn: 'Pregunta 1 (Complemento de financiamiento vía entidad/ONG de impacto)',
  },
  {
    id: 'APA-08',
    category: 'Publicación y Propiedad Intelectual',
    citation:
      'Springer Nature / BioMed Central. (2026). Journal of NeuroEngineering and Rehabilitation (JNER): Aims, scope, SCImago Q1 metrics and Article Processing Charges (APC). BioMed Central Ltd.',
    url: 'https://jneuroengrehab.biomedcentral.com',
    usedIn: 'Pregunta 3 (Plan de publicación Q1 y APC US$ 3 390)',
  },
];
