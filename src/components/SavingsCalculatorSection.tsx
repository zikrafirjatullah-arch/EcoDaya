import { RotateCcw, Sun, TreePine, Zap } from 'lucide-react';
import { formatRupiah } from '../data/ecoData';

export interface CalculatorState {
  monthlyBill: number;
  ledCount: number;
  useSmartPlug: boolean;
  useSolarPanel: boolean;
}

interface SavingsCalculatorSectionProps {
  state: CalculatorState;
  onChange: (next: CalculatorState) => void;
  onReset: () => void;
}

// Tarif listrik rumah tangga non-subsidi rata-rata Indonesia (Rp/kWh) & faktor emisi grid (kg CO2/kWh)
const PLN_TARIFF_PER_KWH = 1445;
const CO2_KG_PER_KWH = 0.85;
const LED_MONTHLY_SAVING_PER_BULB = 9100; // Mengganti lampu ~45W ke LED 9W, rata-rata 6 jam/hari

export function SavingsCalculatorSection({
  state,
  onChange,
  onReset,
}: SavingsCalculatorSectionProps) {
  const { monthlyBill, ledCount, useSmartPlug, useSolarPanel } = state;

  // Hitung penghematan realistis dengan batas proporsional terhadap tagihan bulanan
  const rawLedSaving = ledCount * LED_MONTHLY_SAVING_PER_BULB;
  const ledSavingMonthly = Math.min(rawLedSaving, monthlyBill * 0.3);
  const smartPlugSavingMonthly = useSmartPlug ? monthlyBill * 0.09 : 0;
  const solarSavingMonthly = useSolarPanel ? monthlyBill * 0.35 : 0;

  const uncappedMonthlySavings =
    ledSavingMonthly + smartPlugSavingMonthly + solarSavingMonthly;
  const monthlySavings = Math.min(uncappedMonthlySavings, monthlyBill * 0.72);
  const annualSavings = monthlySavings * 12;
  const projectedNewBill = Math.max(monthlyBill - monthlySavings, 0);
  const savingsPercentage = Math.round((monthlySavings / monthlyBill) * 100);

  const annualKwhSaved = annualSavings / PLN_TARIFF_PER_KWH;
  const annualCo2ReducedKg = Math.round(annualKwhSaved * CO2_KG_PER_KWH);
  const equivalentTrees = Math.max(1, Math.round(annualCo2ReducedKg / 21));

  return (
    <section id="kalkulator" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 mb-2">
              Kalkulator Simulasi · Estimasi Tagihan &amp; Emisi Karbon
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-950 tracking-tight text-balance">
              Hitung Potensi Penghematan Listrik Rumah Anda
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Geser parameter di bawah sesuai kondisi rumah tangga Anda untuk melihat proyeksi
              penghematan Rupiah bulanan, tahunan, serta penurunan emisi CO₂ secara real-time.
            </p>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Atur Ulang Simulasi</span>
          </button>
        </div>

        {/* Main 2-Column Interactive Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Panel: Controls */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-8">
              {/* Input 1: Tagihan Listrik Bulanan */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <label
                    htmlFor="slider-monthly-bill"
                    className="font-display text-sm sm:text-base font-bold text-emerald-950"
                  >
                    1. Rata-rata Tagihan Listrik Bulanan Saat Ini
                  </label>
                  <span className="font-mono tabular-nums text-lg sm:text-xl font-bold text-emerald-700">
                    {formatRupiah(monthlyBill)}
                  </span>
                </div>

                <input
                  id="slider-monthly-bill"
                  type="range"
                  min={200000}
                  max={5000000}
                  step={50000}
                  value={monthlyBill}
                  onChange={(e) =>
                    onChange({ ...state, monthlyBill: Number(e.target.value) })
                  }
                  className="eco-slider"
                />

                <div className="mt-2 flex items-center justify-between font-mono text-xs text-slate-500">
                  <span>Rp 200.000</span>
                  <span>Rp 2.500.000</span>
                  <span>Rp 5.000.000</span>
                </div>
              </div>

              {/* Input 2: Jumlah Lampu LED */}
              <div className="pt-6 border-t border-slate-200">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <label
                    htmlFor="slider-led-count"
                    className="font-display text-sm sm:text-base font-bold text-emerald-950"
                  >
                    2. Jumlah Lampu yang Diganti ke LED 9W
                  </label>
                  <span className="font-mono tabular-nums text-lg sm:text-xl font-bold text-emerald-700">
                    {ledCount} Lampu
                  </span>
                </div>

                <input
                  id="slider-led-count"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={ledCount}
                  onChange={(e) =>
                    onChange({ ...state, ledCount: Number(e.target.value) })
                  }
                  className="eco-slider"
                />

                <div className="mt-2 flex items-center justify-between font-mono text-xs text-slate-500">
                  <span>1 Lampu</span>
                  <span>15 Lampu</span>
                  <span>30 Lampu</span>
                </div>
              </div>

              {/* Input 3 & 4: Interactive Toggles */}
              <div className="pt-6 border-t border-slate-200 space-y-3.5">
                <p className="font-display text-sm sm:text-base font-bold text-emerald-950">
                  3. Tambahkan Perangkat Green Tech
                </p>

                {/* Toggle: Gunakan Smart Plug */}
                <label className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-600/40 transition-colors cursor-pointer">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 shrink-0">
                      <Zap className="w-4.5 h-4.5" />
                    </span>
                    <div>
                      <span className="block font-display text-sm font-bold text-emerald-950">
                        Gunakan Smart Plug
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        Memutus arus perangkat standby otomatis dan memantau beban daya (~9% hemat).
                      </span>
                    </div>
                  </div>

                  <input
                    type="checkbox"
                    checked={useSmartPlug}
                    onChange={(e) =>
                      onChange({ ...state, useSmartPlug: e.target.checked })
                    }
                    className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 accent-emerald-600 cursor-pointer shrink-0"
                  />
                </label>

                {/* Toggle: Pasang Panel Surya Atap */}
                <label className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-amber-500/50 transition-colors cursor-pointer">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-amber-50 text-amber-600 shrink-0">
                      <Sun className="w-4.5 h-4.5" />
                    </span>
                    <div>
                      <span className="block font-display text-sm font-bold text-emerald-950">
                        Pasang Panel Surya Atap
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">
                        Menyuplai kebutuhan listrik siang hari secara mandiri dari tenaga surya (~35% hemat).
                      </span>
                    </div>
                  </div>

                  <input
                    type="checkbox"
                    checked={useSolarPanel}
                    onChange={(e) =>
                      onChange({ ...state, useSolarPanel: e.target.checked })
                    }
                    className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 accent-emerald-600 cursor-pointer shrink-0"
                  />
                </label>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Basis perhitungan menggunakan tarif listrik nonsubsidi rata-rata Rp 1.445/kWh dan
              faktor emisi jaringan listrik 0,85 kg CO₂/kWh.
            </p>
          </div>

          {/* Right Panel: Real-Time Output Results */}
          <div className="lg:col-span-5 bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-emerald-200 tracking-wide">
                Hasil Simulasi Real-Time · Penurunan {savingsPercentage}%
              </p>

              {/* Primary Result: Monthly Savings */}
              <div className="mt-5 pb-6 border-b border-emerald-800">
                <p className="text-sm text-emerald-100">
                  Estimasi Penghematan per Bulan
                </p>
                <p className="mt-1.5 font-mono tabular-nums text-3xl sm:text-4xl font-bold text-amber-400 tracking-tight">
                  {formatRupiah(monthlySavings)}
                </p>
              </div>

              {/* Secondary Result: Annual Savings */}
              <div className="py-5 border-b border-emerald-800 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-sm text-emerald-100">
                    Estimasi Penghematan per Tahun
                  </p>
                  <p className="text-xs text-emerald-300/80 mt-0.5">
                    Akumulasi 12 bulan pemakaian rutin
                  </p>
                </div>
                <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-white text-right">
                  {formatRupiah(annualSavings)}
                </p>
              </div>

              {/* Tertiary Result: Carbon Emission Reduction */}
              <div className="py-5 border-b border-emerald-800">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm text-emerald-100">
                    Pengurangan Emisi Karbon
                  </p>
                  <p className="font-mono tabular-nums text-xl sm:text-2xl font-bold text-emerald-300 text-right">
                    {annualCo2ReducedKg.toLocaleString('id-ID')} kg CO₂/thn
                  </p>
                </div>
                <div className="mt-2.5 flex items-center gap-2 text-xs text-emerald-200">
                  <TreePine className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>
                    Setara serapan karbon sekitar{' '}
                    <strong className="font-mono text-white">{equivalentTrees} pohon dewasa</strong>{' '}
                    per tahun ({Math.round(annualKwhSaved).toLocaleString('id-ID')} kWh dihemat).
                  </span>
                </div>
              </div>
            </div>

            {/* Visual Before vs After Monthly Bill Comparison */}
            <div className="space-y-3.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-emerald-200">Tagihan Saat Ini</span>
                <span className="font-mono tabular-nums font-medium text-emerald-100">
                  {formatRupiah(monthlyBill)}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-emerald-950 overflow-hidden">
                <div className="h-full w-full rounded-full bg-emerald-500/45" />
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-semibold text-white">Estimasi Tagihan Baru</span>
                <span className="font-mono tabular-nums font-semibold text-amber-300">
                  {formatRupiah(projectedNewBill)}
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-emerald-950 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all duration-200"
                  style={{ width: `${Math.max(12, 100 - savingsPercentage)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
