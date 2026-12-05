import React from 'react';

interface ProductLogoProps {
  productId: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ProductLogo: React.FC<ProductLogoProps> = ({ productId, size = 'md' }) => {
  const containerSize =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg p-1.5'
      : size === 'lg'
      ? 'h-14 w-14 rounded-2xl p-2.5'
      : 'h-12 w-12 rounded-xl p-2';

  const renderSvg = () => {
    switch (productId) {
      case 'minecraft-java':
        // Classic Minecraft Grass Block (isometric voxel cube)
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            {/* Top grass face */}
            <polygon points="16,3 28,9.5 16,16 4,9.5" fill="#5D9E38" />
            <polygon points="16,3 22,6.25 16,9.5 10,6.25" fill="#6FB444" />
            {/* Left dirt + grass overhang */}
            <polygon points="4,9.5 16,16 16,29 4,22.5" fill="#79553A" />
            <polygon points="4,9.5 16,16 16,19.5 12,17.3 12,19 8,16.8 8,15 4,13" fill="#4E872E" />
            {/* Right dirt + grass overhang */}
            <polygon points="16,16 28,9.5 28,22.5 16,29" fill="#5E402A" />
            <polygon points="16,16 28,9.5 28,13 24,15.2 24,17 20,19.2 20,17.5 16,19.5" fill="#3E6E24" />
            {/* Pixel shading accents */}
            <rect x="7" y="19" width="2.5" height="2.5" fill="#61422C" />
            <rect x="21" y="19" width="2.5" height="2.5" fill="#4A3220" />
          </svg>
        );

      case 'minecraft-bedrock':
        // Classic Minecraft Creeper face emblem
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <rect x="3" y="3" width="26" height="26" rx="3" fill="#4CA433" />
            <rect x="3" y="3" width="13" height="13" fill="#5BB53F" opacity="0.45" />
            <rect x="16" y="16" width="13" height="13" fill="#3C8727" opacity="0.45" />
            {/* Eyes */}
            <rect x="7.5" y="8.5" width="5.5" height="5.5" fill="#182215" />
            <rect x="19" y="8.5" width="5.5" height="5.5" fill="#182215" />
            {/* Mouth */}
            <rect x="13" y="14" width="6" height="4.5" fill="#182215" />
            <rect x="10.5" y="16.5" width="11" height="6" fill="#182215" />
            <rect x="10.5" y="20.5" width="3" height="4" fill="#182215" />
            <rect x="18.5" y="20.5" width="3" height="4" fill="#182215" />
          </svg>
        );

      case 'minecraft-launcher':
        // Unified Launcher (Grass Block inside clean frame)
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <rect x="2" y="2" width="28" height="28" rx="6" fill="#1E293B" />
            <polygon points="16,6 25,11 16,16 7,11" fill="#6FB444" />
            <polygon points="7,11 16,16 16,26 7,21" fill="#7D583C" />
            <polygon points="7,11 16,16 16,18.8 7,13.8" fill="#529132" />
            <polygon points="16,16 25,11 25,21 16,26" fill="#5E402A" />
            <polygon points="16,16 25,11 25,13.8 16,18.8" fill="#3F7225" />
          </svg>
        );

      case 'windows-11':
        // Windows 11 flat 4-square blue grid
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <rect x="3" y="3" width="12" height="12" rx="1" fill="#0078D4" />
            <rect x="17" y="3" width="12" height="12" rx="1" fill="#188CE6" />
            <rect x="3" y="17" width="12" height="12" rx="1" fill="#0067B8" />
            <rect x="17" y="17" width="12" height="12" rx="1" fill="#0078D4" />
          </svg>
        );

      case 'windows-10':
        // Windows 10 angled perspective 4-pane blue logo
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <polygon points="3,7.5 14.2,5.9 14.2,15.3 3,15.3" fill="#0078D6" />
            <polygon points="15.7,5.7 29,3.8 29,15.3 15.7,15.3" fill="#0078D6" />
            <polygon points="3,16.7 14.2,16.7 14.2,26.1 3,24.5" fill="#0078D6" />
            <polygon points="15.7,16.7 29,16.7 29,28.2 15.7,26.3" fill="#0078D6" />
          </svg>
        );

      case 'windows-8-1':
      case 'windows-8-0':
        // Windows 8 / 8.1 angled cyan-blue perspective panes
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <polygon
              points="3,7.8 14.2,6.2 14.2,15.3 3,15.3"
              fill={productId === 'windows-8-1' ? '#00ADEF' : '#00BCF2'}
            />
            <polygon
              points="15.7,6 29,4 29,15.3 15.7,15.3"
              fill={productId === 'windows-8-1' ? '#00ADEF' : '#00BCF2'}
            />
            <polygon
              points="3,16.7 14.2,16.7 14.2,25.8 3,24.2"
              fill={productId === 'windows-8-1' ? '#00ADEF' : '#00BCF2'}
            />
            <polygon
              points="15.7,16.7 29,16.7 29,28 15.7,26"
              fill={productId === 'windows-8-1' ? '#00ADEF' : '#00BCF2'}
            />
          </svg>
        );

      case 'windows-7':
        // Windows 7 classic 4-color waving flag panes
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            {/* Red top-left */}
            <path
              d="M4.5,7.2 C8,5.5 11.5,5.8 14.8,7.2 L12.9,14.8 C9.8,13.6 6.8,13.5 3,14.8 Z"
              fill="#F25022"
            />
            {/* Green top-right */}
            <path
              d="M16.5,7.8 C19.8,9.1 23.2,9.2 27.5,7.6 L25.6,15.2 C22,16.5 18.6,16.4 14.7,15.3 Z"
              fill="#7FBA00"
            />
            {/* Blue bottom-left */}
            <path
              d="M2.6,16.5 C6.2,15.3 9.3,15.4 12.5,16.6 L10.6,24.2 C7.6,23.1 4.6,23.2 0.8,24.5 Z"
              transform="translate(1.5,0)"
              fill="#00A4EF"
            />
            {/* Yellow bottom-right */}
            <path
              d="M14.3,17.1 C17.8,18.2 21.2,18.3 25.1,16.9 L23.2,24.5 C19.6,25.8 16.2,25.7 12.4,24.6 Z"
              transform="translate(1.5,0)"
              fill="#FFB900"
            />
          </svg>
        );

      case 'office-365':
        // Microsoft 365 modern blue/indigo geometric ribbon emblem
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <path
              d="M16,3 L27,9.2 L27,22.8 L16,29 L5,22.8 L5,9.2 Z"
              fill="#EFF6FF"
            />
            <path d="M16,3 L27,9.2 L21.5,12.5 L16,9.4 L10.5,12.5 L5,9.2 Z" fill="#2563EB" />
            <path d="M27,9.2 L27,22.8 L21.5,25.8 L21.5,12.5 Z" fill="#4F46E5" />
            <path d="M5,9.2 L10.5,12.5 L10.5,25.8 L5,22.8 Z" fill="#0EA5E9" />
            <path d="M10.5,25.8 L16,29 L21.5,25.8 L16,22.6 Z" fill="#1D4ED8" />
          </svg>
        );

      case 'office-2024':
      case 'office-2021':
      case 'office-2019':
      case 'office-2016':
        // Microsoft Office iconic red-orange geometric gate/ribbon
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <polygon points="5,8.5 18.5,3.5 26.5,6 26.5,26 18.5,28.5 5,23.5 18.5,25 18.5,8.2 9.5,10.8 9.5,21.5 5,23.5" fill="#DC3E15" />
            <polygon points="18.5,3.5 26.5,6 26.5,26 18.5,28.5" fill="#EA4E23" />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 32 32" className="h-full w-full" aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="4" fill="#005FB8" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`shrink-0 flex items-center justify-center border border-slate-200/90 bg-slate-50 ${containerSize}`}
    >
      {renderSvg()}
    </div>
  );
};
