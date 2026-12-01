import { useState } from 'react';
import { Check, Cpu, PlugZap, Sun, ThermometerSnowflake } from 'lucide-react';
import { EDUCATION_TIPS, type EducationTip } from '../data/ecoData';

function TipIcon({ icon }: { icon: EducationTip['icon'] }) {
  const iconClass = 'w-5 h-5 text-emerald-700';
  switch (icon) {
    case 'plug':
      return <PlugZap className={iconClass} />;
    case 'thermometer':
      return <ThermometerSnowflake className={iconClass} />;
    case 'sun':
      return <Sun className={iconClass} />;
    case 'cpu':
      return <Cpu className={iconClass} />;
  }
}

export function EducationSection() {
  const [adoptedIds, setAdoptedIds] = useState<string[]>(['standby']);

  const toggleAdopted = (id: string) => {
    setAdoptedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const combinedPotential = Math.min(
    55,
    EDUCATION_TIPS.filter((tip) => adoptedIds.includes(tip.id)).reduce(
      (sum, tip) => sum + tip.savingPercent,
      0,
    ),
  );

  return (
    <section id="edukasi" className="bg-slate-50 border-t border-slate-200/80 py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 mb-2">
              Edukasi Konsumsi Listrik · Langkah Praktis Harian
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-950 tracking-tight text-balance">
              4 Cara Efektif Mengurangi Konsumsi Listrik di Rumah
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Perubahan kebiasaan sederhana yang diterapkan konsisten mampu memangkas pemborosan
              listrik tanpa mengorbankan kenyamanan aktivitas keluarga.
            </p>
          </div>

          {/* Interactive Adoption Counter (Clean Unboxed Typography) */}
          <div className="lg:text-right shrink-0">
            <p className="text-xs font-medium text-slate-500">
              Komitmen kebiasaan Anda saat ini
            </p>
            <p className="mt-1 font-mono tabular-nums text-sm sm:text-base font-semibold text-emerald-800">
              {adoptedIds.length}/4 kebiasaan diterapkan · Estimasi hemat hingga {combinedPotential}%
            </p>
          </div>
        </div>

        {/* 4-Card Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {EDUCATION_TIPS.map((tip) => {
            const isAdopted = adoptedIds.includes(tip.id);

            return (
              <article
                key={tip.id}
                className="group bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-emerald-600/45 hover:shadow-md"
              >
                <div>
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 group-hover:bg-emerald-100/80 transition-colors duration-200">
                        <TipIcon icon={tip.icon} />
                      </span>
                      <span className="font-mono text-sm font-semibold text-slate-400">
                        {tip.number}
                      </span>
                    </div>

                    <span className="font-mono tabular-nums text-xs font-semibold text-emerald-700">
                      {tip.savingLabel}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="font-display text-lg font-bold text-emerald-950 leading-snug">
                    {tip.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {tip.summary}
                  </p>

                  {/* Practical Action */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-emerald-900 mb-1">
                      Aksi praktis
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {tip.actionStep}
                    </p>
                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {tip.impactDetail}
                    </p>
                  </div>
                </div>

                {/* Interactive Habit Toggle */}
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => toggleAdopted(tip.id)}
                    aria-pressed={isAdopted}
                    className={`w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                      isAdopted
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                    }`}
                  >
                    <Check
                      className={`w-3.5 h-3.5 transition-opacity ${
                        isAdopted ? 'opacity-100' : 'opacity-40'
                      }`}
                    />
                    <span>{isAdopted ? 'Sudah Diterapkan' : 'Tandai Diterapkan'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
