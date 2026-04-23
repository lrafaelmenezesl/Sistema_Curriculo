import { create } from 'zustand';
import api from '../lib/api';

const defaultData = {
  personalInfo: { name: '', email: '', phone: '', location: '', website: '', linkedin: '', summary: '' },
  objective: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  sectionOrder: ['personalInfo', 'objective', 'experience', 'education', 'skills', 'projects', 'certifications'],
  template: 'modern',
};

let autoSaveTimer = null;

const useResumeStore = create((set, get) => ({
  resume: null,
  resumeId: null,
  isSaving: false,
  lastSaved: null,

  setResume: (resume) => set({ resume: { ...defaultData, ...resume.data, template: resume.data?.template || 'modern' }, resumeId: resume.id }),

  updateField: (section, value) => {
    set((state) => ({ resume: { ...state.resume, [section]: value } }));
    get().scheduleAutoSave();
  },

  updatePersonalInfo: (field, value) => {
    set((state) => ({
      resume: { ...state.resume, personalInfo: { ...state.resume.personalInfo, [field]: value } },
    }));
    get().scheduleAutoSave();
  },

  addItem: (section) => {
    const templates = {
      experience: { id: Date.now(), company: '', role: '', startDate: '', endDate: '', current: false, description: '' },
      education:  { id: Date.now(), institution: '', degree: '', field: '', startDate: '', endDate: '', description: '' },
      skills:     { id: Date.now(), name: '', level: 'Intermediário' },
      projects:   { id: Date.now(), name: '', description: '', url: '', technologies: '' },
      certifications: { id: Date.now(), name: '', issuer: '', date: '', url: '' },
    };
    set((state) => ({ resume: { ...state.resume, [section]: [...(state.resume[section] || []), templates[section]] } }));
    get().scheduleAutoSave();
  },

  updateItem: (section, id, field, value) => {
    set((state) => ({
      resume: {
        ...state.resume,
        [section]: state.resume[section].map((item) => item.id === id ? { ...item, [field]: value } : item),
      },
    }));
    get().scheduleAutoSave();
  },

  removeItem: (section, id) => {
    set((state) => ({ resume: { ...state.resume, [section]: state.resume[section].filter((i) => i.id !== id) } }));
    get().scheduleAutoSave();
  },

  reorderItems: (section, activeId, overId) => {
    set((state) => {
      const items = [...state.resume[section]];
      const oldIndex = items.findIndex((i) => i.id === activeId);
      const newIndex = items.findIndex((i) => i.id === overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      const [moved] = items.splice(oldIndex, 1);
      items.splice(newIndex, 0, moved);
      return { resume: { ...state.resume, [section]: items } };
    });
    get().scheduleAutoSave();
  },

  reorderSections: (activeId, overId) => {
    set((state) => {
      const order = [...state.resume.sectionOrder];
      const oldIndex = order.indexOf(activeId);
      const newIndex = order.indexOf(overId);
      if (oldIndex === -1 || newIndex === -1) return state;
      order.splice(oldIndex, 1);
      order.splice(newIndex, 0, activeId);
      return { resume: { ...state.resume, sectionOrder: order } };
    });
    get().scheduleAutoSave();
  },

  setTemplate: (template) => {
    set((state) => ({ resume: { ...state.resume, template } }));
    get().scheduleAutoSave();
  },

  scheduleAutoSave: () => {
    if (autoSaveTimer) clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => get().saveResume(), 2000);
  },

  saveResume: async () => {
    const { resume, resumeId } = get();
    if (!resumeId || !resume) return;
    set({ isSaving: true });
    try {
      await api.put(`/resumes/${resumeId}`, { data: resume });
      set({ isSaving: false, lastSaved: new Date() });
    } catch (e) {
      set({ isSaving: false });
    }
  },

  reset: () => set({ resume: null, resumeId: null, isSaving: false, lastSaved: null }),
}));

export default useResumeStore;
