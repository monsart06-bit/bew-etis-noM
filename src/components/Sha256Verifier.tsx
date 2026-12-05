import React, { useState } from 'react';
import { CheckCircle2, Copy, Check, FileCheck2, AlertCircle, Upload } from 'lucide-react';
import { CATALOG_ITEMS } from '../data/catalog';

interface Sha256VerifierProps {
  expectedHash: string;
  targetFileName: string;
  onChangeExpectedHash: (val: string) => void;
}

const MAX_BROWSER_HASH_BYTES = 512 * 1024 * 1024; // 512 MiB safe browser memory ceiling

export const Sha256Verifier: React.FC<Sha256VerifierProps> = ({
  expectedHash,
  targetFileName,
  onChangeExpectedHash,
}) => {
  const [computedHash, setComputedHash] = useState('');
  const [selectedFileLabel, setSelectedFileLabel] = useState('');
  const [computing, setComputing] = useState(false);
  const [largeFileWarning, setLargeFileWarning] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const flatVariants = CATALOG_ITEMS.flatMap((item) =>
    item.editions.flatMap((ed) =>
      ed.variants.map((v) => ({
        key: `${item.id}-${ed.id}-${v.fileName}`,
        label: `${item.name} — ${v.fileName} (${v.arch})`,
        sha256: v.sha256,
        fileName: v.fileName,
      }))
    )
  );

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);
    setLargeFileWarning(null);
    setSelectedFileLabel(`${file.name} (${(file.size / (1024 * 1024)).toFixed(1)} Mo)`);

    if (file.size > MAX_BROWSER_HASH_BYTES) {
      setComputedHash('');
      setLargeFileWarning(
        `Ce fichier dépasse 512 Mo (${(file.size / (1024 * 1024 * 1024)).toFixed(2)} Go). Pour éviter de saturer la mémoire du navigateur, exécutez la commande PowerShell ci-contre puis collez le résultat obtenu.`
      );
      return;
    }

    try {
      setComputing(true);
      const buffer = await file.arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', buffer);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      setComputedHash(hex);
    } catch {
      setErrorMsg('Impossible de lire ce fichier localement dans le navigateur.');
    } finally {
      setComputing(false);
    }
  };

  const normalizedExpected = expectedHash.trim().toLowerCase();
  const normalizedComputed = computedHash.trim().toLowerCase();
  const hasComparison = normalizedExpected.length === 64 && normalizedComputed.length === 64;
  const isMatch = hasComparison && normalizedExpected === normalizedComputed;

  const psCommand = `Get-FileHash -Algorithm SHA256 "${targetFileName || 'Win11_24H2_French_x64.iso'}"`;

  const handleCopyPs = async () => {
    try {
      await navigator.clipboard.writeText(psCommand);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 2000);
    } catch {
      setCopiedCmd(false);
    }
  };

  return (
    <section
      id="verificateur"
      aria-labelledby="verifier-heading"
      className="border-t border-slate-200 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#005FB8]">
            Contrôle cryptographique local
          </p>
          <h2 id="verifier-heading" className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
            Vérificateur d’intégrité SHA-256
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Vérifiez qu’un installateur téléchargé (Minecraft, outil Microsoft ou fichier ISO) n’a pas été altéré. Le calcul s’effectue intégralement sur votre appareil via l’API Web Crypto.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left column: inputs */}
          <div className="lg:col-span-7 space-y-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <div>
              <label
                htmlFor="preset-hash-select"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                Pré-remplir avec un paquet du catalogue
              </label>
              <select
                id="preset-hash-select"
                value=""
                onChange={(e) => {
                  const found = flatVariants.find((v) => v.key === e.target.value);
                  if (found) {
                    onChangeExpectedHash(found.sha256);
                  }
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-[#005FB8] focus:outline-none"
              >
                <option value="">Sélectionner une référence officielle...</option>
                {flatVariants.map((v) => (
                  <option key={v.key} value={v.key}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="expected-hash-input"
                className="block text-xs font-semibold text-slate-700 mb-2"
              >
                1. Empreinte SHA-256 attendue (64 caractères hexadécimaux)
              </label>
              <input
                id="expected-hash-input"
                type="text"
                value={expectedHash}
                onChange={(e) => onChangeExpectedHash(e.target.value)}
                placeholder="Collez l'empreinte SHA-256 officielle (64 caractères)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#005FB8] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  2a. Analyser un fichier (≤ 512 Mo)
                </span>
                <label className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-white px-4 py-3 text-xs font-medium text-slate-700 hover:border-[#005FB8] hover:text-[#005FB8] transition-colors cursor-pointer">
                  <Upload className="h-4 w-4 shrink-0" />
                  <span className="truncate">
                    {computing ? 'Calcul en cours...' : 'Choisir un fichier local'}
                  </span>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                {selectedFileLabel && (
                  <p className="mt-1.5 text-xs text-slate-500 truncate">{selectedFileLabel}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="computed-hash-input"
                  className="block text-xs font-semibold text-slate-700 mb-2"
                >
                  2b. Ou coller le résultat calculé
                </label>
                <input
                  id="computed-hash-input"
                  type="text"
                  value={computedHash}
                  onChange={(e) => setComputedHash(e.target.value)}
                  placeholder="Empreinte calculée localement"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#005FB8] focus:outline-none"
                />
              </div>
            </div>

            {largeFileWarning && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-950">
                {largeFileWarning}
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
                {errorMsg}
              </div>
            )}

            {hasComparison && (
              <div
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  isMatch
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                    : 'border-red-200 bg-red-50 text-red-950'
                }`}
              >
                {isMatch ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-semibold">
                    {isMatch
                      ? 'Correspondance exacte — Fichier authentique'
                      : 'Discordance détectée — Les empreintes diffèrent'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed">
                    {isMatch
                      ? 'Les 64 caractères hexadécimaux correspondent rigoureusement.'
                      : 'Vérifiez que vous comparez la bonne architecture (x64 vs x86) ou relancez le téléchargement depuis la source officielle.'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right column: Terminal command for large ISOs */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex items-start gap-3">
              <FileCheck2 className="h-5 w-5 text-[#005FB8] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  Vérifier une image ISO Windows (&gt; 3 Go)
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Pour les images ISO de plusieurs gigaoctets, utilisez l’utilitaire natif de votre système sans charger le fichier dans le navigateur.
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-slate-600">Windows PowerShell</span>
                <button
                  type="button"
                  onClick={handleCopyPs}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#005FB8] hover:underline cursor-pointer"
                >
                  {copiedCmd ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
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
              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3.5 font-mono text-xs text-slate-100">
                {psCommand}
              </pre>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-600 mb-1.5">
                macOS / Linux Terminal
              </span>
              <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3.5 font-mono text-xs text-slate-100">
                {`sha256sum "${targetFileName || 'Win11_24H2_French_x64.iso'}"`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
