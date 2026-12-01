import { useState } from 'react';
import { ArrowRight, Calculator, Sun } from 'lucide-react';
import { HERO_STATS } from '../data/ecoData';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const HERO_IMAGE_URL = '/src/assets/images/hero_eco_home_1796109240565.jpg';

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="beranda" className="bg-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-emerald-700 mb-4 flex items-center gap-2">
              <span>Kampanye Hemat Energi &amp; Green Tech</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-slate-500">Rumah Tangga Berkelanjutan</span>
            </p>

            <h1
              className="font-display font-extrabold text-emerald-950 tracking-tight text-balance leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.6rem)' }}
            >
              Hemat Energi Hari Ini, Selamatkan Bumi Esok Hari
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Beralih ke kebiasaan efisiensi listrik dan teknologi hijau bukan sekadar tren
              lingkungan. Mulai dari lampu LED hingga panel surya atap, setiap langkah cerdas
              di rumah Anda menurunkan tagihan bulanan sekaligus memangkas jejak karbon nasional.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('kalkulator')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 active:bg-amber-600 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <Calculator className="w-4.5 h-4.5" />
                <span>Hitung Penghematanmu</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('produk')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-emerald-900 bg-white border border-emerald-900/20 hover:bg-emerald-50 hover:border-emerald-700/40 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <span>Jelajahi Produk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Architectural Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
              {!imageError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Rumah modern tropis ramah lingkungan dengan panel surya terintegrasi di atap dan taman hijau"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-700 text-white text-center">
                  <Sun className="w-12 h-12 text-amber-400 mb-3" />
                  <p className="font-display font-semibold text-lg">Hunian Cerdas Energi Surya</p>
                  <p className="text-sm text-emerald-100/80 mt-1 max-w-xs">
                    Integrasi panel surya monokristalin dan efisiensi listrik rumah tangga tropis.
                  </p>
                </div>
              )}

              {/* Subtle bottom caption scrim for grounded context */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-950/80 via-emerald-950/35 to-transparent px-5 pt-10 pb-4">
                <p className="text-xs sm:text-sm font-medium text-white">
                  Hunian Tropis Berenergi Bersih · Panel Surya Atap &amp; Ventilasi Alami
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Impact Statistics Row Below Hero Split */}
        <div className="mt-12 lg:mt-16 rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="p-6 sm:p-7">
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-emerald-700 tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-1.5 font-display text-sm sm:text-base font-semibold text-emerald-950">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 leading-snug">
                  {stat.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
