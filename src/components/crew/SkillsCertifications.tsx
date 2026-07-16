interface SkillsCertificationsProps {
  skills: string[];
  certifications: string[];
}

export function SkillsCertifications({ skills, certifications }: SkillsCertificationsProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      <div>
        <h3 className="text-sm font-semibold tracking-wide text-slate-500 uppercase">
          Skills
        </h3>
        {skills.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-navy-900/5 px-3 py-1.5 text-xs font-semibold text-navy-800 ring-1 ring-navy-900/10"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-500">No skills listed yet.</p>
        )}
      </div>

      <div>
        <h3 className="text-sm font-semibold tracking-wide text-slate-500 uppercase">
          Certifications
        </h3>
        {certifications.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {certifications.map((cert) => (
              <span
                key={cert}
                className="rounded-full bg-gold-500/10 px-3 py-1.5 text-xs font-semibold text-gold-700 ring-1 ring-gold-400/25"
              >
                {cert}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-500">No certifications listed yet.</p>
        )}
      </div>
    </div>
  );
}
