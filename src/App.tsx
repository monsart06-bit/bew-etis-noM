import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { CATALOG_ITEMS, CatalogCategory, CatalogItem } from './data/catalog';
import { Navbar } from './components/Navbar';
import { CatalogSection } from './components/CatalogSection';
import { DownloadDrawer } from './components/DownloadDrawer';
import { Sha256Verifier } from './components/Sha256Verifier';
import { GuidesAndMatrix } from './components/GuidesAndMatrix';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [verifierHash, setVerifierHash] = useState('');
  const [verifierFileName, setVerifierFileName] = useState('Win11_24H2_French_x64.iso');

  const handleQuickDownload = () => {
    // Open Windows 11 or first filtered item directly for rapid configuration
    const candidate =
      activeCategory === 'all'
        ? CATALOG_ITEMS[0]
        : CATALOG_ITEMS.find((i) => i.category === activeCategory) ?? CATALOG_ITEMS[0];
    setSelectedItem(candidate);
  };

  const handleSendToVerifier = (sha256: string, fileName: string) => {
    setVerifierHash(sha256);
    setVerifierFileName(fileName);
    setSelectedItem(null);
    const el = document.getElementById('verificateur');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onQuickDownload={handleQuickDownload}
      />

      <main className="flex-1">
        {/* Hero Split Section */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wide text-[#005FB8]">
                  Distribution vérifiée · Minecraft · Windows · Office
                </p>
                <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-slate-900 leading-[1.15]">
                  Téléchargez Minecraft, vos ISO Windows et Microsoft Office au même endroit.
                </h1>
                <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
                  Accédez aux installateurs officiels de Minecraft Java et Bedrock, aux images système de Windows 7 à Windows 11 ainsi qu’aux suites Office 2016 à Microsoft 365 avec contrôle SHA-256 intégré.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#catalogue"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#005FB8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#004E98] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span>Explorer le catalogue</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#verificateur"
                    className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                  >
                    Vérifier une empreinte SHA-256
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-full min-h-[260px] lg:min-h-[360px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                  {!heroImgFailed ? (
                    <img
                      src="/src/assets/images/hero_software_workspace_1796491798847.jpg"
                      alt="Poste de travail minimaliste avec écran haute définition et clé USB d'installation"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                      <p className="font-display text-lg font-semibold text-slate-700">
                        LogiBase — Catalogue système &amp; bureautique
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Full-width 4-column summary strip below hero split */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-slate-200 pt-8">
              <div>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">13 paquets</p>
                <p className="mt-1 text-xs text-slate-600">
                  Routes officielles Minecraft, Windows et Office
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">5 Windows</p>
                <p className="mt-1 text-xs text-slate-600">
                  Windows 11, 10, 8.1, 8.0 et 7 SP1 (x64 &amp; x86)
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">2 éditions</p>
                <p className="mt-1 text-xs text-slate-600">
                  Minecraft Java Edition, Bedrock &amp; Launcher unifié
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900 tabular-nums">SHA-256 + ODT</p>
                <p className="mt-1 text-xs text-slate-600">
                  Vérificateur local Web Crypto et générateur XML Office
                </p>
              </div>
            </div>
          </div>
        </section>

        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectItem={(item) => setSelectedItem(item)}
        />

        <Sha256Verifier
          expectedHash={verifierHash}
          targetFileName={verifierFileName}
          onChangeExpectedHash={setVerifierHash}
        />

        <GuidesAndMatrix />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-slate-900">LogiBase</p>
            <p className="mt-1 text-xs text-slate-500 max-w-xl">
              Portail d’indexation technique vers les distributeurs officiels Mojang Studios et Microsoft Corporation. Aucun fichier modifié ou contournement de licence n’est hébergé.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-600">
            <a href="#catalogue" className="hover:text-slate-900 whitespace-nowrap">
              Catalogue
            </a>
            <a href="#verificateur" className="hover:text-slate-900 whitespace-nowrap">
              Vérificateur SHA-256
            </a>
            <a href="#guides" className="hover:text-slate-900 whitespace-nowrap">
              Guides &amp; Matrices
            </a>
          </div>
        </div>
      </footer>

      <DownloadDrawer
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onSendToVerifier={handleSendToVerifier}
      />
    </div>
  );
}
