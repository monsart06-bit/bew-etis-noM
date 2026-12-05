import React from 'react';
import { CatalogCategory } from '../data/catalog';

interface NavbarProps {
  onSelectCategory: (cat: CatalogCategory | 'all') => void;
  onQuickDownload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectCategory, onQuickDownload }) => {
  const handleCategoryNav = (e: React.MouseEvent<HTMLAnchorElement>, cat: CatalogCategory) => {
    e.preventDefault();
    onSelectCategory(cat);
    const el = document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          LogiBase
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#catalogue"
            onClick={(e) => handleCategoryNav(e, 'minecraft')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Minecraft
          </a>
          <a
            href="#catalogue"
            onClick={(e) => handleCategoryNav(e, 'windows')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Windows
          </a>
          <a
            href="#catalogue"
            onClick={(e) => handleCategoryNav(e, 'office')}
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Office
          </a>
          <a
            href="#verificateur"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Vérificateur
          </a>
          <a
            href="#guides"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            Guides
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onQuickDownload}
            className="px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#005FB8] rounded-lg hover:bg-[#004E98] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Téléchargement rapide
          </button>
        </div>
      </div>
    </header>
  );
};
