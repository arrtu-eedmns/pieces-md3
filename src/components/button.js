/**
 * button.js
 *
 * Custom elements: md-filled-button, md-tonal-button, md-elevated-button,
 *                  md-outlined-button, md-text-button
 *
 * Arquitetura de tokens:
 *   CSS custom properties atravessam o shadow DOM →
 *   os tokens --md-sys-* e --md-comp-* do documento raiz funcionam diretamente.
 *
 * Customização pelo consumidor:
 *   md-filled-button { --md-filled-button-container-color: red; }
 */

// ── Estilos base (compartilhados pelos 5 variantes) ──────────────────────

const BASE = `
  :host {
    display: inline-flex;
    outline: none;
    vertical-align: middle;
    -webkit-tap-highlight-color: transparent;
  }

  :host([disabled]) { pointer-events: none; }

  button {
    all: unset;
    box-sizing: border-box;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    position: relative;
    overflow: hidden;
    white-space: nowrap;
    user-select: none;

    border-radius: var(--_shape);
    height: var(--_height);
    padding-inline-start: var(--_leading-space);
    padding-inline-end: var(--_trailing-space);

    font-family: var(--_label-font);
    font-size: var(--_label-size);
    font-weight: var(--_label-weight);
    line-height: var(--_label-line-height);
    letter-spacing: var(--_label-tracking);
    color: var(--_label-color);

    transition:
      box-shadow 200ms cubic-bezier(0.2, 0, 0, 1),
      background-color 200ms;
  }

  /* quando há ícone: ajusta o padding */
  button.has-icon {
    padding-inline-start: var(--_icon-leading-space);
    padding-inline-end:   var(--_icon-trailing-space);
  }

  /* state layer — pseudo-elemento sobre o conteúdo */
  .sl {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--_state-color);
    opacity: 0;
    pointer-events: none;
    transition: opacity 200ms;
  }
  button:hover .sl        { opacity: var(--_hover-op); }
  button:active .sl       { opacity: var(--_press-op); }
  button:focus-visible .sl { opacity: var(--_focus-op); }

  /* focus ring */
  button:focus-visible {
    outline: 3px solid var(--md-sys-color-secondary);
    outline-offset: 2px;
  }

  /* ícone via slot */
  ::slotted([slot="icon"]) {
    font-size: var(--_icon-size);
    width:     var(--_icon-size);
    height:    var(--_icon-size);
    flex-shrink: 0;
    color: var(--_icon-color);
    pointer-events: none;
  }

  /* disabled — base */
  button:disabled {
    cursor: not-allowed;
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 12%, transparent);
    color:      color-mix(in srgb, var(--md-sys-color-on-surface) 38%, transparent);
    box-shadow: none;
  }
  button:disabled .sl { display: none; }
`;

// ── Defaults de tipografia e espaçamento (iguais nos 5) ──────────────────

const SHARED = `
  --_height:              40px;
  --_shape:               9999px;
  --_icon-size:           18px;
  --_hover-op:            0.08;
  --_press-op:            0.12;
  --_focus-op:            0.12;
  --_label-font:          var(--md-sys-typescale-label-large-font);
  --_label-size:          var(--md-sys-typescale-label-large-size);
  --_label-weight:        var(--md-sys-typescale-label-large-weight);
  --_label-line-height:   var(--md-sys-typescale-label-large-line-height);
  --_label-tracking:      var(--md-sys-typescale-label-large-tracking);
  --_leading-space:       24px;
  --_trailing-space:      24px;
  --_icon-leading-space:  16px;
  --_icon-trailing-space: 24px;
`;

// ── CSS específico por variante ───────────────────────────────────────────

const VARIANTS = {

  'md-filled-button': `
    :host {
      ${SHARED}
      --_bg:          var(--md-comp-filled-button-container-color,  var(--md-sys-color-primary));
      --_label-color: var(--md-comp-filled-button-label-text-color, var(--md-sys-color-on-primary));
      --_icon-color:  var(--md-comp-filled-button-icon-color,        var(--md-sys-color-on-primary));
      --_state-color: var(--md-sys-color-on-primary);
    }
    button { background: var(--_bg); }
  `,

  'md-tonal-button': `
    :host {
      ${SHARED}
      --_bg:          var(--md-comp-tonal-button-container-color,  var(--md-sys-color-secondary-container));
      --_label-color: var(--md-comp-tonal-button-label-text-color, var(--md-sys-color-on-secondary-container));
      --_icon-color:  var(--md-comp-tonal-button-icon-color,        var(--md-sys-color-on-secondary-container));
      --_state-color: var(--md-sys-color-on-secondary-container);
    }
    button { background: var(--_bg); }
  `,

  'md-elevated-button': `
    :host {
      ${SHARED}
      --_bg:          var(--md-comp-elevated-button-container-color,  var(--md-sys-color-surface-container-low));
      --_label-color: var(--md-comp-elevated-button-label-text-color, var(--md-sys-color-primary));
      --_icon-color:  var(--md-comp-elevated-button-icon-color,        var(--md-sys-color-primary));
      --_state-color: var(--md-sys-color-primary);
      --_shadow-1:
        0 1px 2px  color-mix(in srgb, var(--md-sys-color-shadow) 30%, transparent),
        0 1px 3px 1px color-mix(in srgb, var(--md-sys-color-shadow) 15%, transparent);
      --_shadow-2:
        0 1px 2px  color-mix(in srgb, var(--md-sys-color-shadow) 30%, transparent),
        0 2px 6px 2px color-mix(in srgb, var(--md-sys-color-shadow) 15%, transparent);
    }
    button          { background: var(--_bg); box-shadow: var(--_shadow-1); }
    button:hover    { box-shadow: var(--_shadow-2); }
    button:active   { box-shadow: var(--_shadow-1); }
    button:disabled { box-shadow: none; }
  `,

  'md-outlined-button': `
    :host {
      ${SHARED}
      --_label-color:   var(--md-comp-outlined-button-label-text-color, var(--md-sys-color-primary));
      --_icon-color:    var(--md-comp-outlined-button-icon-color,        var(--md-sys-color-primary));
      --_outline-color: var(--md-comp-outlined-button-outline-color,     var(--md-sys-color-outline));
      --_state-color:   var(--md-sys-color-primary);
    }
    button {
      background: transparent;
      outline: 1px solid var(--_outline-color);
      outline-offset: -1px;
    }
    button:disabled {
      background: transparent;
      outline: 1px solid color-mix(in srgb, var(--md-sys-color-on-surface) 12%, transparent);
      outline-offset: -1px;
    }
  `,

  'md-text-button': `
    :host {
      ${SHARED}
      --_leading-space:       12px;
      --_trailing-space:      12px;
      --_icon-leading-space:  12px;
      --_icon-trailing-space: 16px;
      --_label-color: var(--md-comp-text-button-label-text-color, var(--md-sys-color-primary));
      --_icon-color:  var(--md-comp-text-button-icon-color,        var(--md-sys-color-primary));
      --_state-color: var(--md-sys-color-primary);
    }
    button          { background: transparent; }
    button:disabled { background: transparent; }
  `,
};

// ── Classe base ───────────────────────────────────────────────────────────

class MdButtonBase extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    const css = VARIANTS[this.constructor.tag] ?? '';

    shadow.innerHTML = `
      <style>${BASE}${css}</style>
      <button part="button">
        <span aria-hidden="true" class="sl"></span>
        <slot name="icon"></slot>
        <slot></slot>
      </button>
    `;

    // ajusta padding quando há ícone no slot
    shadow.querySelector('slot[name="icon"]').addEventListener('slotchange', e => {
      const hasIcon = e.target.assignedElements().length > 0;
      shadow.querySelector('button').classList.toggle('has-icon', hasIcon);
    });
  }

  static get observedAttributes() { return ['disabled']; }
  connectedCallback()        { this._sync(); }
  attributeChangedCallback() { this._sync(); }

  _sync() {
    const btn = this.shadowRoot?.querySelector('button');
    if (btn) btn.disabled = this.hasAttribute('disabled');
  }
}

// ── Registra os 5 custom elements ────────────────────────────────────────

for (const tag of Object.keys(VARIANTS)) {
  const Cls = class extends MdButtonBase {};
  Cls.tag = tag;
  customElements.define(tag, Cls);
}
