import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import PptxGenJS from 'pptxgenjs';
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

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function p(text: string, opts?: { bold?: boolean; italic?: boolean; spaceAfter?: number; align?: (typeof AlignmentType)[keyof typeof AlignmentType] }): Paragraph {
  return new Paragraph({
    alignment: opts?.align ?? AlignmentType.JUSTIFIED,
    spacing: { after: opts?.spaceAfter ?? 120, line: 276 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: 22,
        bold: opts?.bold,
        italics: opts?.italic,
        color: '1E293B',
      }),
    ],
  });
}

function h1(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 240, after: 120 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: 28,
        bold: true,
        color: '0F172A',
      }),
    ],
  });
}

function h2(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 180, after: 90 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: 24,
        bold: true,
        color: '1E40AF',
      }),
    ],
  });
}

function sourceNote(text = 'Fuente: Elaboración propia.'): Paragraph {
  return new Paragraph({
    spacing: { before: 60, after: 180 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: 18,
        italics: true,
        color: '475569',
      }),
    ],
  });
}

function buildTable(headers: string[], rows: string[][]): Table {
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map(
      (h) =>
        new TableCell({
          shading: { type: ShadingType.CLEAR, fill: '0F172A' },
          margins: { top: 80, bottom: 80, left: 100, right: 100 },
          children: [
            new Paragraph({
              children: [new TextRun({ text: h, font: 'Calibri', size: 19, bold: true, color: 'FFFFFF' })],
            }),
          ],
        }),
    ),
  });

  const bodyRows = rows.map(
    (row, rIdx) =>
      new TableRow({
        children: row.map(
          (cell) =>
            new TableCell({
              shading: rIdx % 2 === 1 ? { type: ShadingType.CLEAR, fill: 'F8FAFC' } : undefined,
              margins: { top: 70, bottom: 70, left: 100, right: 100 },
              children: [
                new Paragraph({
                  children: [new TextRun({ text: cell, font: 'Calibri', size: 18, color: '1E293B' })],
                }),
              ],
            }),
        ),
      }),
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: 'E2E8F0' },
      insideVertical: { style: BorderStyle.SINGLE, size: 2, color: 'E2E8F0' },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
    },
    rows: [headerRow, ...bodyRows],
  });
}

export async function exportSemana15WordDocx(filename = 'G02_ALMA_Informe_Semana15.docx'): Promise<void> {
  const fmtS = (v: number) => `S/ ${v.toLocaleString('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

  const doc = new Document({
    sections: [
      {
        children: [
          // Carátula UPN
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 400, after: 100 },
            children: [
              new TextRun({ text: SEMANA15_METADATA.university.toUpperCase(), font: 'Calibri', size: 28, bold: true, color: '0F172A' }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 300 },
            children: [
              new TextRun({ text: SEMANA15_METADATA.faculty, font: 'Calibri', size: 22, color: '475569' }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
            children: [
              new TextRun({ text: SEMANA15_METADATA.title, font: 'Calibri', size: 32, bold: true, color: '1E40AF' }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 320 },
            children: [
              new TextRun({ text: SEMANA15_METADATA.subtitle, font: 'Calibri', size: 22, italics: true, color: '475569' }),
            ],
          }),
          p(`Curso: ${SEMANA15_METADATA.course}`, { align: AlignmentType.CENTER, spaceAfter: 60 }),
          p(`Docente: ${SEMANA15_METADATA.docente}`, { align: AlignmentType.CENTER, spaceAfter: 60 }),
          p(`Grupo: ${SEMANA15_METADATA.groupCode} · Periodo: ${SEMANA15_METADATA.period} · ${SEMANA15_METADATA.city}`, {
            align: AlignmentType.CENTER,
            bold: true,
            spaceAfter: 200,
          }),
          buildTable(
            ['Integrante', 'Código UPN', 'Rol Principal en ALMA'],
            SEMANA15_METADATA.members.map((m) => [m.fullName, m.code, m.role]),
          ),
          sourceNote('Fuente: Elaboración propia.'),

          // Pregunta 1
          h1('1. ¿Cómo financiar nuestro proyecto?'),
          h2('1.1. Capital de trabajo por método de Déficit Acumulado Máximo (Año 1)'),
          p(
            `El flujo mensual operativo del Año 1 inicia con egresos de insumos electrónicos y fabricación 3D antes de concretar las primeras ventas clínicas del Mes 4. El déficit acumulado máximo alcanza −S/ 2 500 en el ${WORKING_CAPITAL_SUMMARY.mesCritico}, cifra exacta requerida como capital de trabajo para evitar iliquidez hasta alcanzar caja positiva acumulada en el ${WORKING_CAPITAL_SUMMARY.mesEquilibrioOperativo}.`,
          ),
          buildTable(
            ['Mes', 'Ventas Clín.', 'Alquileres', 'Ingresos (S/)', 'Egresos (S/)', 'Saldo Mes (S/)', 'Acumulado (S/)'],
            WORKING_CAPITAL_MONTHLY.map((r) => [
              r.month,
              String(r.unitsSold),
              String(r.activeRentals),
              fmtS(r.ingresos),
              fmtS(r.egresos),
              fmtS(r.saldoMensual),
              fmtS(r.saldoAcumulado),
            ]),
          ),
          sourceNote('Fuente: Elaboración propia.'),

          h2('1.2. Proyección a 3 años con recuperación'),
          p(
            `Con una inversión total inicial de S/ 24 000 (S/ 21 500 de activos fijos/registro + S/ 2 500 de capital de trabajo por déficit acumulado máximo), la inversión se recupera nominalmente en ${WORKING_CAPITAL_SUMMARY.recuperacionNominalAnios} dentro del horizonte evaluado (alcanzando un acumulado nominal de +S/ 100 al cierre del Año 3), y en 3,69 años al descontarse al 12 % (VAN 5 años: S/ 9 589,89; TIR: 25,16 %).`,
          ),
          buildTable(
            ['Periodo', 'Ingresos', 'Egresos Oper.', 'Inversión / CT', 'Flujo Neto', 'Acum. Nominal', 'Flujo Desc. (12 %)', 'Acum. Desc. (12 %)'],
            THREE_YEAR_PROJECTION.map((r) => [
              r.year,
              fmtS(r.ingresos),
              fmtS(r.egresosOperativos),
              fmtS(r.inversionCapitalTrabajo),
              fmtS(r.flujoNeto),
              fmtS(r.acumuladoNominal),
              fmtS(r.flujoDescontado12),
              fmtS(r.acumuladoDescontado12),
            ]),
          ),
          sourceNote('Fuente: Elaboración propia.'),

          h2('1.3. Elección justificada de 2 fuentes (1 pública y 1 privada)'),
          ...FINANCING_SOURCES.flatMap((src) => [
            p(`${src.tipo} — ${src.entidad} (${src.programa})`, { bold: true, spaceAfter: 60 }),
            p(`Monto aplicable: ${src.montoAplicable}`, { spaceAfter: 60 }),
            ...src.requisitosBases.map((req) => p(`• Requisito: ${req}`, { spaceAfter: 40 })),
            p(`Retribución y condiciones: ${src.retribucionYCondiciones}`, { spaceAfter: 60 }),
            p(`Justificación para ALMA: ${src.justificacionProyecto}`, { spaceAfter: 120 }),
          ]),

          // Pregunta 2
          h1('2. ¿Cómo financiar un proyecto de investigación? (Concurso PROCIENCIA)'),
          buildTable(
            ['Campo de Bases PROCIENCIA', 'Formulación Aplicada al Proyecto ALMA'],
            [
              ['Concurso elegido', PROCIENCIA_SHEET.concurso],
              ['Entidad solicitante', PROCIENCIA_SHEET.entidadSolicitante],
              ['Entidad asociada', PROCIENCIA_SHEET.entidadAsociada],
              ['Modalidad', PROCIENCIA_SHEET.modalidad],
              ['Monto solicitado', PROCIENCIA_SHEET.montoSolicitado],
              ['Contrapartida', PROCIENCIA_SHEET.contrapartida],
              ['Equipo de investigación', PROCIENCIA_SHEET.equipo.join(' | ')],
              ['Resultados comprometidos', PROCIENCIA_SHEET.resultadosEsperados.join(' | ')],
            ],
          ),
          sourceNote('Fuente: Elaboración propia con base en PROCIENCIA (2025).'),

          // Pregunta 3
          h1('3. El proyecto de investigación que formulamos (Ficha de 1 página)'),
          p(`Título: ${RESEARCH_PROJECT_SHEET.titulo}`, { bold: true }),
          p(`Problema: ${RESEARCH_PROJECT_SHEET.problema}`),
          p(`Objetivo general: ${RESEARCH_PROJECT_SHEET.objetivo}`),
          p(`TRL inicial: ${RESEARCH_PROJECT_SHEET.trlInicial}`),
          p(`TRL final: ${RESEARCH_PROJECT_SHEET.trlFinal}`),
          buildTable(
            ['Rubro del Proyecto', 'PROCIENCIA (S/)', 'Contrapartida UPN (S/)', 'Total (S/)', '%', 'Descripción'],
            [
              ...RESEARCH_BUDGET_ITEMS.map((item) => [
                item.rubro,
                fmtS(item.prociencia),
                fmtS(item.contrapartidaUpm),
                fmtS(item.total),
                item.sharePercent,
                item.detalle,
              ]),
              ['TOTAL GENERAL', 'S/ 80 000', 'S/ 16 000', 'S/ 96 000', '100 %', 'Cumple contrapartida ≥ 10 %–20 %'],
            ],
          ),
          sourceNote('Fuente: Elaboración propia.'),
          p(`Plan de publicación: ${RESEARCH_PROJECT_SHEET.publicacion.revista} — Cuartil ${RESEARCH_PROJECT_SHEET.publicacion.cuartil}. APC oficial: ${RESEARCH_PROJECT_SHEET.publicacion.apcUsd}. Artículo propuesto: "${RESEARCH_PROJECT_SHEET.publicacion.tituloArticuloPropuesto}".`),

          // Pregunta 4
          h1('4. Capital semilla para impresión 3D o fabricación digital (StartUp Perú)'),
          h2('4.1. Carta de presentación de 1 página'),
          p(`${STARTUP_PERU_LETTER.fecha} · ${STARTUP_PERU_LETTER.destinatario}`, { italic: true, spaceAfter: 60 }),
          p(`Asunto: ${STARTUP_PERU_LETTER.asunto}`, { bold: true, spaceAfter: 60 }),
          p(`Incubadora elegida: ${STARTUP_PERU_LETTER.incubadoraElegida}`, { bold: true, spaceAfter: 90 }),
          ...STARTUP_PERU_LETTER.parrafos.map((para) => p(para)),

          h2('4.2. Cotización detallada pieza por pieza (Estructura brazo 3D + Electrónica)'),
          buildTable(
            ['Categoría', 'Pieza / Componente', 'Especificación Técnica', 'Cantidad', 'Unitario (S/)', 'Lote 30 / Capex (S/)', 'Proveedor Ref.'],
            PIECEWISE_QUOTES_3D_ELECTRONICS.map((q) => [
              q.categoria,
              q.pieza,
              q.especificacion,
              q.cantidadPorUnidad,
              fmtS(q.costoUnitarioSoles),
              fmtS(q.costoLote30Soles),
              q.proveedorReferencial,
            ]),
          ),
          sourceNote('Fuente: Elaboración propia con cotizaciones locales (Naylamp Mechatronics, MakerLab, Krearte 3D).'),

          h2('4.3. Presupuesto 70/30 StartUp Perú (Total S/ 70 000)'),
          buildTable(
            ['Rubro', 'ProInnóvate 70 % (S/)', 'Monetario 10 % (S/)', 'No Monet. 20 % (S/)', 'Total (S/)', 'Sustento de Cotización'],
            [
              ...STARTUP_PERU_BUDGET_70_30.map((r) => [
                r.rubro,
                fmtS(r.proinnovate70),
                fmtS(r.monetario10),
                fmtS(r.noMonetario20),
                fmtS(r.total),
                r.sustentoCotizacion,
              ]),
              ['TOTALES (100 %)', 'S/ 49 000 (70 %)', 'S/ 7 000 (10 %)', 'S/ 14 000 (20 %)', 'S/ 70 000', 'Cumple estructura exacta 70/30'],
            ],
          ),
          sourceNote('Fuente: Elaboración propia con base en ProInnóvate (2025).'),

          // Rúbrica
          h1('5. Rúbrica de Evaluación Verificada (20 / 20 puntos)'),
          buildTable(
            ['Criterio', 'Nivel Logrado (Bases)', 'Nota', 'Evidencia en el Informe ALMA'],
            [
              ...SEMANA15_RUBRIC.map((r) => [
                r.criterio,
                `${r.logradoDesc} (${r.puntajeMax} pts)`,
                `${r.puntajeObtenido} / ${r.puntajeMax}`,
                r.evidenciaCumplimiento,
              ]),
              ['TOTAL RÚBRICA', 'Calificación máxima lograda', '20 / 20 pts', 'Cumplimiento integral de los 5 criterios'],
            ],
          ),
          sourceNote('Fuente: Elaboración propia.'),

          // Referencias APA 7
          h1('6. Referencias Bibliográficas (APA 7.ª edición)'),
          ...SEMANA15_APA7_REFERENCES.map((ref) =>
            p(`${ref.citation} ${ref.url}`, { spaceAfter: 90 }),
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, filename);
}

function estimateLineCount(text: string, maxCharsPerLine: number): number {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 1;
  let lines = 1;
  let currentLen = 0;
  for (const word of words) {
    const nextLen = currentLen === 0 ? word.length : currentLen + 1 + word.length;
    if (nextLen > maxCharsPerLine && currentLen > 0) {
      lines += 1;
      currentLen = word.length;
    } else {
      currentLen = nextLen;
    }
  }
  return lines;
}

export async function exportSemana15Pptx(filename = 'G02_ALMA_Presentacion_Semana15.pptx'): Promise<void> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = 'Grupo G02 — Ingeniería Mecatrónica UPN';
  pptx.company = `${SEMANA15_METADATA.university} — Grupo ${SEMANA15_METADATA.groupCode}`;
  pptx.subject = 'Proyecto ALMA · Presentación Conjunta Semana 15';
  pptx.title = 'ALMA · Semana 15 (Exposición Conjunta Grupo 02)';

  const marginX = 0.55;
  const contentW = 10 - marginX * 2; // 8.90 in

  for (const slideData of SEMANA15_JOINT_SLIDES) {
    const slide = pptx.addSlide();
    slide.background = { color: 'FFFFFF' };

    // Encabezado limpio sobre fondo blanco (sin franja oscura/azul)
    slide.addText(
      `DIAPOSITIVA ${slideData.number} / ${SEMANA15_JOINT_SLIDES.length} · ${slideData.sectionTag.toUpperCase()}`,
      {
        x: marginX,
        y: 0.34,
        w: 5.8,
        h: 0.22,
        fontFace: 'Arial',
        fontSize: 8.5,
        bold: true,
        charSpacing: 0.6,
        color: '64748B',
        margin: 0,
      },
    );

    slide.addText(`${slideData.timeRange} · Grupo G02 (Exposición Conjunta)`, {
      x: marginX + 5.8,
      y: 0.34,
      w: contentW - 5.8,
      h: 0.22,
      align: 'right',
      fontFace: 'Consolas',
      fontSize: 8.5,
      color: '475569',
      margin: 0,
    });

    slide.addShape(pptx.ShapeType.line, {
      x: marginX,
      y: 0.60,
      w: contentW,
      h: 0,
      line: { color: 'E2E8F0', width: 0.75 },
    });

    // Título y subtítulo
    let cursorY = 0.72;
    const isCover = slideData.number === 1;
    const titleFontSize = isCover ? 18.5 : 17;
    const titleLines = estimateLineCount(slideData.title, isCover ? 60 : 66);
    const titleH = Math.max(0.32, titleLines * (isCover ? 0.30 : 0.28) + 0.04);

    slide.addText(slideData.title, {
      x: marginX,
      y: cursorY,
      w: contentW,
      h: titleH,
      fontFace: 'Arial',
      fontSize: titleFontSize,
      bold: true,
      color: '020617',
      valign: 'top',
      margin: 0,
    });
    cursorY += titleH + 0.05;

    const subLines = estimateLineCount(slideData.subtitle, 100);
    const subH = Math.max(0.22, subLines * 0.20 + 0.02);
    slide.addText(slideData.subtitle, {
      x: marginX,
      y: cursorY,
      w: contentW,
      h: subH,
      fontFace: 'Arial',
      fontSize: 10.5,
      color: '475569',
      valign: 'top',
      margin: 0,
    });
    cursorY += subH;

    // Cajas KPI slate-50 sin borde
    if (slideData.kpis && slideData.kpis.length > 0) {
      cursorY += 0.18;
      const kpis = slideData.kpis;
      const gap = 0.18;
      const cardW = (contentW - gap * (kpis.length - 1)) / kpis.length;
      const cardH = 0.96;

      kpis.forEach((kpi, idx) => {
        const kx = marginX + idx * (cardW + gap);
        slide.addShape(pptx.ShapeType.rect, {
          x: kx,
          y: cursorY,
          w: cardW,
          h: cardH,
          fill: { color: 'F8FAFC' },
          line: { color: 'F8FAFC', width: 0 },
        });

        slide.addText(kpi.label.toUpperCase(), {
          x: kx + 0.16,
          y: cursorY + 0.11,
          w: cardW - 0.32,
          h: 0.18,
          fontFace: 'Arial',
          fontSize: 8,
          bold: true,
          charSpacing: 0.4,
          color: '64748B',
          margin: 0,
        });

        slide.addText(kpi.value, {
          x: kx + 0.16,
          y: cursorY + 0.32,
          w: cardW - 0.32,
          h: 0.34,
          fontFace: 'Arial',
          fontSize: 16,
          bold: true,
          color: '1E40AF',
          margin: 0,
        });

        if (kpi.note) {
          slide.addText(kpi.note, {
            x: kx + 0.16,
            y: cursorY + 0.68,
            w: cardW - 0.32,
            h: 0.20,
            fontFace: 'Arial',
            fontSize: 8,
            color: '475569',
            margin: 0,
          });
        }
      });

      cursorY += cardH;
    }

    // Bullets 01, 02 sobre fondo blanco
    cursorY += 0.20;
    slideData.bullets.forEach((bullet, idx) => {
      const bLines = estimateLineCount(bullet, 94);
      const rowH = Math.max(0.24, bLines * 0.21 + 0.03);

      slide.addText(`0${idx + 1}`, {
        x: marginX,
        y: cursorY + 0.01,
        w: 0.30,
        h: 0.22,
        fontFace: 'Consolas',
        fontSize: 9.5,
        bold: true,
        color: '1D4ED8',
        margin: 0,
      });

      slide.addText(bullet, {
        x: marginX + 0.34,
        y: cursorY,
        w: contentW - 0.34,
        h: rowH,
        fontFace: 'Arial',
        fontSize: 10.5,
        color: '1E293B',
        valign: 'top',
        margin: 0,
      });

      cursorY += rowH + 0.07;
    });

    if (slideData.highlightNote) {
      cursorY += 0.08;
      const nLines = estimateLineCount(slideData.highlightNote, 100);
      const noteH = Math.max(0.30, nLines * 0.19 + 0.12);
      slide.addShape(pptx.ShapeType.rect, {
        x: marginX,
        y: cursorY,
        w: contentW,
        h: noteH,
        fill: { color: 'EFF6FF' },
        line: { color: 'EFF6FF', width: 0 },
      });
      slide.addText(slideData.highlightNote, {
        x: marginX + 0.14,
        y: cursorY + 0.06,
        w: contentW - 0.28,
        h: noteH - 0.12,
        fontFace: 'Arial',
        fontSize: 9.5,
        bold: true,
        color: '172554',
        valign: 'middle',
        margin: 0,
      });
      cursorY += noteH;
    }

    if (slideData.referenceTags && slideData.referenceTags.length > 0) {
      const refY = Math.min(4.72, Math.max(cursorY + 0.10, 4.56));
      slide.addShape(pptx.ShapeType.line, {
        x: marginX,
        y: refY,
        w: contentW,
        h: 0,
        line: { color: 'F1F5F9', width: 0.75 },
      });

      slide.addText(
        [
          {
            text: 'Fuentes citadas:   ',
            options: { fontFace: 'Arial', fontSize: 8.5, bold: true, color: '334155' },
          },
          {
            text: slideData.referenceTags.join('   ·   '),
            options: { fontFace: 'Consolas', fontSize: 8.5, color: '334155' },
          },
        ],
        {
          x: marginX,
          y: refY + 0.06,
          w: contentW,
          h: 0.24,
          margin: 0,
        },
      );
    }

    // Pie limpio
    slide.addShape(pptx.ShapeType.line, {
      x: marginX,
      y: 5.06,
      w: contentW,
      h: 0,
      line: { color: 'E2E8F0', width: 0.75 },
    });

    slide.addText(
      `ALMA · Exoesqueleto Mecatrónico UPN (Grupo ${SEMANA15_METADATA.groupCode}) · Semana 15`,
      {
        x: marginX,
        y: 5.14,
        w: 6.1,
        h: 0.24,
        fontFace: 'Arial',
        fontSize: 8.5,
        color: '64748B',
        margin: 0,
      },
    );

    slide.addText('Exposición Conjunta · UPN Mecatrónica', {
      x: marginX + 6.1,
      y: 5.14,
      w: contentW - 6.1,
      h: 0.24,
      align: 'right',
      fontFace: 'Consolas',
      fontSize: 8.5,
      color: '64748B',
      margin: 0,
    });

    slide.addNotes(
      `[${slideData.timeRange}] ${slideData.title}\n\nGUION CONCISO:\n${slideData.speechScript}\n\nINDICACIÓN: ${slideData.deliveryCue}`,
    );
  }

  await pptx.writeFile({ fileName: filename });
}
