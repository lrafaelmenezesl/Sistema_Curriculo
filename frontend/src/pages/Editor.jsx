import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useReactToPrint } from 'react-to-print';
import {
  ArrowLeft, Download, Save, Moon, Sun, Loader2, CheckCircle2,
  Layout, FileText, Palette,
} from 'lucide-react';
import api from '../lib/api';
import useResumeStore from '../store/useResumeStore';
import useThemeStore from '../store/useThemeStore';
import EditorSidebar from '../components/editor/EditorSidebar';
import { ModernTemplate, MinimalTemplate, ClassicTemplate } from '../components/templates/ResumeTemplates';

const TEMPLATES = [
  { id: 'modern',  label: 'Moderno',   Component: ModernTemplate },
  { id: 'minimal', label: 'Minimalista', Component: MinimalTemplate },
  { id: 'classic', label: 'Clássico',  Component: ClassicTemplate },
];

export default function Editor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { dark, toggle } = useThemeStore();
  const { resume, setResume, setTemplate, saveResume, isSaving, lastSaved, reset } = useResumeStore();
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [editingTitle, setEditingTitle] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const printRef = useRef();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const { data } = await api.get(`/resumes/${id}`);
        setResume(data);
        setTitle(data.title);
      } catch (e) { navigate('/dashboard'); }
      finally { setLoading(false); }
    };
    fetchResume();
    return () => reset();
  }, [id]);

  const handlePrint = useReactToPrint({ contentRef: printRef });

  const handleSaveTitle = async () => {
    setEditingTitle(false);
    try { await api.put(`/resumes/${id}`, { title }); } catch (e) { console.error(e); }
  };

  const currentTemplate = TEMPLATES.find((t) => t.id === resume?.template) || TEMPLATES[0];
  const TemplateComponent = currentTemplate.Component;

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
      <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
    </div>
  );

  return (
    <div className="h-screen flex flex-col bg-gray-100 dark:bg-gray-950 overflow-hidden">
      {/* Top Bar */}
      <header className="no-print bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center gap-3 px-4 h-14 z-20">
        <button onClick={() => navigate('/dashboard')} className="btn-secondary p-2">
          <ArrowLeft className="w-4 h-4" />
        </button>

        {/* Title */}
        {editingTitle ? (
          <input className="input text-sm font-medium w-48" value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSaveTitle} onKeyDown={(e) => e.key === 'Enter' && handleSaveTitle()}
            autoFocus />
        ) : (
          <button onClick={() => setEditingTitle(true)}
            className="text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-brand-600 truncate max-w-[200px]">
            {title}
          </button>
        )}

        <div className="ml-auto flex items-center gap-2">
          {/* Save status */}
          <div className="flex items-center gap-1.5 text-xs text-gray-400 hidden sm:flex">
            {isSaving ? (
              <><Loader2 className="w-3.5 h-3.5 animate-spin" /><span>Salvando...</span></>
            ) : lastSaved ? (
              <><CheckCircle2 className="w-3.5 h-3.5 text-green-500" /><span>Salvo</span></>
            ) : null}
          </div>

          {/* Template selector */}
          <div className="relative">
            <button onClick={() => setShowTemplates(!showTemplates)} className="btn-secondary gap-2 text-sm">
              <Palette className="w-4 h-4" /> Template
            </button>
            {showTemplates && (
              <div className="absolute right-0 top-full mt-2 w-44 card shadow-lg z-30 p-2 animate-fade-in">
                {TEMPLATES.map((t) => (
                  <button key={t.id} onClick={() => { setTemplate(t.id); setShowTemplates(false); }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors
                      ${resume?.template === t.id ? 'bg-brand-50 text-brand-700 font-medium dark:bg-brand-900/30 dark:text-brand-300' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button onClick={() => saveResume()} className="btn-secondary gap-2 text-sm hidden sm:flex" disabled={isSaving}>
            <Save className="w-4 h-4" /> Salvar
          </button>
          <button onClick={handlePrint} className="btn-primary gap-2 text-sm">
            <Download className="w-4 h-4" /> Exportar PDF
          </button>
          <button onClick={toggle} className="btn-secondary p-2">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="no-print w-80 flex-shrink-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
              <Layout className="w-3.5 h-3.5" /> Arraste as seções para reordenar
            </p>
          </div>
          <div className="flex-1 overflow-y-auto">
            <EditorSidebar />
          </div>
        </aside>

        {/* Preview */}
        <main className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-950 p-6">
          <div className="animate-fade-in">
            <TemplateComponent ref={printRef} resume={resume} />
          </div>
        </main>
      </div>
    </div>
  );
}
