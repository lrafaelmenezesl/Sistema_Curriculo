import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText, Plus, LogOut, Moon, Sun, Copy, Trash2,
  Clock, Loader2, AlertCircle, FileEdit,
} from 'lucide-react';
import api from '../lib/api';
import useAuthStore from '../store/useAuthStore';
import useThemeStore from '../store/useThemeStore';

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { dark, toggle } = useThemeStore();
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [duplicatingId, setDuplicatingId] = useState(null);

  const fetchResumes = async () => {
    try {
      const { data } = await api.get('/resumes');
      setResumes(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchResumes(); }, []);

  const handleCreate = async () => {
    setCreating(true);
    try {
      const { data } = await api.post('/resumes', { title: 'Meu Currículo' });
      navigate(`/editor/${data.id}`);
    } catch (e) { console.error(e); }
    finally { setCreating(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Tem certeza que deseja excluir este currículo?')) return;
    setDeletingId(id);
    try {
      await api.delete(`/resumes/${id}`);
      setResumes((prev) => prev.filter((r) => r.id !== id));
    } catch (e) { console.error(e); }
    finally { setDeletingId(null); }
  };

  const handleDuplicate = async (id) => {
    setDuplicatingId(id);
    try {
      const { data } = await api.post(`/resumes/${id}/duplicate`);
      setResumes((prev) => [data, ...prev]);
    } catch (e) { console.error(e); }
    finally { setDuplicatingId(null); }
  };

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Navbar */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 dark:bg-gray-900/80 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white">CurrículoPro</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">Olá, {user?.name?.split(' ')[0]}!</span>
            <button onClick={toggle} className="btn-secondary p-2" title="Alternar tema">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={handleLogout} className="btn-secondary p-2" title="Sair">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Meus Currículos</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              {resumes.length === 0 ? 'Nenhum currículo criado ainda.' : `${resumes.length} currículo(s) encontrado(s)`}
            </p>
          </div>
          <button id="btn-new-resume" onClick={handleCreate} className="btn-primary" disabled={creating}>
            {creating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            {creating ? 'Criando...' : 'Novo Currículo'}
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          </div>
        ) : resumes.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-brand-500" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Comece do zero</h2>
            <p className="text-gray-400 text-sm mb-6">Crie seu primeiro currículo profissional agora mesmo.</p>
            <button onClick={handleCreate} className="btn-primary" disabled={creating}>
              <Plus className="w-4 h-4" /> Criar meu primeiro currículo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
            {resumes.map((r) => (
              <div key={r.id} className="card p-5 group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-brand-500" />
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleDuplicate(r.id)} className="btn-secondary p-1.5"
                      title="Duplicar" disabled={duplicatingId === r.id}>
                      {duplicatingId === r.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button onClick={() => handleDelete(r.id)} className="btn-danger p-1.5"
                      title="Excluir" disabled={deletingId === r.id}>
                      {deletingId === r.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1 truncate">{r.title}</h3>
                <div className="flex items-center gap-1 text-xs text-gray-400 mb-4">
                  <Clock className="w-3 h-3" />
                  <span>Atualizado em {formatDate(r.updatedAt)}</span>
                </div>
                <button onClick={() => navigate(`/editor/${r.id}`)}
                  className="btn-primary w-full justify-center text-xs py-2">
                  <FileEdit className="w-3.5 h-3.5" /> Editar
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
