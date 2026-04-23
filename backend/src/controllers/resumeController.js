const prisma = require('../prisma');

const defaultResumeData = {
  personalInfo: {
    name: '', email: '', phone: '', location: '', website: '', linkedin: '', summary: '',
  },
  objective: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  sectionOrder: ['personalInfo', 'objective', 'experience', 'education', 'skills', 'projects', 'certifications'],
};

const listResumes = async (req, res) => {
  try {
    const resumes = await prisma.resume.findMany({
      where: { userId: req.user.id },
      orderBy: { updatedAt: 'desc' },
      select: { id: true, title: true, createdAt: true, updatedAt: true },
    });
    res.json(resumes);
  } catch (error) {
    console.error('Erro ao listar currículos:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const getResume = async (req, res) => {
  try {
    const resume = await prisma.resume.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!resume) return res.status(404).json({ error: 'Currículo não encontrado.' });
    res.json({ ...resume, data: JSON.parse(resume.data) });
  } catch (error) {
    console.error('Erro ao buscar currículo:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const createResume = async (req, res) => {
  try {
    const { title = 'Meu Currículo' } = req.body;
    const resume = await prisma.resume.create({
      data: {
        title,
        data: JSON.stringify(defaultResumeData),
        userId: req.user.id,
      },
    });
    res.status(201).json({ ...resume, data: JSON.parse(resume.data) });
  } catch (error) {
    console.error('Erro ao criar currículo:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const updateResume = async (req, res) => {
  try {
    const { title, data } = req.body;
    const existing = await prisma.resume.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) return res.status(404).json({ error: 'Currículo não encontrado.' });

    const updated = await prisma.resume.update({
      where: { id: req.params.id },
      data: {
        ...(title && { title }),
        ...(data && { data: JSON.stringify(data) }),
      },
    });
    res.json({ ...updated, data: JSON.parse(updated.data) });
  } catch (error) {
    console.error('Erro ao atualizar currículo:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const deleteResume = async (req, res) => {
  try {
    const existing = await prisma.resume.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) return res.status(404).json({ error: 'Currículo não encontrado.' });
    await prisma.resume.delete({ where: { id: req.params.id } });
    res.json({ message: 'Currículo deletado com sucesso.' });
  } catch (error) {
    console.error('Erro ao deletar currículo:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const duplicateResume = async (req, res) => {
  try {
    const existing = await prisma.resume.findFirst({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!existing) return res.status(404).json({ error: 'Currículo não encontrado.' });
    const copy = await prisma.resume.create({
      data: {
        title: `${existing.title} (Cópia)`,
        data: existing.data,
        userId: req.user.id,
      },
    });
    res.status(201).json({ ...copy, data: JSON.parse(copy.data) });
  } catch (error) {
    console.error('Erro ao duplicar currículo:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

module.exports = { listResumes, getResume, createResume, updateResume, deleteResume, duplicateResume };
