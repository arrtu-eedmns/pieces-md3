/**
 * generate.js
 *
 * Recebe uma cor hex, usa @material/material-color-utilities para gerar as
 * seis paletas tonais do M3 (primary, secondary, tertiary, neutral,
 * neutral-variant, error), converte cada tom para oklch e injeta as vars
 * --md-ref-palette-* no :root do documento.
 *
 * Camada 1 da arquitetura de tokens (ref).
 */

import { argbFromHex, CorePalette } from '@material/material-color-utilities';

// ---------------------------------------------------------------------------
// Tones gerados por paleta
// ---------------------------------------------------------------------------

/**
 * Tones-padrão do M3 + tones extras para roles de superfície no dark mode.
 * Cada tom gera uma var CSS separada.
 */
const TONES_PRIMARY    = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];
const TONES_SECONDARY  = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];
const TONES_TERTIARY   = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];
const TONES_ERROR      = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];
const TONES_NEUTRAL    = [
  0, 4, 6, 10, 12, 17, 20, 22, 24, 30, 40, 50, 60, 70, 80, 87, 90, 92, 94, 95, 96, 98, 99, 100,
];
const TONES_NEUTRAL_VARIANT = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100];

// ---------------------------------------------------------------------------
// Conversão ARGB → oklch
// ---------------------------------------------------------------------------

/**
 * Converte um inteiro ARGB (como retornado pela lib do Google) para oklch.
 * Cadeia: ARGB → sRGB [0,1] → linear sRGB → OKLab → OKLCH.
 *
 * Matrizes de Björn Ottosson: https://bottosson.github.io/posts/oklab/
 */
function argbToOklch(argb) {
  const r = ((argb >> 16) & 0xff) / 255;
  const g = ((argb >> 8) & 0xff) / 255;
  const b = (argb & 0xff) / 255;

  // sRGB → linear sRGB
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const rl = lin(r);
  const gl = lin(g);
  const bl = lin(b);

  // linear sRGB → OKLab (cone compression intermediária)
  const l_ = Math.cbrt(0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl);
  const m_ = Math.cbrt(0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl);
  const s_ = Math.cbrt(0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl);

  const L  =  0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
  const a  =  1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
  const bv =  0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;

  // OKLab → OKLCH
  const C = Math.sqrt(a * a + bv * bv);
  let H = Math.atan2(bv, a) * (180 / Math.PI);
  if (H < 0) H += 360;

  return { L, C, H };
}

/** Serializa { L, C, H } como string CSS oklch(). */
function formatOklch({ L, C, H }) {
  return `oklch(${(L * 100).toFixed(2)}% ${C.toFixed(4)} ${H.toFixed(2)})`;
}

// ---------------------------------------------------------------------------
// Geração dos tokens ref
// ---------------------------------------------------------------------------

/**
 * Recebe uma cor hex (ex: "#6750A4") e retorna um objeto plano com todas as
 * custom properties da camada ref e seus valores oklch.
 *
 * @param {string} hex  Cor-semente no formato "#RRGGBB"
 * @returns {Record<string, string>}  Mapa cssVarName → valor oklch
 */
export function generateRefTokens(hex) {
  const argb = argbFromHex(hex);
  const p    = CorePalette.of(argb);

  const palettes = [
    { name: 'primary',          pal: p.a1, tones: TONES_PRIMARY },
    { name: 'secondary',        pal: p.a2, tones: TONES_SECONDARY },
    { name: 'tertiary',         pal: p.a3, tones: TONES_TERTIARY },
    { name: 'neutral',          pal: p.n1, tones: TONES_NEUTRAL },
    { name: 'neutral-variant',  pal: p.n2, tones: TONES_NEUTRAL_VARIANT },
    { name: 'error',            pal: p.error, tones: TONES_ERROR },
  ];

  const tokens = {};
  for (const { name, pal, tones } of palettes) {
    for (const tone of tones) {
      const varName = `--md-ref-palette-${name}${tone}`;
      tokens[varName] = formatOklch(argbToOklch(pal.tone(tone)));
    }
  }
  return tokens;
}

/**
 * Injeta os tokens ref diretamente no :root do documento.
 * Chamado pelo navegador em tempo real após o usuário escolher uma cor.
 *
 * @param {string} hex  Cor-semente no formato "#RRGGBB"
 */
export function injectRefTokens(hex) {
  const tokens = generateRefTokens(hex);
  const root   = document.documentElement;
  for (const [prop, value] of Object.entries(tokens)) {
    root.style.setProperty(prop, value);
  }
}
