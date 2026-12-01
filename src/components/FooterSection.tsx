import { useState, type FormEvent } from 'react';
import { CheckCircle2, Leaf, Mail, Zap } from 'lucide-react';

interface FooterSectionProps {
  onNavigate: (sectionId: string) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FooterSection({ onNavigate }: FooterSectionProps) {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setErrorMessage('Mohon masukkan alamat email Anda terlebih dahulu.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setErrorMessage('Format email belum valid. Contoh: nama@email.com');
      return;
    }

    setErrorMessage('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer className="bg-emerald-950 text-emerald-100">
      {/* Green Commitment & Weekly Tips Subscription Band */}
      <div className="border-b border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-amber-400 mb-2">
                Komitmen Hijau EcoDaya
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
                Dapatkan Tips Mingguan Hemat Energi Langsung di Kotak Masuk Anda
              </h2>
              <p className="mt-3 text-sm sm:text-base text-emerald-200/90 leading-relaxed max-w-xl">
                Satu panduan praktis setiap minggu seputar audit listrik rumah, perawatan AC
                efisien, dan pembaruan teknologi energi surya tanpa spam.
              </p>
            </div>

            <div className="lg:col-span-6">
              {submittedEmail ? (
                <div
                  role="status"
                  className="rounded-2xl bg-emerald-900/90 border border-emerald-700 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display text-base font-bold text-white">
                        Berhasil Berlangganan Tips Mingguan
                      </p>
                      <p className="mt-1 text-sm text-emerald-100">
                        Panduan hemat energi pertama akan dikirim ke{' '}
                        <span className="font-mono text-amber-300">{submittedEmail}</span>.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="text-xs font-semibold text-emerald-200 hover:text-white underline underline-offset-4 self-start sm:self-center whitespace-nowrap cursor-pointer"
                  >
                    Ubah email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Alamat email untuk Tips Mingguan Hemat Energi
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <Mail className="w-4.5 h-4.5 text-emerald-300/70 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="newsletter-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMessage) setErrorMessage('');
                        }}
                        placeholder="Masukkan alamat email Anda..."
                        aria-invalid={Boolean(errorMessage)}
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-emerald-900/80 border border-emerald-700 text-white placeholder:text-emerald-300/60 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                    >
                      Langganan Tips
                    </button>
                  </div>

                  {errorMessage ? (
                    <p role="alert" className="text-xs font-medium text-amber-300">
                      {errorMessage}
                    </p>
                  ) : (
                    <p className="text-xs text-emerald-300/75">
                      Gratis selamanya · Dapat berhenti berlangganan kapan saja.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-emerald-900">
          {/* Brand & Campaign Mission */}
          <div className="md:col-span-5">
            <a
              href="#beranda"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
              }}
              className="inline-flex items-center gap-2.5 text-white font-extrabold text-xl tracking-tight"
            >
              <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-600 text-white">
                <Leaf className="w-4.5 h-4.5 -translate-x-0.5" strokeWidth={2.25} />
                <Zap
                  className="w-3 h-3 text-amber-300 fill-amber-300 absolute bottom-1.5 right-1.5"
                  strokeWidth={2}
                />
              </span>
              <span className="font-display">EcoDaya</span>
            </a>

            <p className="mt-4 text-sm text-emerald-200/85 leading-relaxed max-w-sm">
              Inisiatif edukasi publik untuk mempercepat adopsi efisiensi listrik rumah tangga dan
              teknologi energi bersih di Indonesia menuju target Net Zero Emission.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-200/85">
              <li>
                <a
                  href="#edukasi"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('edukasi');
                  }}
                  className="hover:text-amber-300 transition-colors"
                >
                  Edukasi Hemat Listrik
                </a>
              </li>
              <li>
                <a
                  href="#energi-terbarukan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('energi-terbarukan');
                  }}
                  className="hover:text-amber-300 transition-colors"
                >
                  Manfaat Energi Terbarukan
                </a>
              </li>
              <li>
                <a
                  href="#produk"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('produk');
                  }}
                  className="hover:text-amber-300 transition-colors"
                >
                  Katalog Produk Hemat
                </a>
              </li>
              <li>
                <a
                  href="#kalkulator"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('kalkulator');
                  }}
                  className="hover:text-amber-300 transition-colors"
                >
                  Kalkulator Penghematan
                </a>
              </li>
            </ul>
          </div>

          {/* Campaign Information */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Informasi Kampanye
            </h3>
            <ul className="space-y-2.5 text-sm text-emerald-200/85">
              <li>Gerakan Efisiensi Energi Rumah Tangga Indonesia</li>
              <li>Standar Referensi: Label Hemat Energi Kementerian ESDM</li>
              <li>
                Kontak Kampanye:{' '}
                <a
                  href="mailto:zikra.firjatullah@gmail.com"
                  className="text-amber-300 hover:underline underline-offset-4"
                >
                  zikra.firjatullah@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-300/75">
          <p>© {new Date().getFullYear()} EcoDaya. Seluruh hak cipta dilindungi.</p>
          <p>Hemat Energi Hari Ini · Selamatkan Bumi Esok Hari</p>
        </div>
      </div>
    </footer>
  );
}
