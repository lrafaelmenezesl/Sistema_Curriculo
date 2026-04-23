import { forwardRef } from 'react';
import { Mail, Phone, MapPin, Globe, Link2 } from 'lucide-react';

const getProjectHref = (url) => {
  if (!url) return '';
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
};

// ---- Template Modern (Azul/Cinza limpo) ----
const ModernTemplate = forwardRef(({ resume }, ref) => {
  const { personalInfo, objective, experience, education, skills, projects, certifications, sectionOrder } = resume;

  const renderSection = (id) => {
    if (id === 'personalInfo') return null; // rendered in header
    if (id === 'objective' && objective) return (
      <section key="objective" className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-indigo-100 pb-1 mb-2">Objetivo Profissional</h2>
        <p className="text-sm text-gray-700 leading-relaxed">{objective}</p>
      </section>
    );
    if (id === 'experience' && experience?.length) return (
      <section key="experience" className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-indigo-100 pb-1 mb-3">Experiência Profissional</h2>
        {experience.map((exp, i) => (
          <div key={i} className="mb-3">
            <div className="flex justify-between items-start">
              <div><p className="font-semibold text-sm text-gray-900">{exp.role}</p>
                <p className="text-xs text-gray-500">{exp.company}</p></div>
              <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{exp.startDate}{exp.endDate || exp.current ? ` – ${exp.current ? 'Atual' : exp.endDate}` : ''}</span>
            </div>
            {exp.description && <p className="text-xs text-gray-600 mt-1 leading-relaxed text-justify">{exp.description}</p>}
          </div>
        ))}
      </section>
    );
    if (id === 'education' && education?.length) return (
      <section key="education" className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-indigo-100 pb-1 mb-3">Formação Acadêmica</h2>
        {education.map((edu, i) => (
          <div key={i} className="mb-2">
            <div className="flex justify-between items-start">
              <div><p className="font-semibold text-sm text-gray-900">{edu.degree}{edu.field ? ` em ${edu.field}` : ''}</p>
                <p className="text-xs text-gray-500">{edu.institution}</p></div>
              <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{edu.startDate}{edu.endDate ? ` – ${edu.endDate}` : ''}</span>
            </div>
          </div>
        ))}
      </section>
    );
    if (id === 'skills' && skills?.length) return (
      <section key="skills" className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-indigo-100 pb-1 mb-3">Habilidades</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((s, i) => (
            <span key={i} className="px-2 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium">
              {s.name}{s.level ? ` · ${s.level}` : ''}
            </span>
          ))}
        </div>
      </section>
    );
    if (id === 'projects' && projects?.length) return (
      <section key="projects" className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-indigo-100 pb-1 mb-3">Projetos</h2>
        {projects.map((p, i) => (
          <div key={i} className="mb-2">
            <p className="font-semibold text-sm text-gray-900">{p.name}</p>
            {p.technologies && <p className="text-xs text-indigo-600">{p.technologies}</p>}
            {p.url && (
              <a
                href={getProjectHref(p.url)}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-indigo-700 underline break-all"
              >
                {p.url}
              </a>
            )}
            {p.description && <p className="text-xs text-gray-600 mt-0.5">{p.description}</p>}
          </div>
        ))}
      </section>
    );
    if (id === 'certifications' && certifications?.length) return (
      <section key="certifications" className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 border-b border-indigo-100 pb-1 mb-3">Certificações</h2>
        {certifications.map((c, i) => (
          <div key={i} className="flex justify-between mb-1">
            <div><p className="text-sm font-medium text-gray-800">{c.name}</p>
              <p className="text-xs text-gray-500">{c.issuer}</p></div>
            <span className="text-xs text-gray-400 ml-2">{c.date}</span>
          </div>
        ))}
      </section>
    );
    return null;
  };

  return (
    <div ref={ref} className="print-area bg-white w-full max-w-[794px] mx-auto shadow-xl font-sans" style={{ minHeight: '1123px' }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-500 px-10 py-8 text-white">
        <h1 className="text-2xl font-bold tracking-tight">{personalInfo?.name || 'Seu Nome'}</h1>
        {personalInfo?.summary && <p className="text-indigo-100 text-sm mt-2 leading-relaxed text-justify">{personalInfo.summary}</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4 text-xs text-indigo-100">
          {personalInfo?.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{personalInfo.email}</span>}
          {personalInfo?.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{personalInfo.phone}</span>}
          {personalInfo?.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{personalInfo.location}</span>}
          {personalInfo?.linkedin && <span className="flex items-center gap-1"><Link2 className="w-3 h-3" />{personalInfo.linkedin}</span>}
          {personalInfo?.website && <span className="flex items-center gap-1"><Globe className="w-3 h-3" />{personalInfo.website}</span>}
        </div>
      </div>
      {/* Body */}
      <div className="px-10 py-7">
        {sectionOrder?.filter(id => id !== 'personalInfo').map(renderSection)}
      </div>
    </div>
  );
});
ModernTemplate.displayName = 'ModernTemplate';

// ---- Template Minimal (Preto/Branco) ----
const MinimalTemplate = forwardRef(({ resume }, ref) => {
  const { personalInfo, objective, experience, education, skills, projects, certifications, sectionOrder } = resume;

  const renderSection = (id) => {
    if (id === 'personalInfo') return null;
    if (id === 'objective' && objective) return (
      <section key="objective" className="mb-5 flex gap-6">
        <div className="w-28 text-right flex-shrink-0"><span className="text-xs font-bold uppercase text-gray-400">Objetivo</span></div>
        <p className="text-sm text-gray-700 leading-relaxed flex-1 text-justify">{objective}</p>
      </section>
    );
    if (id === 'experience' && experience?.length) return (
      <section key="experience" className="mb-5">
        <div className="flex gap-6 mb-2">
          <div className="w-28 text-right flex-shrink-0"><span className="text-xs font-bold uppercase text-gray-400">Experiência</span></div>
          <div className="flex-1 border-t border-gray-200 mt-1.5" />
        </div>
        {experience.map((exp, i) => (
          <div key={i} className="flex gap-6 mb-3">
            <div className="w-28 text-right flex-shrink-0">
              <p className="text-xs text-gray-400">{exp.startDate}</p>
              <p className="text-xs text-gray-400">{exp.current ? 'Atual' : exp.endDate}</p>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-900">{exp.role} <span className="font-normal text-gray-500">— {exp.company}</span></p>
              {exp.description && <p className="text-xs text-gray-600 mt-1 text-justify">{exp.description}</p>}
            </div>
          </div>
        ))}
      </section>
    );
    if (id === 'education' && education?.length) return (
      <section key="education" className="mb-5">
        <div className="flex gap-6 mb-2">
          <div className="w-28 text-right flex-shrink-0"><span className="text-xs font-bold uppercase text-gray-400">Formação</span></div>
          <div className="flex-1 border-t border-gray-200 mt-1.5" />
        </div>
        {education.map((edu, i) => (
          <div key={i} className="flex gap-6 mb-2">
            <div className="w-28 text-right flex-shrink-0">
              <p className="text-xs text-gray-400">{edu.startDate}{edu.endDate ? `–${edu.endDate}` : ''}</p>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-900">{edu.degree}{edu.field ? ` em ${edu.field}` : ''}</p>
              <p className="text-xs text-gray-500">{edu.institution}</p>
            </div>
          </div>
        ))}
      </section>
    );
    if (id === 'skills' && skills?.length) return (
      <section key="skills" className="mb-5 flex gap-6">
        <div className="w-28 text-right flex-shrink-0"><span className="text-xs font-bold uppercase text-gray-400">Habilidades</span></div>
        <div className="flex-1 flex flex-wrap gap-2">
          {skills.map((s, i) => <span key={i} className="text-xs text-gray-700 border border-gray-200 rounded px-2 py-0.5">{s.name}</span>)}
        </div>
      </section>
    );
    if (id === 'projects' && projects?.length) return (
      <section key="projects" className="mb-5">
        <div className="flex gap-6 mb-2">
          <div className="w-28 text-right flex-shrink-0"><span className="text-xs font-bold uppercase text-gray-400">Projetos</span></div>
          <div className="flex-1 border-t border-gray-200 mt-1.5" />
        </div>
        {projects.map((p, i) => (
          <div key={i} className="flex gap-6 mb-3">
            <div className="w-28 text-right flex-shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-sm text-gray-900">{p.name}</p>
              {p.technologies && <p className="text-xs text-indigo-600">{p.technologies}</p>}
              {p.url && (
                <a
                  href={getProjectHref(p.url)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-gray-600 underline break-all"
                >
                  {p.url}
                </a>
              )}
              {p.description && <p className="text-xs text-gray-600 mt-1 text-justify">{p.description}</p>}
            </div>
          </div>
        ))}
      </section>
    );
    if (id === 'certifications' && certifications?.length) return (
      <section key="certifications" className="mb-5">
        <div className="flex gap-6 mb-2">
          <div className="w-28 text-right flex-shrink-0"><span className="text-xs font-bold uppercase text-gray-400">Certif.</span></div>
          <div className="flex-1 border-t border-gray-200 mt-1.5" />
        </div>
        {certifications.map((c, i) => (
          <div key={i} className="flex gap-6 mb-1">
            <div className="w-28 text-right flex-shrink-0"><p className="text-xs text-gray-400">{c.date}</p></div>
            <div className="flex-1"><p className="text-sm text-gray-800">{c.name} <span className="text-gray-400 text-xs">— {c.issuer}</span></p></div>
          </div>
        ))}
      </section>
    );
    return null;
  };

  return (
    <div ref={ref} className="print-area bg-white w-full max-w-[794px] mx-auto shadow-xl font-sans" style={{ minHeight: '1123px' }}>
      <div className="px-14 pt-12 pb-4 border-b border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900">{personalInfo?.name || 'Seu Nome'}</h1>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-gray-500">
          {personalInfo?.email && <span>{personalInfo.email}</span>}
          {personalInfo?.phone && <span>{personalInfo.phone}</span>}
          {personalInfo?.location && <span>{personalInfo.location}</span>}
          {personalInfo?.linkedin && <span>{personalInfo.linkedin}</span>}
        </div>
        {personalInfo?.summary && <p className="text-sm text-gray-600 mt-3 text-justify">{personalInfo.summary}</p>}
      </div>
      <div className="px-14 py-8 space-y-1">
        {sectionOrder?.filter(id => id !== 'personalInfo').map(renderSection)}
      </div>
    </div>
  );
});
MinimalTemplate.displayName = 'MinimalTemplate';

// ---- Template Classic (Duas colunas) ----
const ClassicTemplate = forwardRef(({ resume }, ref) => {
  const { personalInfo, objective, experience, education, skills, projects, certifications } = resume;
  return (
    <div ref={ref} className="print-area bg-white w-full max-w-[794px] mx-auto shadow-xl font-sans flex" style={{ minHeight: '1123px' }}>
      {/* Sidebar */}
      <div className="w-56 bg-gray-900 text-white px-6 py-8 flex-shrink-0">
        <div className="mb-6">
          <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center text-2xl font-bold mb-3">
            {(personalInfo?.name || '?')[0]}
          </div>
          <h1 className="text-sm font-bold leading-tight">{personalInfo?.name || 'Seu Nome'}</h1>
        </div>
        <div className="space-y-2 mb-6">
          {personalInfo?.email && <p className="text-xs text-gray-400 break-all">{personalInfo.email}</p>}
          {personalInfo?.phone && <p className="text-xs text-gray-400">{personalInfo.phone}</p>}
          {personalInfo?.location && <p className="text-xs text-gray-400">{personalInfo.location}</p>}
          {personalInfo?.linkedin && <p className="text-xs text-gray-400 break-all">{personalInfo.linkedin}</p>}
        </div>
        {skills?.length > 0 && (
          <div>
            <h3 className="text-xs font-bold uppercase text-gray-500 mb-2">Habilidades</h3>
            <div className="space-y-1">{skills.map((s, i) => (
              <p key={i} className="text-xs text-gray-300">{s.name}</p>
            ))}</div>
          </div>
        )}
        {certifications?.length > 0 && (
          <div className="mt-4">
            <h3 className="text-xs font-bold uppercase text-gray-500 mb-2">Certificações</h3>
            {certifications.map((c, i) => (
              <div key={i} className="mb-1"><p className="text-xs text-gray-300">{c.name}</p>
                <p className="text-xs text-gray-500">{c.issuer}</p></div>
            ))}
          </div>
        )}
      </div>
      {/* Main */}
      <div className="flex-1 px-8 py-8 overflow-hidden">
        {objective && <div className="mb-5"><p className="text-sm text-gray-600 italic text-justify">{objective}</p></div>}
        {experience?.length > 0 && (
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Experiência</h2>
            {experience.map((exp, i) => (
              <div key={i} className="mb-3 pl-3 border-l-2 border-indigo-200">
                <div className="flex justify-between"><p className="font-semibold text-sm text-gray-900">{exp.role}</p>
                  <span className="text-xs text-gray-400">{exp.startDate}{exp.current ? '–Atual' : exp.endDate ? `–${exp.endDate}` : ''}</span></div>
                <p className="text-xs text-indigo-600 font-medium">{exp.company}</p>
                {exp.description && <p className="text-xs text-gray-600 mt-1 text-justify">{exp.description}</p>}
              </div>
            ))}
          </div>
        )}
        {education?.length > 0 && (
          <div className="mb-5">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Formação</h2>
            {education.map((edu, i) => (
              <div key={i} className="mb-2 pl-3 border-l-2 border-gray-100">
                <p className="font-semibold text-sm text-gray-900">{edu.degree}{edu.field ? ` em ${edu.field}` : ''}</p>
                <p className="text-xs text-gray-500">{edu.institution} {edu.startDate && `· ${edu.startDate}${edu.endDate ? `–${edu.endDate}` : ''}`}</p>
              </div>
            ))}
          </div>
        )}
        {projects?.length > 0 && (
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Projetos</h2>
            {projects.map((p, i) => (
              <div key={i} className="mb-2 pl-3 border-l-2 border-gray-100">
                <p className="font-semibold text-sm text-gray-900">{p.name}</p>
                {p.technologies && <p className="text-xs text-indigo-600">{p.technologies}</p>}
                {p.url && (
                  <a
                    href={getProjectHref(p.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-gray-600 underline break-all"
                  >
                    {p.url}
                  </a>
                )}
                {p.description && <p className="text-xs text-gray-600 mt-0.5">{p.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
});
ClassicTemplate.displayName = 'ClassicTemplate';

export { ModernTemplate, MinimalTemplate, ClassicTemplate };
