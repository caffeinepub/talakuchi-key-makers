import { useState } from "react";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-offwhite font-sans">
      {/* ===== NAVBAR ===== */}
      <header className="sticky top-0 z-50 w-full bg-white border-b border-steel-border shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#hero"
              className="flex items-center gap-1.5 text-xl font-bold text-steel-dark tracking-tight hover:text-steel transition-colors"
              data-ocid="nav.link"
            >
              Talakuchi&nbsp;🗝️
            </a>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-8"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-steel-muted hover:text-gold-dark transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <a
                href="tel:+919950499100"
                className="hidden sm:inline-flex items-center gap-1.5 bg-gold text-steel-dark text-sm font-semibold px-4 py-2 rounded-lg hover:bg-gold-dark transition-colors shadow-xs"
                data-ocid="nav.primary_button"
              >
                📞 Call Now
              </a>

              {/* Hamburger */}
              <button
                type="button"
                className="md:hidden p-2 rounded-md text-steel-light hover:bg-steel-border transition-colors"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle menu"
                data-ocid="nav.toggle"
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-steel-border px-4 pb-4">
            <nav
              className="flex flex-col gap-1 pt-3"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-2 px-3 text-sm font-medium text-steel-light hover:text-gold-dark hover:bg-offwhite rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+919950499100"
                className="mt-2 flex items-center gap-1.5 bg-gold text-steel-dark text-sm font-semibold px-4 py-2.5 rounded-lg hover:bg-gold-dark transition-colors text-center justify-center"
                onClick={() => setMobileMenuOpen(false)}
                data-ocid="nav.primary_button"
              >
                📞 Call Now
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* ===== HERO SECTION ===== */}
        <section
          id="hero"
          className="bg-white pt-16 pb-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text + CTAs */}
              <div>
                <div className="inline-flex items-center gap-2 bg-gold/10 text-gold-dark text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-gold/30">
                  <span>⭐</span> Chittorgarh&apos;s Trusted Locksmith
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-steel-dark leading-tight tracking-tight mb-5">
                  Talakuchi — <span className="text-gold-dark">Expert</span> Key
                  Makers
                </h1>
                <p className="text-base sm:text-lg text-steel-muted leading-relaxed mb-8 max-w-xl">
                  We specialize in crafting New Style &amp; Fancy Bike Keys,
                  plus all your emergency locksmith needs. Fast, reliable, and
                  secure.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://wa.me/919950499100"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-gold text-steel-dark font-semibold px-6 py-3 rounded-lg hover:bg-gold-dark transition-colors shadow-gold text-sm"
                    data-ocid="hero.primary_button"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    Message on WhatsApp
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center gap-2 border-2 border-steel text-steel font-semibold px-6 py-3 rounded-lg hover:bg-steel/5 transition-colors text-sm"
                    data-ocid="hero.secondary_button"
                  >
                    View Services
                    <svg
                      aria-hidden="true"
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </a>
                </div>

                {/* Trust badges */}
                <div className="mt-10 flex flex-wrap gap-6 text-sm text-steel-muted">
                  <div className="flex items-center gap-1.5">
                    <span className="text-gold text-base">✓</span> Fast Service
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-gold text-base">✓</span> Honest
                    Pricing
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-gold text-base">✓</span> 7 Days a Week
                  </div>
                </div>
              </div>

              {/* Right: Decorative Visual */}
              <div className="hidden lg:flex justify-center">
                <div className="relative w-full max-w-sm">
                  {/* Main Card */}
                  <div className="bg-gradient-to-br from-steel-dark to-steel rounded-2xl p-8 shadow-xl border border-steel/10">
                    {/* Floating key emoji */}
                    <div className="flex justify-center mb-6">
                      <div className="animate-float text-7xl">🗝️</div>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="bg-white/10 rounded-xl p-3 text-center">
                        <div className="text-2xl mb-1">🔑</div>
                        <div className="text-white/70 text-xs font-medium">
                          Bike Keys
                        </div>
                      </div>
                      <div className="bg-gold/20 border border-gold/40 rounded-xl p-3 text-center">
                        <div className="text-2xl mb-1">🏍️</div>
                        <div className="text-gold text-xs font-medium">
                          Fancy
                        </div>
                      </div>
                      <div className="bg-white/10 rounded-xl p-3 text-center">
                        <div className="text-2xl mb-1">🔐</div>
                        <div className="text-white/70 text-xs font-medium">
                          Secure
                        </div>
                      </div>
                    </div>
                    <div className="bg-gold rounded-xl px-4 py-3 text-center">
                      <p className="text-steel-dark font-bold text-sm">
                        📞 +91-99504 99100
                      </p>
                      <p className="text-steel-dark/70 text-xs mt-0.5">
                        Call for Emergencies
                      </p>
                    </div>
                  </div>

                  {/* Floating badge */}
                  <div className="absolute -top-4 -right-4 bg-gold rounded-2xl px-4 py-2 shadow-gold border border-gold-dark animate-pulse-gold">
                    <p className="text-steel-dark font-bold text-xs">
                      Open 7 Days
                    </p>
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-2 shadow-card border border-steel-border">
                    <p className="text-steel-dark font-semibold text-xs">
                      📍 Pawta Chowk, Chittorgarh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SERVICES SECTION ===== */}
        <section
          id="services"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-offwhite"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-steel-dark mb-3">
                Our Services
              </h2>
              <p className="text-steel-muted text-base max-w-md mx-auto">
                Precision craftsmanship and trusted security solutions for your
                home, shop, and ride.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1 - Featured */}
              <div
                className="bg-gold-pale border-2 border-gold rounded-2xl p-6 shadow-gold relative overflow-hidden"
                data-ocid="services.item.1"
              >
                <div className="absolute top-3 right-3 bg-gold text-steel-dark text-xs font-bold px-2.5 py-1 rounded-full">
                  Most Popular
                </div>
                <div className="text-4xl mb-4">🏍️</div>
                <h3 className="text-xl font-bold text-steel-dark mb-2">
                  Fancy Bike Keys
                </h3>
                <p className="text-steel-muted text-sm leading-relaxed">
                  Upgrade your ride with our new style, trendy, and flip-keys
                  for all bike models.
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-gold-dark text-xs font-semibold">
                  <svg
                    aria-hidden="true"
                    className="w-3.5 h-3.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  All bike models supported
                </div>
              </div>

              {/* Card 2 */}
              <div
                className="bg-card border border-steel-border rounded-2xl p-6 shadow-card hover:shadow-md transition-shadow"
                data-ocid="services.item.2"
              >
                <div className="text-4xl mb-4">🏠</div>
                <h3 className="text-xl font-bold text-steel-dark mb-2">
                  Home &amp; Shop Keys
                </h3>
                <p className="text-steel-muted text-sm leading-relaxed">
                  Quick duplication and master key making for padlocks, doors,
                  and shutters.
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-steel-muted text-xs font-semibold">
                  <svg
                    aria-hidden="true"
                    className="w-3.5 h-3.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Duplicate &amp; Master keys
                </div>
              </div>

              {/* Card 3 */}
              <div
                className="bg-card border border-steel-border rounded-2xl p-6 shadow-card hover:shadow-md transition-shadow"
                data-ocid="services.item.3"
              >
                <div className="text-4xl mb-4">🔓</div>
                <h3 className="text-xl font-bold text-steel-dark mb-2">
                  Emergency Lockouts
                </h3>
                <p className="text-steel-muted text-sm leading-relaxed">
                  Lost your key? We provide safe and fast lock-opening services.
                </p>
                <div className="mt-4 flex items-center gap-1.5 text-steel-muted text-xs font-semibold">
                  <svg
                    aria-hidden="true"
                    className="w-3.5 h-3.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Fast &amp; safe response
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ABOUT / TRUST SECTION ===== */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-steel-dark">
                  Meet Your Local Expert
                </h2>
              </div>

              <div className="bg-offwhite rounded-2xl border border-steel-border p-8 shadow-card relative overflow-hidden">
                {/* Gold accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold-dark rounded-t-2xl" />

                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-steel-dark to-steel flex items-center justify-center text-3xl shadow-md">
                      👨‍🔧
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <h3 className="text-lg font-bold text-steel-dark">
                        Vishal Prajapat
                      </h3>
                      <span className="bg-gold/15 text-gold-dark text-xs font-semibold px-2.5 py-1 rounded-full border border-gold/30">
                        Master Locksmith
                      </span>
                    </div>
                    <p className="text-steel-muted leading-relaxed text-sm sm:text-base">
                      Run by{" "}
                      <span className="font-semibold text-steel-dark">
                        Vishal Prajapat
                      </span>
                      , Talakuchi has been securing the homes and rides of
                      Chittorgarh. We believe in precision, quality hardware,
                      and honest pricing. When you&apos;re locked out,{" "}
                      <span className="font-semibold text-steel-dark">
                        Vishal Bhai is just a call away!
                      </span>
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <div className="flex items-center gap-1.5 bg-white border border-steel-border rounded-lg px-3 py-2 text-xs font-medium text-steel-light shadow-xs">
                        <span>🔧</span> Precision Craftsmanship
                      </div>
                      <div className="flex items-center gap-1.5 bg-white border border-steel-border rounded-lg px-3 py-2 text-xs font-medium text-steel-light shadow-xs">
                        <span>💎</span> Quality Hardware
                      </div>
                      <div className="flex items-center gap-1.5 bg-white border border-steel-border rounded-lg px-3 py-2 text-xs font-medium text-steel-light shadow-xs">
                        <span>🤝</span> Honest Pricing
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CONTACT SECTION ===== */}
        <section
          id="contact"
          className="py-20 px-4 sm:px-6 lg:px-8 bg-offwhite"
        >
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-steel-dark">
                Visit Our Shop
              </h2>
              <p className="text-steel-muted mt-2 text-sm">
                We&apos;re open every day — ready to help!
              </p>
            </div>

            <div className="max-w-xl mx-auto bg-white rounded-2xl border border-steel-border p-8 shadow-card">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-lg flex-shrink-0">
                    📍
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-steel-muted uppercase tracking-wider mb-0.5">
                      Address
                    </p>
                    <p className="text-steel-dark font-medium">
                      Pawta Chowk, Chittorgarh, Rajasthan
                    </p>
                  </div>
                </div>

                <div className="border-t border-steel-border" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-lg flex-shrink-0">
                    📞
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-steel-muted uppercase tracking-wider mb-0.5">
                      Phone
                    </p>
                    <a
                      href="tel:+919950499100"
                      className="text-steel-dark font-medium hover:text-gold-dark transition-colors"
                      data-ocid="contact.link"
                    >
                      +91-99504 99100
                    </a>
                  </div>
                </div>

                <div className="border-t border-steel-border" />

                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{
                      backgroundColor: "rgba(37,211,102,0.1)",
                      border: "1px solid rgba(37,211,102,0.3)",
                    }}
                  >
                    💬
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-steel-muted uppercase tracking-wider mb-0.5">
                      WhatsApp
                    </p>
                    <a
                      href="https://wa.me/919950499100"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:opacity-80 transition-opacity"
                      style={{ color: "#25D366" }}
                      data-ocid="contact.link"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="border-t border-steel-border" />

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-lg flex-shrink-0">
                    🕐
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-steel-muted uppercase tracking-wider mb-0.5">
                      Hours
                    </p>
                    <p className="text-steel-dark font-medium">
                      Open 7 Days a Week
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA inside contact card */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href="https://wa.me/919950499100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-gold text-steel-dark font-semibold px-5 py-3 rounded-lg hover:bg-gold-dark transition-colors text-sm shadow-gold"
                  data-ocid="contact.primary_button"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Message on WhatsApp
                </a>
                <a
                  href="tel:+919950499100"
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-steel text-steel font-semibold px-5 py-3 rounded-lg hover:bg-steel/5 transition-colors text-sm"
                  data-ocid="contact.secondary_button"
                >
                  📞 Call Now
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="bg-steel-dark border-t border-white/10 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-white/50 text-xs mb-1">
            © {new Date().getFullYear()} Talakuchi Key Makers. All rights
            reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with <span className="text-red-400">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/50 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* ===== FLOATING WHATSAPP FAB ===== */}
      <a
        href="https://wa.me/919950499100"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-fab hover:scale-110 active:scale-95 transition-transform"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Chat on WhatsApp"
        data-ocid="whatsapp.button"
      >
        <WhatsAppIcon className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.121 1.532 5.855L0 24l6.335-1.654A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.652-.518-5.162-1.42l-.37-.22-3.763.982.999-3.668-.24-.378A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

export default App;
