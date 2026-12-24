import { useId } from 'react';
/**
 * Flat drawings of each garment, coloured by the chosen colourway.
 * Used until real product photography exists.
 */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v + amt));
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
  return `rgb(${r},${g},${b})`;
}
function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) < 120;
}

const TEE = 'M66 34 L84 24 Q100 36 116 24 L134 34 L170 54 L158 86 L142 80 L142 212 Q100 218 58 212 L58 80 L42 86 L30 54 Z';
const TEE_WIDE = 'M60 36 L82 26 Q100 38 118 26 L140 36 L176 66 L162 98 L146 92 L148 214 Q100 220 52 214 L54 92 L38 98 L24 66 Z';
const TROUSER = 'M64 26 H136 L152 216 H110 L100 96 L90 216 H48 Z';

function Top({ fill, line, wide, polo, weave }) {
  return (
    <g>
      <path d={wide ? TEE_WIDE : TEE} fill={fill} />
      <path d={wide ? TEE_WIDE : TEE} fill={`url(#${weave})`} />
      {polo ? (
        <>
          <path d="M84 24 L100 46 L90 52 L76 30 Z" fill={shade(fill, -14)} stroke={line} strokeWidth="0.8" />
          <path d="M116 24 L100 46 L110 52 L124 30 Z" fill={shade(fill, -14)} stroke={line} strokeWidth="0.8" />
          <path d="M100 46 V86" stroke={line} strokeWidth="1" />
          {[58, 70, 82].map((y) => <circle key={y} cx="103.5" cy={y} r="1.6" fill={line} />)}
        </>
      ) : (
        <path d={wide ? 'M82 26 Q100 44 118 26' : 'M84 24 Q100 42 116 24'} fill="none" stroke={line} strokeWidth="1.4" />
      )}
      <path d={wide ? 'M38 98 L54 92 M162 98 L146 92' : 'M42 86 L58 80 M158 86 L142 80'} stroke={line} strokeWidth="0.9" />
      <path d={wide ? 'M54 206 Q100 212 148 206' : 'M58 205 Q100 211 142 205'} fill="none" stroke={line} strokeWidth="0.8" strokeDasharray="2 2" />
    </g>
  );
}

function Bottom({ fill, line, cargo, weave }) {
  return (
    <g>
      <path d={TROUSER} fill={fill} />
      <path d={TROUSER} fill={`url(#${weave})`} />
      <path d="M64 40 H136" stroke={line} strokeWidth="1" />
      <path d="M100 40 V80" stroke={line} strokeWidth="1" />
      <path d="M72 40 Q78 58 66 64 M128 40 Q122 58 134 64" fill="none" stroke={line} strokeWidth="0.9" />
      {cargo && (
        <>
          <rect x="58" y="118" width="24" height="30" fill="none" stroke={line} strokeWidth="1" />
          <path d="M58 126 H82" stroke={line} strokeWidth="0.9" />
          <rect x="118" y="118" width="24" height="30" fill="none" stroke={line} strokeWidth="1" />
          <path d="M118 126 H142" stroke={line} strokeWidth="0.9" />
          <path d="M92 28 Q96 46 90 54 M108 28 Q104 46 110 54" fill="none" stroke={line} strokeWidth="0.8" />
        </>
      )}
    </g>
  );
}

export default function Garment({ type, color, className = '' }) {
  const hex = color.hex;
  const fill = hex;
  const line = isDark(hex) ? 'rgba(255,255,255,0.28)' : 'rgba(28,27,38,0.32)';
  const weave = 'w' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const weaveColor = isDark(hex) ? 'rgba(255,255,255,0.05)' : 'rgba(28,27,38,0.05)';

  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden="true">
      <defs>
        <pattern id={weave} width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 3 L3 0" stroke={weaveColor} strokeWidth="0.6" />
        </pattern>
      </defs>
      <ellipse cx="100" cy="226" rx="66" ry="6" fill="rgba(28,27,38,0.10)" />
      {type === 'polo' && <Top fill={fill} line={line} weave={weave} polo />}
      {type === 'tee' && <Top fill={fill} line={line} weave={weave} />}
      {type === 'teeWide' && <Top fill={fill} line={line} weave={weave} wide />}
      {type === 'trouser' && <Bottom fill={fill} line={line} weave={weave} />}
      {type === 'cargo' && <Bottom fill={fill} line={line} weave={weave} cargo />}
      {type === 'set' && (
        <>
          <g transform="translate(-6 6) scale(0.62)"><Top fill={fill} line={line} weave={weave} /></g>
          <g transform="translate(82 40) scale(0.62)"><Bottom fill={fill} line={line} weave={weave} /></g>
        </>
      )}
    </svg>
  );
}
