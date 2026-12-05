import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  ShieldCheck,
  X,
  AlertTriangle,
} from 'lucide-react';
import { CatalogItem } from '../data/catalog';
import { ProductLogo } from './ProductLogo';

interface DownloadDrawerProps {
  item: CatalogItem | null;
  onClose: () => void;
  onSendToVerifier: (sha256: string, fileName: string) => void;
}

const OFFICE_APPS = [
  { id: 'Word', label: 'Word' },
  { id: 'Excel', label: 'Excel' },
  { id: 'PowerPoint', label: 'PowerPoint' },
  { id: 'Outlook', label: 'Outlook' },
  { id: 'OneNote', label: 'OneNote' },
  { id: 'Access', label: 'Access' },
] as const;

export const DownloadDrawer: React.FC<DownloadDrawerProps> = ({
  item,
  onClose,
  onSendToVerifier,
}) => {
  const [editionIdx, setEditionIdx] = useState(0);
  const [variantIdx, setVariantIdx] = useState(0);
  const [selectedLang, setSelectedLang] = useState('Français (fr-FR)');
  const [copied, setCopied] = useState(false);
  const [selectedApps, setSelectedApps] = useState<string[]>([
    'Word',
    'Excel',
    'PowerPoint',
    'Outlook',
  ]);
  const [scriptDownloaded, setScriptDownloaded] = useState(false);
  const [xmlDownloaded, setXmlDownloaded] = useState(false);

  useEffect(() => {
    if (item) {
      setEditionIdx(0);
      setVariantIdx(0);
      setSelectedLang(item.languages[0] ?? 'Français (fr-FR)');
      setCopied(false);
      setScriptDownloaded(false);
      setXmlDownloaded(false);
    }
  }, [item]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && item) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const edition = item.editions[editionIdx] ?? item.editions[0];
  const variant = edition.variants[variantIdx] ?? edition.variants[0];

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(variant.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const triggerBlobDownload = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadVerificationScript = () => {
    const scriptContent = [
      `# Script de verification SHA-256 genere par LogiBase`,
      `# Paquet : ${item.name} - ${edition.label}`,
      `# Fichier attendu : ${variant.fileName}`,
      `# Langue : ${selectedLang}`,
      ``,
      `$ExpectedHash = "${variant.sha256.toUpperCase()}"`,
      `$TargetFile = "${variant.fileName}"`,
      ``,
      `if (-Not (Test-Path $TargetFile)) {`,
      `  Write-Host "Fichier introuvable dans le dossier courant : $TargetFile" -ForegroundColor Yellow`,
      `  Write-Host "Placez ce script dans le meme dossier que le fichier telecharge puis relancez-le."`,
      `  exit 1`,
      `}`,
      ``,
      `$Computed = (Get-FileHash -Path $TargetFile -Algorithm SHA256).Hash.ToUpper()`,
      `Write-Host "Empreinte calculee : $Computed"`,
      `Write-Host "Empreinte attendue : $ExpectedHash"`,
      ``,
      `if ($Computed -eq $ExpectedHash) {`,
      `  Write-Host "SUCCES : L'integrite du fichier est confirmee." -ForegroundColor Green`,
      `} else {`,
      `  Write-Host "ATTENTION : L'empreinte ne correspond pas !" -ForegroundColor Red`,
      `}`,
    ].join('\r\n');

    triggerBlobDownload(
      scriptContent,
      `verifier-${item.id}.ps1`,
      'text/plain;charset=utf-8'
    );
    setScriptDownloaded(true);
    window.setTimeout(() => setScriptDownloaded(false), 2500);
  };

  const toggleOfficeApp = (appId: string) => {
    setSelectedApps((prev) => {
      if (prev.includes(appId)) {
        return prev.length > 1 ? prev.filter((a) => a !== appId) : prev;
      }
      return [...prev, appId];
    });
  };

  const buildOfficeXml = () => {
    const archAttr = variant.arch === 'x86' ? '32' : '64';
    const langCode = selectedLang.includes('en-US') ? 'en-us' : 'fr-fr';
    const productId = item.odtProductId ?? 'ProPlus2024Volume';
    const excludedApps = OFFICE_APPS.filter((a) => !selectedApps.includes(a.id)).map(
      (a) => `      <ExcludeApp ID="${a.id}" />`
    );

    return [
      `<Configuration>`,
      `  <Add OfficeClientEdition="${archAttr}" Channel="${
        productId.includes('2024')
          ? 'PerpetualVL2024'
          : productId.includes('2021')
          ? 'PerpetualVL2021'
          : productId.includes('2019')
          ? 'PerpetualVL2019'
          : productId.includes('2016')
          ? 'PerpetualVL2016'
          : 'Current'
      }">`,
      `    <Product ID="${productId}">`,
      `      <Language ID="${langCode}" />`,
      ...excludedApps,
      `    </Product>`,
      `  </Add>`,
      `  <Display Level="Full" AcceptEULA="TRUE" />`,
      `</Configuration>`,
    ].join('\n');
  };

  const handleDownloadOfficeXml = () => {
    triggerBlobDownload(buildOfficeXml(), `configuration-${item.id}.xml`, 'application/xml;charset=utf-8');
    setXmlDownloaded(true);
    window.setTimeout(() => setXmlDownloaded(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl border-l border-slate-200 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div className="flex items-center gap-4 min-w-0">
            <ProductLogo productId={item.id} size="md" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 truncate">
                {item.publisher} <span aria-hidden="true">·</span> {item.version}
              </p>
              <h2 id="drawer-title" className="mt-0.5 text-xl font-bold text-slate-900 truncate">
                {item.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le panneau de téléchargement"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-8 p-6">
          <p className="text-sm leading-relaxed text-slate-600">{item.summary}</p>

          {item.isLegacy && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <p className="font-semibold">Version archivée ({item.supportStatus})</p>
                <p className="mt-1 text-xs leading-relaxed text-amber-900">
                  Cette édition ne reçoit plus de mises à jour de sécurité. Utilisez-la de préférence en machine virtuelle ou pour des logiciels hérités hors ligne.
                </p>
              </div>
            </div>
          )}

          {/* Step 1: Edition */}
          <div>
            <label className="block text-xs font-semibold tracking-wide text-slate-700 mb-3">
              1. Choisir l’édition ou le canal
            </label>
            <div className="space-y-2">
              {item.editions.map((ed, idx) => {
                const active = idx === editionIdx;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => {
                      setEditionIdx(idx);
                      setVariantIdx(0);
                    }}
                    className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-700 ${
                      active
                        ? 'border-[#005FB8] bg-blue-50/50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-semibold text-slate-900">{ed.label}</span>
                      <span className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
                        {ed.variants.length} format{ed.variants.length > 1 ? 's' : ''}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{ed.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Architecture & Language */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <span className="block text-xs font-semibold tracking-wide text-slate-700 mb-2">
                2. Architecture / Format
              </span>
              <div className="flex flex-wrap gap-2">
                {edition.variants.map((v, idx) => {
                  const active = idx === variantIdx;
                  return (
                    <button
                      key={v.fileName + idx}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-700 ${
                        active
                          ? 'border-[#005FB8] bg-[#005FB8] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {v.arch}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-slate-500">{variant.label}</p>
            </div>

            <div>
              <label
                htmlFor="lang-select"
                className="block text-xs font-semibold tracking-wide text-slate-700 mb-2"
              >
                3. Langue du paquet
              </label>
              <select
                id="lang-select"
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#005FB8] focus:outline-none"
              >
                {item.languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* File & Checksum Details */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
              <div>
                <span className="text-xs text-slate-500">Nom du fichier cible</span>
                <p className="font-mono text-sm font-medium text-slate-900 break-all">
                  {variant.fileName}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-500">Taille estimée</span>
                <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {variant.fileSize}
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-medium text-slate-600">
                  Empreinte SHA-256 de référence
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSendToVerifier(variant.sha256, variant.fileName)}
                    className="text-xs font-medium text-[#005FB8] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Tester un fichier local
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyHash}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <code className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-800 break-all select-all">
                {variant.sha256}
              </code>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={variant.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#005FB8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#004E98] transition-colors whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                <span>{variant.officialLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              <button
                type="button"
                onClick={handleDownloadVerificationScript}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <ShieldCheck className="h-4 w-4 text-slate-600" />
                <span>
                  {scriptDownloaded ? 'Script .ps1 téléchargé' : 'Script vérif. (.ps1)'}
                </span>
              </button>
            </div>
          </div>

          {/* Office ODT XML Generator when category is office */}
          {item.category === 'office' && (
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Générateur de configuration Office (ODT XML)
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Sélectionnez les applications à inclure puis téléchargez le fichier{' '}
                    <code className="font-mono text-slate-800">configuration.xml</code> à utiliser avec l’outil officiel Microsoft ODT.
                  </p>
                </div>
                <FileCode2 className="h-5 w-5 text-[#005FB8] shrink-0" />
              </div>

              <div className="flex flex-wrap gap-2">
                {OFFICE_APPS.map((app) => {
                  const checked = selectedApps.includes(app.id);
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => toggleOfficeApp(app.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        checked
                          ? 'border-[#005FB8] bg-blue-50 text-[#005FB8]'
                          : 'border-slate-200 bg-slate-50 text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {checked ? `✓ ${app.label}` : app.label}
                    </button>
                  );
                })}
              </div>

              <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-3 font-mono text-xs leading-relaxed text-slate-100">
                {buildOfficeXml()}
              </pre>

              <button
                type="button"
                onClick={handleDownloadOfficeXml}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="h-4 w-4 text-[#005FB8]" />
                <span>
                  {xmlDownloaded
                    ? 'Fichier configuration.xml téléchargé'
                    : 'Télécharger configuration.xml'}
                </span>
              </button>
            </div>
          )}

          {/* System Requirements */}
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-slate-700 mb-3">
              Configuration matérielle requise
            </h3>
            <dl className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white text-sm">
              <div className="grid grid-cols-3 gap-4 px-4 py-3">
                <dt className="font-medium text-slate-500">Processeur</dt>
                <dd className="col-span-2 text-slate-900">{item.requirements.cpu}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-3">
                <dt className="font-medium text-slate-500">Mémoire RAM</dt>
                <dd className="col-span-2 text-slate-900 tabular-nums">{item.requirements.ram}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-3">
                <dt className="font-medium text-slate-500">Stockage</dt>
                <dd className="col-span-2 text-slate-900 tabular-nums">{item.requirements.storage}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 px-4 py-3">
                <dt className="font-medium text-slate-500">Système / Sécurité</dt>
                <dd className="col-span-2 text-slate-900">{item.requirements.platform}</dd>
              </div>
            </dl>
          </div>

          {/* Notes */}
          {item.notes.length > 0 && (
            <div className="border-t border-slate-200 pt-4">
              <h3 className="text-xs font-semibold tracking-wide text-slate-700 mb-2">
                Remarques techniques
              </h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 list-disc pl-4">
                {item.notes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
