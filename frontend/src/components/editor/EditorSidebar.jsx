import useResumeStore from '../../store/useResumeStore';
import {
  DndContext, closestCenter, PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableSection, SortableItem } from './SortableSection';

// --- Personal Info ---
function PersonalInfoForm({ data, update }) {
  const fields = [
    { key: 'name', label: 'Nome completo', placeholder: 'João da Silva' },
    { key: 'email', label: 'E-mail', placeholder: 'joao@email.com' },
    { key: 'phone', label: 'Telefone', placeholder: '(11) 99999-9999' },
    { key: 'location', label: 'Localização', placeholder: 'São Paulo, SP' },
    { key: 'website', label: 'Website / Portfolio', placeholder: 'https://meusite.com' },
    { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/joaosilva' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {fields.map(({ key, label, placeholder }) => (
        <div key={key}>
          <label className="label">{label}</label>
          <input className="input" placeholder={placeholder}
            value={data[key] || ''} onChange={(e) => update(key, e.target.value)} />
        </div>
      ))}
      <div className="sm:col-span-2">
        <label className="label">Resumo / Apresentação</label>
        <textarea className="input min-h-[80px] resize-none" placeholder="Breve apresentação profissional..."
          value={data.summary || ''} onChange={(e) => update('summary', e.target.value)} />
      </div>
    </div>
  );
}

// --- Objective ---
function ObjectiveForm({ data, update }) {
  return (
    <div>
      <label className="label">Objetivo Profissional</label>
      <textarea className="input min-h-[80px] resize-none" placeholder="Descreva seu objetivo profissional..."
        value={data || ''} onChange={(e) => update(e.target.value)} />
    </div>
  );
}

// --- Experience Items ---
function ExperienceItem({ item, onChange, onRemove }) {
  return (
    <SortableItem id={item.id} onRemove={onRemove}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div><label className="label">Empresa</label>
          <input className="input" placeholder="Nome da empresa" value={item.company}
            onChange={(e) => onChange('company', e.target.value)} /></div>
        <div><label className="label">Cargo</label>
          <input className="input" placeholder="Seu cargo" value={item.role}
            onChange={(e) => onChange('role', e.target.value)} /></div>
        <div><label className="label">Início</label>
          <input className="input" placeholder="Jan/2022" value={item.startDate}
            onChange={(e) => onChange('startDate', e.target.value)} /></div>
        <div><label className="label">Término</label>
          <input className="input" placeholder="Atual ou Dez/2023" value={item.endDate}
            disabled={item.current} onChange={(e) => onChange('endDate', e.target.value)} /></div>
        <div className="sm:col-span-2 flex items-center gap-2">
          <input type="checkbox" id={`curr-${item.id}`} checked={item.current}
            onChange={(e) => onChange('current', e.target.checked)}
            className="rounded text-brand-600" />
          <label htmlFor={`curr-${item.id}`} className="text-xs text-gray-500">Emprego atual</label>
        </div>
        <div className="sm:col-span-2"><label className="label">Descrição</label>
          <textarea className="input min-h-[60px] resize-none" placeholder="Descreva suas responsabilidades..."
            value={item.description} onChange={(e) => onChange('description', e.target.value)} /></div>
      </div>
    </SortableItem>
  );
}

// --- Education Items ---
function EducationItem({ item, onChange, onRemove }) {
  return (
    <SortableItem id={item.id} onRemove={onRemove}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="sm:col-span-2"><label className="label">Instituição</label>
          <input className="input" placeholder="Nome da instituição" value={item.institution}
            onChange={(e) => onChange('institution', e.target.value)} /></div>
        <div><label className="label">Grau</label>
          <input className="input" placeholder="Bacharelado, Técnico..." value={item.degree}
            onChange={(e) => onChange('degree', e.target.value)} /></div>
        <div><label className="label">Área</label>
          <input className="input" placeholder="Ciência da Computação..." value={item.field}
            onChange={(e) => onChange('field', e.target.value)} /></div>
        <div><label className="label">Início</label>
          <input className="input" placeholder="2018" value={item.startDate}
            onChange={(e) => onChange('startDate', e.target.value)} /></div>
        <div><label className="label">Término</label>
          <input className="input" placeholder="2022 ou Em andamento" value={item.endDate}
            onChange={(e) => onChange('endDate', e.target.value)} /></div>
      </div>
    </SortableItem>
  );
}

// --- Skill Items ---
function SkillItem({ item, onChange, onRemove }) {
  return (
    <SortableItem id={item.id} onRemove={onRemove}>
      <div className="grid grid-cols-2 gap-2">
        <div><label className="label">Habilidade</label>
          <input className="input" placeholder="React, Excel..." value={item.name}
            onChange={(e) => onChange('name', e.target.value)} /></div>
        <div><label className="label">Nível</label>
          <select className="input" value={item.level} onChange={(e) => onChange('level', e.target.value)}>
            {['Básico', 'Intermediário', 'Avançado', 'Especialista'].map((l) => <option key={l}>{l}</option>)}
          </select></div>
      </div>
    </SortableItem>
  );
}

// --- Project Items ---
function ProjectItem({ item, onChange, onRemove }) {
  return (
    <SortableItem id={item.id} onRemove={onRemove}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div><label className="label">Nome do Projeto</label>
          <input className="input" placeholder="Meu Projeto" value={item.name}
            onChange={(e) => onChange('name', e.target.value)} /></div>
        <div><label className="label">URL / Link</label>
          <input className="input" placeholder="https://github.com/..." value={item.url}
            onChange={(e) => onChange('url', e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="label">Tecnologias</label>
          <input className="input" placeholder="React, Node.js, PostgreSQL" value={item.technologies}
            onChange={(e) => onChange('technologies', e.target.value)} /></div>
        <div className="sm:col-span-2"><label className="label">Descrição</label>
          <textarea className="input min-h-[60px] resize-none" placeholder="O que este projeto faz..."
            value={item.description} onChange={(e) => onChange('description', e.target.value)} /></div>
      </div>
    </SortableItem>
  );
}

// --- Certification Items ---
function CertificationItem({ item, onChange, onRemove }) {
  return (
    <SortableItem id={item.id} onRemove={onRemove}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="sm:col-span-2"><label className="label">Nome da Certificação</label>
          <input className="input" placeholder="AWS Certified Developer" value={item.name}
            onChange={(e) => onChange('name', e.target.value)} /></div>
        <div><label className="label">Emissor</label>
          <input className="input" placeholder="Amazon, Google..." value={item.issuer}
            onChange={(e) => onChange('issuer', e.target.value)} /></div>
        <div><label className="label">Data</label>
          <input className="input" placeholder="Mar/2023" value={item.date}
            onChange={(e) => onChange('date', e.target.value)} /></div>
      </div>
    </SortableItem>
  );
}

// --- Main EditorSidebar ---
export default function EditorSidebar() {
  const { resume, updatePersonalInfo, updateField, updateItem, addItem, removeItem, reorderItems, reorderSections } = useResumeStore();
  const sensors = useSensors(useSensor(PointerSensor));

  if (!resume) return null;

  const handleSectionDragEnd = ({ active, over }) => {
    if (active.id !== over?.id) reorderSections(active.id, over.id);
  };

  const handleItemDragEnd = (section) => ({ active, over }) => {
    if (active.id !== over?.id) reorderItems(section, active.id, over.id);
  };

  const renderSection = (sectionId) => {
    const listSections = ['experience', 'education', 'skills', 'projects', 'certifications'];
    const ItemComponents = {
      experience: ExperienceItem, education: EducationItem,
      skills: SkillItem, projects: ProjectItem, certifications: CertificationItem,
    };

    if (sectionId === 'personalInfo') {
      return (
        <SortableSection key="personalInfo" id="personalInfo">
          <PersonalInfoForm data={resume.personalInfo} update={updatePersonalInfo} />
        </SortableSection>
      );
    }
    if (sectionId === 'objective') {
      return (
        <SortableSection key="objective" id="objective">
          <ObjectiveForm data={resume.objective} update={(v) => updateField('objective', v)} />
        </SortableSection>
      );
    }
    if (listSections.includes(sectionId)) {
      const ItemComp = ItemComponents[sectionId];
      const items = resume[sectionId] || [];
      return (
        <SortableSection key={sectionId} id={sectionId} showAdd
          onAddItem={() => addItem(sectionId)}>
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleItemDragEnd(sectionId)}>
            <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
              {items.map((item) => (
                <ItemComp key={item.id} item={item}
                  onChange={(field, value) => updateItem(sectionId, item.id, field, value)}
                  onRemove={() => removeItem(sectionId, item.id)} />
              ))}
            </SortableContext>
          </DndContext>
        </SortableSection>
      );
    }
    return null;
  };

  return (
    <div className="h-full overflow-y-auto p-4">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleSectionDragEnd}>
        <SortableContext items={resume.sectionOrder} strategy={verticalListSortingStrategy}>
          {resume.sectionOrder.map(renderSection)}
        </SortableContext>
      </DndContext>
    </div>
  );
}
