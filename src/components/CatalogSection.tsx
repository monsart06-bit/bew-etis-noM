import React, { useState } from 'react';
import { ArrowRight, Search, X, Layers, Monitor, Gamepad2, FileSpreadsheet } from 'lucide-react';
import {
  ArchitectureType,
  CATALOG_ITEMS,
  CATEGORY_SHOWCASES,
  CatalogCategory,
  CatalogItem,
} from '../data/catalog';
import { ProductLogo } from './ProductLogo';

interface CatalogSectionProps {
  activeCategory: CatalogCategory | 'all';
  onCategoryChange: (cat: CatalogCategory | 'all') => void;
  onSelectItem: (item: CatalogItem) => void;
}

const CategoryFallbackIcon: React.FC<{ category: CatalogCategory }> = ({ category }) => {
  if (category === 'minecraft') return <Gamepad2 className="h-8 w-8 text-emerald-700" />;
  if (category === 'windows') return <Monitor className="h-8 w-8 text-[#005FB8]" />;
  return <FileSpreadsheet className="h-8 w-8 text-amber-700" />;
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onSelectItem,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [archFilter, setArchFilter] = useState<'all' | ArchitectureType>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const categories: { id: CatalogCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'Tout afficher' },
    { id: 'minecraft', label: 'Minecraft' },
    { id: 'windows', label: 'Windows (7 à 11)' },
    { id: 'office', label: 'Microsoft Office' },
  ];

  const archOptions: { id: 'all' | ArchitectureType; label: string }[] = [
    { id: 'all', label: 'Toutes architectures' },
    { id: 'x64', label: '64 bits (x64)' },
    { id: 'x86', label: '32 bits (x86)' },
    { id: 'ARM64', label: 'ARM64' },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = CATALOG_ITEMS.filter((item) => {
    if (activeCategory !== 'all' && item.category !== activeCategory) return false;

    if (archFilter !== 'all') {
      const hasArch = item.editions.some((ed) =>
        ed.variants.some((v) => v.arch === archFilter)
      );
      if (!hasArch) return false;
    }

    if (normalizedQuery) {
      const haystack = `${item.name} ${item.version} ${item.summary} ${item.publisher}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    }

    return true;
  });

  const handleResetFilters = () => {
    onCategoryChange('all');
    setArchFilter('all');
    setSearchQuery('');
  };

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-heading"
      className="mx-auto max-w-6xl px-6 py-16 lg:py-20"
    >
      {/* 3 Category Showcase Cards */}
      <div className="mb-14">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold tracking-wide text-[#005FB8]">
            Collections principales
          </p>
          <h2 id="catalogue-heading" className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
            Minecraft, systèmes Windows et suites Office
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CATEGORY_SHOWCASES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const imgFailed = failedImages[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onCategoryChange(cat.id);
                  const listEl = document.getElementById('liste-paquets');
                  if (listEl) listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className={`group text-left rounded-2xl border bg-white overflow-hidden transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                  isActive ? 'border-[#005FB8] shadow-sm' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  {!imgFailed ? (
                    <img
                      src={cat.image}
                      alt={cat.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cat.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
                      <CategoryFallbackIcon category={cat.id} />
                      <span className="text-xs font-semibold text-slate-700">{cat.title}</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{cat.countLabel}</span>
                    <span className="font-medium text-[#005FB8] inline-flex items-center gap-1">
                      Filtrer <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <ProductLogo
                      productId={
                        cat.id === 'minecraft'
                          ? 'minecraft-java'
                          : cat.id === 'windows'
                          ? 'windows-11'
                          : 'office-2024'
                      }
                      size="sm"
                    />
                    <h3 className="text-base font-semibold text-slate-900">{cat.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {cat.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Workspace Filter Bar */}
      <div
        id="liste-paquets"
        className="scroll-mt-24 flex flex-col gap-4 border-y border-slate-200 py-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrer par catégorie"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                aria-label="Rechercher un logiciel ou une version"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher Windows 7, Java, Office..."
                className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-8 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#005FB8] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              aria-label="Filtrer par architecture"
              value={archFilter}
              onChange={(e) => setArchFilter(e.target.value as 'all' | ArchitectureType)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#005FB8] focus:outline-none"
            >
              {archOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="tabular-nums">
            {filteredItems.length} résultat{filteredItems.length > 1 ? 's' : ''} affiché
            {filteredItems.length > 1 ? 's' : ''}
          </span>
          {(activeCategory !== 'all' || archFilter !== 'all' || searchQuery) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-medium text-[#005FB8] hover:underline cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <Layers className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 text-base font-semibold text-slate-900">
            Aucun paquet ne correspond à vos critères
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Essayez d’effacer le filtre d’architecture ou d’élargir votre recherche.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 inline-flex items-center rounded-lg bg-[#005FB8] px-4 py-2 text-sm font-medium text-white hover:bg-[#004E98] transition-colors cursor-pointer"
          >
            Afficher tout le catalogue
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const firstVariant = item.editions[0].variants[0];
            const archList = Array.from(
              new Set(item.editions.flatMap((ed) => ed.variants.map((v) => v.arch)))
            ).join(' / ');

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <ProductLogo productId={item.id} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="font-medium text-slate-700">{item.publisher}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.releaseYear}</span>
                        {item.isLegacy && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-700 font-medium">Archive</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-slate-900 leading-snug">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-slate-500 truncate">
                        {item.version}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>{archList}</span>
                    <span className="font-mono font-medium text-slate-700 tabular-nums">
                      {firstVariant.fileSize}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-[#005FB8] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-blue-700"
                  >
                    <span>Configurer &amp; Télécharger</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
