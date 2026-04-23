import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, ChevronDown, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export const SECTION_LABELS = {
  personalInfo: 'Dados Pessoais',
  objective: 'Objetivo Profissional',
  experience: 'Experiência Profissional',
  education: 'Formação Acadêmica',
  skills: 'Habilidades',
  projects: 'Projetos',
  certifications: 'Certificações',
};

export function SortableSection({ id, children, onAddItem, showAdd = false }) {
  const [open, setOpen] = useState(true);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style} className="card mb-3 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 cursor-pointer select-none"
        onClick={() => setOpen(!open)}>
        <button {...attributes} {...listeners}
          className="text-gray-300 hover:text-gray-500 dark:text-gray-600 dark:hover:text-gray-400 cursor-grab active:cursor-grabbing"
          onClick={(e) => e.stopPropagation()}>
          <GripVertical className="w-4 h-4" />
        </button>
        <span className="section-title flex-1">{SECTION_LABELS[id] || id}</span>
        {open ? <ChevronDown className="w-4 h-4 text-gray-400" /> : <ChevronRight className="w-4 h-4 text-gray-400" />}
      </div>
      {open && (
        <div className="px-4 pb-4 border-t border-gray-50 dark:border-gray-800 pt-3 space-y-3">
          {children}
          {showAdd && (
            <button onClick={onAddItem}
              className="w-full py-2 text-sm text-brand-600 dark:text-brand-400 border border-dashed border-brand-200 dark:border-brand-800 rounded-xl hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-colors flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" /> Adicionar item
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function SortableItem({ id, children, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };

  return (
    <div ref={setNodeRef} style={style}
      className="border border-gray-100 dark:border-gray-800 rounded-xl p-3 bg-gray-50 dark:bg-gray-800/50 space-y-2">
      <div className="flex items-center justify-between mb-1">
        <button {...attributes} {...listeners}
          className="text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing">
          <GripVertical className="w-4 h-4" />
        </button>
        <button onClick={onRemove} className="text-gray-300 hover:text-red-400 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      {children}
    </div>
  );
}
