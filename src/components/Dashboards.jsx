import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Maximize2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import Pagination from './Pagination';

// 4 trang dashboard tương ứng với 4 mục trong translations.js
const images = [
  '/dashboards/sales-overview.png',
  '/dashboards/product-performance.png',
  '/dashboards/customer-analysis.png',
  '/dashboards/territory-analysis.png',
];

export default function Dashboards() {
  const { t } = useLanguage();
  const items = t.dashboards.items;

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  const itemsWithIndex = items.map((item, idx) => ({ ...item, originalIndex: idx }));
  const paginatedItems = itemsWithIndex.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="dashboards" className="py-24 bg-[var(--surface-low)]/40">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="mb-12">
          <h2 className="section-title text-primary mb-4 flex items-center gap-3">
            <LayoutDashboard className="text-accent" size={32} />
            {t.dashboards.title}
          </h2>
          <p className="text-text-secondary max-w-2xl">{t.dashboards.subtitle}</p>
          <div className="section-bar mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {paginatedItems.map((item, idx) => {
              const imagePath = images[item.originalIndex];
              return (
                <motion.div
                  key={item.originalIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="bento-card !p-0 overflow-hidden flex flex-col"
                >
                  {/* Dashboard image */}
                  <a
                    href={item.url || imagePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block border-b border-card-border group"
                  >
                    <img
                      src={imagePath}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-auto"
                    />
                    <span className="absolute top-3 right-3 text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-sm">
                      Page {item.originalIndex + 1} / 4
                    </span>
                    <span className="absolute bottom-3 right-3 flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-accent text-[var(--on-accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={13} /> View GitHub
                    </span>
                  </a>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-accent text-xs font-bold tracking-widest uppercase font-mono mb-1">{item.company}</p>
                    <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                    <p className="text-sm text-text-secondary leading-relaxed mb-3 flex-1">{item.desc}</p>
                    <p className="text-[11px] italic text-text-secondary/80 mb-4">{t.dashboards.pageNote}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-md text-xs font-medium border border-card-border bg-bg text-text-secondary">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {items.length > 0 && (
          <Pagination
            totalItems={items.length}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            setItemsPerPage={setItemsPerPage}
            setCurrentPage={setCurrentPage}
          />
        )}
      </div>
    </section>
  );
}
