import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Cpu, Eye, Lightbulb, Sun, X } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  formatRupiah,
  type EcoProduct,
  type ProductCategory,
} from '../data/ecoData';

interface ProductCatalogSectionProps {
  onSimulateProduct: (preset: EcoProduct['calculatorPreset']) => void;
}

function ProductFallbackIcon({ category }: { category: EcoProduct['category'] }) {
  switch (category) {
    case 'Pencahayaan':
      return <Lightbulb className="w-10 h-10 text-emerald-700" />;
    case 'Smart Home':
      return <Cpu className="w-10 h-10 text-emerald-700" />;
    case 'Solar Kit':
      return <Sun className="w-10 h-10 text-amber-500" />;
  }
}

export function ProductCatalogSection({ onSimulateProduct }: ProductCatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Semua');
  const [activeProduct, setActiveProduct] = useState<EcoProduct | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProducts =
    selectedCategory === 'Semua'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  // Close modal on Escape key & lock body scroll while open
  useEffect(() => {
    if (!activeProduct) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProduct(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProduct]);

  const handleImageError = (productId: string) => {
    setFailedImages((prev) => ({ ...prev, [productId]: true }));
  };

  return (
    <section
      id="produk"
      className="bg-slate-50 border-t border-slate-200/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-700 mb-2">
              Katalog Teknologi Hijau · Kurasi Efisiensi Rumah Tangga
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-950 tracking-tight text-balance">
              Produk Hemat Energi Pilihan
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Perangkat terkurasi dengan konsumsi daya rendah, pemantauan konsumsi pintar, dan
              sumber tenaga surya siap pakai untuk rumah modern.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter kategori produk"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl self-start lg:self-auto"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                    isActive
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 hover:text-emerald-900 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const hasImageFailed = Boolean(failedImages[product.id]);

            return (
              <article
                key={product.id}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-emerald-600/45 hover:shadow-md"
              >
                <div>
                  {/* 4:3 Product Image Container */}
                  <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                    {!hasImageFailed ? (
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(product.id)}
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-emerald-50 to-slate-100 text-center">
                        <ProductFallbackIcon category={product.category} />
                        <p className="mt-2 text-xs font-semibold text-emerald-950">
                          {product.name}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5">
                    {/* Unboxed Clean Metadata Line */}
                    <p className="text-xs font-medium text-emerald-700">
                      {product.category} <span aria-hidden="true" className="text-slate-300">·</span>{' '}
                      <span className="font-mono">{product.efficiencyRating}</span>
                    </p>

                    <h3 className="mt-2 font-display text-lg font-bold text-emerald-950 leading-snug">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    {/* Specs & Monthly Savings */}
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Spesifikasi Daya</span>
                        <span className="font-mono font-medium text-slate-800 text-right">
                          {product.wattSpec}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-500">Estimasi Hemat</span>
                        <span className="font-mono tabular-nums font-semibold text-emerald-700 text-right">
                          {formatRupiah(product.monthlySavingRp)}/bln
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Price & Detail Trigger */}
                <div className="px-5 pb-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-slate-500">Harga</p>
                    <p className="font-mono tabular-nums text-base sm:text-lg font-bold text-emerald-950">
                      {formatRupiah(product.priceRp)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-600 hover:text-white border border-emerald-200 hover:border-emerald-600 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Lihat Detail</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Detail Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-emerald-950/60 backdrop-blur-xs"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-sm border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-emerald-700">
                  {activeProduct.category} · {activeProduct.efficiencyRating}
                </p>
                <h3
                  id="product-modal-title"
                  className="font-display text-xl font-bold text-emerald-950"
                >
                  {activeProduct.name}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Tutup detail produk"
                onClick={() => setActiveProduct(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-emerald-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Product Visual */}
                <div className="md:col-span-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3]">
                  {!failedImages[activeProduct.id] ? (
                    <img
                      src={activeProduct.imageUrl}
                      alt={activeProduct.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(activeProduct.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-emerald-50">
                      <ProductFallbackIcon category={activeProduct.category} />
                    </div>
                  )}
                </div>

                {/* Product Summary & Price */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeProduct.fullDescription}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <div>
                      <p className="text-xs text-slate-500">Harga Rekomendasi</p>
                      <p className="mt-1 font-mono tabular-nums text-xl font-bold text-emerald-950">
                        {formatRupiah(activeProduct.priceRp)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Estimasi Hemat / Bulan</p>
                      <p className="mt-1 font-mono tabular-nums text-xl font-bold text-emerald-700">
                        {formatRupiah(activeProduct.monthlySavingRp)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-500">
                    Perkiraan balik modal sekitar{' '}
                    <span className="font-mono font-semibold text-emerald-800">
                      {Math.max(1, Math.round(activeProduct.priceRp / activeProduct.monthlySavingRp))}{' '}
                      bulan
                    </span>{' '}
                    pemakaian rutin rumah tangga.
                  </p>
                </div>
              </div>

              {/* Technical Specifications Table */}
              <div>
                <h4 className="font-display text-base font-bold text-emerald-950 mb-3">
                  Spesifikasi Teknis
                </h4>
                <div className="rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-200">
                  {activeProduct.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 py-3 text-sm bg-white even:bg-slate-50/60"
                    >
                      <span className="sm:col-span-5 text-slate-500 font-medium">
                        {spec.label}
                      </span>
                      <span className="sm:col-span-7 font-mono text-slate-900 font-medium">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Highlights */}
              <div>
                <h4 className="font-display text-base font-bold text-emerald-950 mb-3">
                  Keunggulan Utama
                </h4>
                <ul className="space-y-2.5">
                  {activeProduct.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const preset = activeProduct.calculatorPreset;
                    setActiveProduct(null);
                    onSimulateProduct(preset);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-xl transition-colors cursor-pointer"
                >
                  <span>Simulasikan di Kalkulator</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
