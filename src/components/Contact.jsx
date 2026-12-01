import { useState, useEffect } from 'react';
import { Mail, MapPin, Send, ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const LinkedinIcon = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <h2 className="section-title text-primary mb-4 flex items-center justify-center gap-3">
            <Send className="text-accent" size={32} />
            {t.contact.title}
          </h2>
          <p className="text-text-secondary">{t.contact.subtitle}</p>
        </div>

        <div className="bento-card max-w-2xl mx-auto">
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-[var(--surface-low)] rounded-2xl border border-card-border hover:border-accent transition-colors">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-text-secondary font-medium">{t.contact.emailLabel}</p>
                <a href="mailto:qdang1042@gmail.com" className="text-primary font-medium hover:text-accent transition-colors break-all">
                  qdang1042@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-[var(--surface-low)] rounded-2xl border border-card-border hover:border-accent transition-colors">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <LinkedinIcon size={24} />
              </div>
              <div>
                <p className="text-sm text-text-secondary font-medium">{t.contact.linkedinLabel}</p>
                <a
                  href="https://www.linkedin.com/in/%C4%91%E1%BA%B7ng-th%E1%BB%8B-di%E1%BB%85m-qu%E1%BB%B3nh-b49688351/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:text-accent transition-colors break-all"
                >
                  Đặng Thị Diễm Quỳnh
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-[var(--surface-low)] rounded-2xl border border-card-border hover:border-accent transition-colors">
              <div className="w-12 h-12 rounded-full bg-[color-mix(in_srgb,var(--secondary)_14%,transparent)] flex items-center justify-center text-[var(--secondary)]">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-text-secondary font-medium">{t.contact.locationLabel}</p>
                <p className="text-primary font-medium">{t.contact.locationValue}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="p-3.5 rounded-full bg-accent text-[var(--on-accent)] shadow-lg shadow-accent/30 hover:bg-[var(--accent-hover)] hover:scale-110 transition-all duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  );
}
