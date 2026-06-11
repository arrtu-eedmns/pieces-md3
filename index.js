/**
 * index.js — API pública do pieces-md3
 *
 * Uso mínimo no navegador:
 *   import { setTheme } from './index.js';
 *   setTheme('#6750A4');
 *
 * Isso injeta todas as --md-ref-palette-* no :root.
 * O CSS (sys.css + comp.css) precisa estar carregado na página.
 */

export { injectRefTokens as setTheme, generateRefTokens } from './src/generate.js';
