import { useState } from 'react';
import { Sun, Wind } from 'lucide-react';
import { RENEWABLE_SOURCES, formatRupiah } from '../data/ecoData';

function SolarSchematic() {
  return (
    <svg
      viewBox="0 0 560 190"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram alur kerja panel surya dari sinar matahari, panel atap, inverter pintar, hingga listrik rumah tangga"
    >
      <rect x="0" y="0" width="560" height="190" rx="14" fill="#F8FAFC" />

      {/* Connecting flow lines */}
      <line x1="122" y1="84" x2="188" y2="84" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="274" y1="84" x2="340" y2="84" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="426" y1="84" x2="466" y2="84" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 4" />

      {/* Node 1: Sun */}
      <circle cx="76" cy="84" r="30" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <circle cx="76" cy="84" r="14" fill="#F59E0B" />
      <text x="76" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Radiasi Surya
      </text>
      <text x="76" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        4,8 kWh/m²/hari
      </text>

      {/* Node 2: Solar Panel */}
      <rect x="190" y="54" width="82" height="60" rx="10" fill="#064E3B" />
      <line x1="190" y1="74" x2="272" y2="74" stroke="#34D399" strokeWidth="1" opacity="0.6" />
      <line x1="190" y1="94" x2="272" y2="94" stroke="#34D399" strokeWidth="1" opacity="0.6" />
      <line x1="217" y1="54" x2="217" y2="114" stroke="#34D399" strokeWidth="1" opacity="0.6" />
      <line x1="245" y1="54" x2="245" y2="114" stroke="#34D399" strokeWidth="1" opacity="0.6" />
      <text x="231" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Panel Monokristalin
      </text>
      <text x="231" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        Arus DC Bersih
      </text>

      {/* Node 3: Inverter */}
      <rect x="342" y="56" width="82" height="56" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
      <text x="383" y="81" textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="700">
        DC → AC
      </text>
      <text x="383" y="97" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="600">
        220V · 50Hz
      </text>
      <text x="383" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Smart Inverter
      </text>
      <text x="383" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        Efisiensi &gt; 97%
      </text>

      {/* Node 4: Home */}
      <path d="M474 82 L504 58 L534 82 V112 H474 Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
      <rect x="497" y="90" width="14" height="22" rx="2" fill="#059669" />
      <text x="504" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Listrik Rumah
      </text>
      <text x="504" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        + Baterai Malam
      </text>
    </svg>
  );
}

function WindSchematic() {
  return (
    <svg
      viewBox="0 0 560 190"
      className="w-full h-auto"
      role="img"
      aria-label="Diagram alur kerja turbin angin dari aliran angin, bilah rotor, generator magnet permanen, hingga penyimpanan baterai"
    >
      <rect x="0" y="0" width="560" height="190" rx="14" fill="#F8FAFC" />

      {/* Connecting flow lines */}
      <line x1="122" y1="84" x2="188" y2="84" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="274" y1="84" x2="340" y2="84" stroke="#059669" strokeWidth="2" strokeDasharray="5 4" />
      <line x1="426" y1="84" x2="466" y2="84" stroke="#F59E0B" strokeWidth="2" strokeDasharray="5 4" />

      {/* Node 1: Wind Stream */}
      <path d="M46 72 H92 C100 72 100 62 92 62" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38 86 H104 C112 86 112 96 104 96" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M52 100 H84" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <text x="76" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Aliran Angin
      </text>
      <text x="76" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        Mulai 3 m/detik
      </text>

      {/* Node 2: Wind Turbine Rotor */}
      <line x1="231" y1="82" x2="231" y2="116" stroke="#064E3B" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="231" cy="79" r="5" fill="#F59E0B" />
      <line x1="231" y1="74" x2="231" y2="48" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
      <line x1="235" y1="82" x2="257" y2="95" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
      <line x1="227" y1="82" x2="205" y2="95" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
      <text x="231" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Rotor &amp; Bilah
      </text>
      <text x="231" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        Energi Kinetik
      </text>

      {/* Node 3: Permanent Magnet Generator */}
      <rect x="342" y="56" width="82" height="56" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
      <text x="383" y="81" textAnchor="middle" fill="#064E3B" fontSize="11.5" fontWeight="700">
        PMG 3-Fase
      </text>
      <text x="383" y="97" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="600">
        Stabilizer MPPT
      </text>
      <text x="383" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Generator &amp; Kontrol
      </text>
      <text x="383" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        Operasi 24 Jam
      </text>

      {/* Node 4: Storage & Community */}
      <rect x="476" y="60" width="56" height="50" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
      <rect x="494" y="54" width="20" height="6" rx="2" fill="#059669" />
      <rect x="486" y="72" width="36" height="26" rx="3" fill="#059669" opacity="0.2" />
      <rect x="486" y="72" width="26" height="26" rx="3" fill="#059669" />
      <text x="504" y="140" textAnchor="middle" fill="#064E3B" fontSize="12" fontWeight="600">
        Baterai &amp; Klaster
      </text>
      <text x="504" y="157" textAnchor="middle" fill="#64748B" fontSize="10.5">
        Siang &amp; Malam
      </text>
    </svg>
  );
}

export function RenewableSection() {
  const [activeTab, setActiveTab] = useState<'solar' | 'wind'>('solar');
  const [horizonYears, setHorizonYears] = useState<5 | 10>(10);

  const source = RENEWABLE_SOURCES[activeTab];
  const costData = source.costComparison[horizonYears];
  const renewableRatio = Math.round(
    (costData.renewableCostRp / costData.conventionalCostRp) * 100,
  );
  const savingsPercent = 100 - renewableRatio;

  return (
    <section id="energi-terbarukan" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Segmented Tab Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 mb-2">
              Energi Terbarukan · Transisi Bersih Jangka Panjang
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-950 tracking-tight text-balance">
              Manfaat Energi Surya &amp; Angin untuk Kemandirian Listrik
            </h2>
          </div>

          {/* Interactive Tabs */}
          <div
            role="tablist"
            aria-label="Pilih sumber energi terbarukan"
            className="inline-flex p-1.5 bg-slate-100 border border-slate-200 rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'solar'}
              aria-controls="panel-renewable"
              onClick={() => setActiveTab('solar')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                activeTab === 'solar'
                  ? 'bg-emerald-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-emerald-900'
              }`}
            >
              <Sun className={`w-4 h-4 ${activeTab === 'solar' ? 'text-amber-400' : ''}`} />
              <span>Panel Surya (Solar Panel)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'wind'}
              aria-controls="panel-renewable"
              onClick={() => setActiveTab('wind')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                activeTab === 'wind'
                  ? 'bg-emerald-900 text-white shadow-sm'
                  : 'text-slate-600 hover:text-emerald-900'
              }`}
            >
              <Wind className={`w-4 h-4 ${activeTab === 'wind' ? 'text-amber-400' : ''}`} />
              <span>Energi Angin (Wind Turbine)</span>
            </button>
          </div>
        </div>

        {/* Interactive Tab Panel */}
        <div
          id="panel-renewable"
          role="tabpanel"
          className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
        >
          {/* Upper Row: Overview + How It Works Schematic */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 border-b border-slate-200">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {source.shortTitle} · {source.efficiencyRange}
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-emerald-950 tracking-tight text-balance">
                  {source.headline}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {source.intro}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500">Estimasi Balik Modal</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-emerald-800">
                    {source.breakEvenYears}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Penghematan {horizonYears} Tahun</p>
                  <p className="font-mono tabular-nums text-base font-semibold text-amber-600">
                    Hingga {savingsPercent}% Lebih Hemat
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5">
              {/* Custom Architectural Flow Schematic */}
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3 sm:p-4">
                {activeTab === 'solar' ? <SolarSchematic /> : <WindSchematic />}
              </div>

              {/* 3 Concise Steps: Cara Kerja Singkat */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {source.howItWorks.map((item) => (
                  <div key={item.step} className="pt-2 border-t border-slate-200">
                    <p className="font-mono text-xs font-semibold text-emerald-700">
                      Langkah {item.step}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-emerald-950">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Row: 3 Manfaat Utama (Ekonomi & Lingkungan) */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 border-b border-slate-200">
            {source.benefits.map((benefit, index) => (
              <div key={benefit.title} className="p-6 sm:p-8">
                <p className="text-xs font-medium text-emerald-700">
                  0{index + 1}. {benefit.category}
                </p>
                <h4 className="mt-2 font-display text-lg font-bold text-emerald-950">
                  {benefit.title}
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row: 5-10 Year Cost Efficiency Comparison */}
          <div className="bg-slate-50 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h4 className="font-display text-lg sm:text-xl font-bold text-emerald-950">
                  Perbandingan Efisiensi Biaya Jangka Waktu 5 – 10 Tahun
                </h4>
                <p className="text-sm text-slate-600 mt-1">
                  Simulasi total pengeluaran energi (investasi + tagihan) rumah tangga daya 2.200–3.500 VA.
                </p>
              </div>

              {/* Horizon Selector */}
              <div className="inline-flex p-1 bg-white border border-slate-200 rounded-lg self-start sm:self-auto">
                {([5, 10] as const).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setHorizonYears(yr)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      horizonYears === yr
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 hover:text-emerald-900'
                    }`}
                  >
                    Horizon {yr} Tahun
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Comparative Horizontal Bars */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-sm font-medium text-slate-700">
                      Listrik Konvensional Penuh ({horizonYears} Tahun)
                    </span>
                    <span className="font-mono tabular-nums text-sm font-semibold text-slate-800">
                      {formatRupiah(costData.conventionalCostRp)}
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full w-full rounded-full bg-slate-400 transition-all duration-300" />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-sm font-semibold text-emerald-950">
                      Dengan {source.shortTitle} ({horizonYears} Tahun)
                    </span>
                    <span className="font-mono tabular-nums text-sm font-semibold text-emerald-700">
                      {formatRupiah(costData.renewableCostRp)}
                    </span>
                  </div>
                  <div className="h-3.5 w-full rounded-full bg-emerald-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${renewableRatio}%` }}
                    />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                  {costData.summaryNote}
                </p>
              </div>

              {/* Net Savings Summary Callout */}
              <div className="lg:col-span-5 bg-emerald-900 text-white rounded-xl p-6">
                <p className="text-xs font-medium text-emerald-200">
                  Total Penghematan Bersih ({horizonYears} Tahun)
                </p>
                <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-bold text-amber-400">
                  {formatRupiah(costData.netSavingsRp)}
                </p>

                <div className="mt-5 pt-4 border-t border-emerald-800 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-emerald-100">Reduksi Emisi Karbon</span>
                  <span className="font-mono tabular-nums font-semibold text-white">
                    {costData.co2ReducedTon.toLocaleString('id-ID')} Ton CO₂
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
