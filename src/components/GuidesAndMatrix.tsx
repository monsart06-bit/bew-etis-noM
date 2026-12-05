import React, { useState } from 'react';
import { MINECRAFT_COMPARISON, WINDOWS_MATRIX } from '../data/catalog';
import { ProductLogo } from './ProductLogo';

type GuideTab = 'usb' | 'windows-matrix' | 'minecraft-diff' | 'office-odt';

export const GuidesAndMatrix: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GuideTab>('windows-matrix');

  const tabs: { id: GuideTab; label: string }[] = [
    { id: 'windows-matrix', label: 'Comparatif Windows 7 à 11' },
    { id: 'minecraft-diff', label: 'Minecraft Java vs Bedrock' },
    { id: 'usb', label: 'Créer une clé USB bootable' },
    { id: 'office-odt', label: 'Déployer Office via ODT' },
  ];

  return (
    <section
      id="guides"
      aria-labelledby="guides-heading"
      className="border-t border-slate-200 bg-slate-50 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#005FB8]">
              Documentation & Compatibilité
            </p>
            <h2 id="guides-heading" className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
              Matrices techniques et guides d’installation
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Guides techniques"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          {activeTab === 'windows-matrix' && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Tableau comparatif des versions Windows
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Vérifiez l’architecture matérielle et le mode de démarrage requis (UEFI ou BIOS) avant de choisir votre image ISO.
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="pb-3 pr-4">Système</th>
                      <th className="pb-3 pr-4">Version / Build</th>
                      <th className="pb-3 pr-4">Architectures</th>
                      <th className="pb-3 pr-4">RAM min.</th>
                      <th className="pb-3 pr-4">Amorçage requis</th>
                      <th className="pb-3">Cycle de vie</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {WINDOWS_MATRIX.map((row) => {
                      const logoId =
                        row.name === 'Windows 11'
                          ? 'windows-11'
                          : row.name === 'Windows 10'
                          ? 'windows-10'
                          : row.name === 'Windows 8.1'
                          ? 'windows-8-1'
                          : row.name === 'Windows 8.0'
                          ? 'windows-8-0'
                          : 'windows-7';
                      return (
                        <tr key={row.name} className="hover:bg-slate-50/80">
                          <td className="py-3.5 pr-4 font-semibold text-slate-900">
                            <div className="flex items-center gap-3">
                              <ProductLogo productId={logoId} size="sm" />
                              <span>{row.name}</span>
                            </div>
                          </td>
                          <td className="py-3.5 pr-4 font-mono text-xs text-slate-700 tabular-nums">
                            {row.build}
                          </td>
                          <td className="py-3.5 pr-4 font-mono text-xs text-slate-700">
                            {row.arch}
                          </td>
                          <td className="py-3.5 pr-4 text-slate-700 tabular-nums">{row.ramMin}</td>
                          <td className="py-3.5 pr-4 text-slate-700">{row.bios}</td>
                          <td className="py-3.5 text-xs font-medium text-slate-600">{row.status}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'minecraft-diff' && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Minecraft : Java Edition vs Bedrock Edition
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Les deux éditions PC sont désormais fournies ensemble dans le pack PC officiel, mais répondent à des usages distincts.
              </p>

              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="pb-3 pr-4 w-1/4">Critère</th>
                      <th className="pb-3 pr-4 w-3/8">Java Edition</th>
                      <th className="pb-3 w-3/8">Bedrock Edition (Windows)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MINECRAFT_COMPARISON.map((row) => (
                      <tr key={row.feature} className="hover:bg-slate-50/80">
                        <td className="py-3.5 pr-4 font-semibold text-slate-900">{row.feature}</td>
                        <td className="py-3.5 pr-4 text-slate-700">{row.java}</td>
                        <td className="py-3.5 text-slate-700">{row.bedrock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'usb' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-xs font-semibold text-[#005FB8]">01. Préparer le support</p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  Clé USB de 8 Go minimum
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Sauvegardez le contenu de votre clé USB avant l’opération : la création d’un support bootable efface toutes les partitions existantes.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#005FB8]">02. Écrire l’image ISO</p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  Media Creation Tool ou Rufus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Pour Windows 10/11, utilisez l’outil officiel Microsoft. Pour Windows 7, 8.0 ou 8.1, sélectionnez le schéma GPT (UEFI) ou MBR (BIOS Legacy) dans Rufus.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#005FB8]">03. Démarrer sur la clé</p>
                <h3 className="mt-1 text-base font-semibold text-slate-900">
                  Menu de démarrage (Boot Menu)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Redémarrez le PC et appuyez sur F12, F11, F8 ou Échap selon le constructeur (Dell, Lenovo, HP, ASUS) pour lancer l’installateur Windows.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'office-odt' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-900">
                  Installer Microsoft Office proprement avec ODT
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  L’outil de déploiement Office (Office Deployment Tool) permet de télécharger et d’installer directement les fichiers officiels depuis les serveurs Microsoft CDN sans programmes superflus.
                </p>
                <ol className="space-y-2 text-sm text-slate-700 list-decimal pl-5 pt-1">
                  <li>Ouvrez la fiche d’une suite Office dans le catalogue ci-dessus et téléchargez votre fichier <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">configuration.xml</code>.</li>
                  <li>Téléchargez et extrayez <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">setup.exe</code> depuis le portail Microsoft ODT.</li>
                  <li>Placez les deux fichiers dans le même dossier (ex. <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">C:\OfficeSetup</code>).</li>
                  <li>Exécutez la commande ci-contre dans un terminal Administrateur.</li>
                </ol>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-900 p-5 text-slate-100 font-mono text-xs space-y-3">
                <p className="text-slate-400">Invite de commandes (Administrateur)</p>
                <p>cd C:\OfficeSetup</p>
                <p>setup.exe /download configuration-office-2024.xml</p>
                <p>setup.exe /configure configuration-office-2024.xml</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
