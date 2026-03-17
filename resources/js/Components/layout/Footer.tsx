import { Link, usePage } from "@inertiajs/react";

const Footer = () => {
  const { globalContactSetting } = usePage().props as any;
  const hoursWeekday = globalContactSetting?.open_hours_weekday || "07:00 - 22:00";
  const hoursWeekend = globalContactSetting?.open_hours_weekend || "08:00 - 23:00";
  return (
    <footer className="w-full bg-card border-t border-border">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/logo.png" alt="De Raden" className="w-10 h-10 object-contain" loading="lazy" decoding="async" />
              <h3 className="font-serif text-2xl font-semibold text-foreground">
                De Raden
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-xs">
              Pengalaman kopi premium dengan biji pilihan dari seluruh nusantara.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Navigasi
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/kontak"
                  className="text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-sans text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Jam Operasional
            </h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Senin - Jumat: {hoursWeekday}</li>
              <li>Sabtu - Minggu: {hoursWeekend}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © 2026 De Raden. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
