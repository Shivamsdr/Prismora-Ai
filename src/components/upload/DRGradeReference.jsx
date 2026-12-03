/**
 * DRGradeReference — Compact five-grade Diabetic Retinopathy severity reference
 * consistent with PRISMORA AI's editorial scientific design language.
 */
const DR_GRADES = [
  {
    code: 'Grade 0',
    name: 'No DR',
    dotClass: 'bg-emerald-600 dark:bg-emerald-400',
    badgeClass: 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800',
    description: 'No apparent retinopathy; retinal vasculature and macula appear unremarkable.',
  },
  {
    code: 'Grade 1',
    name: 'Mild DR',
    dotClass: 'bg-teal-600 dark:bg-teal-400',
    badgeClass: 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-500/10 border-teal-200 dark:border-teal-800',
    description: 'Microaneurysms only; earliest detectable retinal vascular alterations.',
  },
  {
    code: 'Grade 2',
    name: 'Moderate DR',
    dotClass: 'bg-amber-600 dark:bg-amber-400',
    badgeClass: 'text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
    description: 'More than microaneurysms (haemorrhages or exudates), less than Severe DR.',
  },
  {
    code: 'Grade 3',
    name: 'Severe DR',
    dotClass: 'bg-orange-600 dark:bg-orange-400',
    badgeClass: 'text-orange-800 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800',
    description: 'Extensive intraretinal haemorrhages, venous beading, or prominent IRMA.',
  },
  {
    code: 'Grade 4',
    name: 'Proliferative DR',
    dotClass: 'bg-red-600 dark:bg-red-400',
    badgeClass: 'text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800',
    description: 'Neovascularisation or vitreous/preretinal haemorrhage indicating advanced disease.',
  },
];

export default function DRGradeReference() {
  return (
    <section
      aria-labelledby="dr-reference-heading"
      className="rounded-xl border border-neutral-200 bg-surface shadow-sm overflow-hidden"
    >
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-neutral-200 bg-neutral-100/70">
        <div>
          <span className="block font-mono text-2xs uppercase tracking-widest text-neutral-700">
            APTOS 2019 · Grading Scale
          </span>
          <h2
            id="dr-reference-heading"
            className="text-sm font-semibold text-heading mt-0.5"
          >
            Diabetic Retinopathy Reference
          </h2>
        </div>
        <span className="font-mono text-2xs text-neutral-700 uppercase tracking-wider">
          5 Classes
        </span>
      </div>

      <div className="divide-y divide-neutral-200">
        {DR_GRADES.map(({ code, name, dotClass, badgeClass, description }) => (
          <div key={code} className="px-5 py-3 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-2xs font-medium uppercase tracking-wider text-neutral-700">
                  {code}
                </span>
                <span className="text-xs font-semibold text-heading">
                  {name}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded border font-mono text-2xs font-medium ${badgeClass}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
                {code.replace('Grade ', 'G')}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-neutral-600">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
