import { useMemo, useState } from 'react';
import { BookOpen, CalendarRange, Cpu, Download, FileText, FolderArchive, Layers, Presentation } from 'lucide-react';
import { EntregablesView } from './components/EntregablesView';
import { InformeView } from './components/InformeView';
import { PresentacionView } from './components/PresentacionView';
import { ReferenciasView } from './components/ReferenciasView';
import { Semana15View, type Semana15SubTab } from './components/Semana15View';
import { SistemaAlmaView } from './components/SistemaAlmaView';
import { ROLE_PRESENTATIONS } from './data/presentationsData';
import { TEAM_MEMBERS, type TeamMember } from './data/teamMembers';
import { exportPresentationPptx } from './lib/exportPptx';
import { exportSemana15Pptx, exportSemana15WordDocx } from './lib/exportSemana15';
import { generateAlmaT3WordDocx } from './lib/exportWordDocx';

type PrimaryPage = 'semana13' | 'semana15';
type Week13Tab = 'alma' | 'entregables' | 'informe' | 'presentacion' | 'referencias';

const WEEK13_NAV_ITEMS: Array<{ id: Week13Tab; label: string; icon: typeof Cpu }> = [
  { id: 'alma', label: 'Sistema ALMA', icon: Cpu },
  { id: 'entregables', label: 'Entregables', icon: FolderArchive },
  { id: 'informe', label: 'Informe', icon: FileText },
  { id: 'presentacion', label: 'Presentación', icon: Presentation },
  { id: 'referencias', label: 'Referencias', icon: BookOpen },
];

export default function App() {
  const [primaryPage, setPrimaryPage] = useState<PrimaryPage>('semana15');
  const [week13Tab, setWeek13Tab] = useState<Week13Tab>('alma');
  const [semana15Tab, setSemana15Tab] = useState<Semana15SubTab>('informe');
  const [activeMemberId, setActiveMemberId] = useState<TeamMember['id']>('gabriel');

  const [exportingWord, setExportingWord] = useState(false);
  const [exportingPpt, setExportingPpt] = useState(false);
  const [exportingWordS15, setExportingWordS15] = useState(false);
  const [exportingPptS15, setExportingPptS15] = useState(false);

  const activeMember = useMemo(
    () => TEAM_MEMBERS.find((m) => m.id === activeMemberId) ?? TEAM_MEMBERS[0],
    [activeMemberId],
  );

  const activeDeck = useMemo(
    () => ROLE_PRESENTATIONS.find((d) => d.memberId === activeMemberId) ?? ROLE_PRESENTATIONS[0],
    [activeMemberId],
  );

  const handleExportWord = async () => {
    setExportingWord(true);
    try {
      await generateAlmaT3WordDocx(activeMember);
    } finally {
      setExportingWord(false);
    }
  };

  const handleExportPpt = async () => {
    setExportingPpt(true);
    try {
      await exportPresentationPptx(activeDeck);
    } finally {
      setExportingPpt(false);
    }
  };

  const handleExportWordS15 = async () => {
    setExportingWordS15(true);
    try {
      await exportSemana15WordDocx();
    } finally {
      setExportingWordS15(false);
    }
  };

  const handleExportPptS15 = async () => {
    setExportingPptS15(true);
    try {
      await exportSemana15Pptx();
    } finally {
      setExportingPptS15(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Barra superior fija de 3 zonas: Wordmark · Páginas principales · CTA contextual */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
          {/* Zona 1: Wordmark */}
          <button
            type="button"
            onClick={() => setPrimaryPage('semana15')}
            className="font-display text-base font-bold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            Proyecto ALMA
          </button>

          {/* Zona 2: Navegación entre Presentación Semana 13 y Semana 15 */}
          <nav aria-label="Navegación principal" className="flex items-center gap-1 overflow-x-auto">
            <button
              type="button"
              onClick={() => setPrimaryPage('semana13')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 text-sm font-medium transition-colors ${
                primaryPage === 'semana13'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              <Layers className="h-4 w-4" />
              Presentación semana 13
            </button>
            <button
              type="button"
              onClick={() => setPrimaryPage('semana15')}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-3.5 py-1.5 text-sm font-medium transition-colors ${
                primaryPage === 'semana15'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
              }`}
            >
              <CalendarRange className="h-4 w-4" />
              Semana 15
            </button>
          </nav>

          {/* Zona 3: Acción contextual única según página y vista activa */}
          <div className="flex min-w-[144px] items-center justify-end gap-2 shrink-0">
            {primaryPage === 'semana13' && week13Tab === 'informe' && (
              <button
                type="button"
                onClick={() => void handleExportWord()}
                disabled={exportingWord}
                title={`Exportar Word para ${activeMember.fullName}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-blue-700 bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                {exportingWord ? 'Generando .docx...' : 'Exportar Word'}
              </button>
            )}
            {primaryPage === 'semana13' && week13Tab === 'presentacion' && (
              <button
                type="button"
                onClick={() => void handleExportPpt()}
                disabled={exportingPpt}
                title={`Exportar PowerPoint para ${activeMember.fullName}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-blue-700 bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                {exportingPpt ? 'Generando .pptx...' : 'Exportar PPT'}
              </button>
            )}
            {primaryPage === 'semana15' && semana15Tab === 'presentacion' && (
              <button
                type="button"
                onClick={() => void handleExportPptS15()}
                disabled={exportingPptS15}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-blue-700 bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                {exportingPptS15 ? 'Generando .pptx...' : 'Exportar PPT S15'}
              </button>
            )}
            {primaryPage === 'semana15' && semana15Tab !== 'presentacion' && (
              <button
                type="button"
                onClick={() => void handleExportWordS15()}
                disabled={exportingWordS15}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border border-blue-700 bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                {exportingWordS15 ? 'Generando .docx...' : 'Exportar Word S15'}
              </button>
            )}
          </div>
        </div>
      </header>

      <main>
        {primaryPage === 'semana13' && (
          <div>
            {/* Barra interna de secciones de Presentación Semana 13 */}
            <div className="border-b border-slate-200 bg-white">
              <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-1 overflow-x-auto">
                  {WEEK13_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = week13Tab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setWeek13Tab(item.id)}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isActive
                            ? 'border-blue-700 bg-blue-700 text-white'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-slate-500">
                  UPN · Mecatrónica T3 · Grupo 02
                </span>
              </div>
            </div>

            {week13Tab === 'alma' && <SistemaAlmaView />}
            {week13Tab === 'entregables' && (
              <EntregablesView
                activeMember={activeMember}
                onSelectMember={setActiveMemberId}
              />
            )}
            {week13Tab === 'informe' && (
              <InformeView
                activeMember={activeMember}
                onSelectMember={setActiveMemberId}
                onExportWord={handleExportWord}
                exportingWord={exportingWord}
              />
            )}
            {week13Tab === 'presentacion' && (
              <PresentacionView
                activeMemberId={activeMemberId}
                onSelectMember={setActiveMemberId}
                onExportPpt={handleExportPpt}
                exportingPpt={exportingPpt}
              />
            )}
            {week13Tab === 'referencias' && <ReferenciasView />}
          </div>
        )}

        {primaryPage === 'semana15' && (
          <Semana15View
            activeSubTab={semana15Tab}
            onSelectSubTab={setSemana15Tab}
            onExportWord={handleExportWordS15}
            onExportPpt={handleExportPptS15}
            exportingWord={exportingWordS15}
            exportingPpt={exportingPptS15}
          />
        )}
      </main>
    </div>
  );
}
