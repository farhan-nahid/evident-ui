export class EvBadge extends HTMLElement {
  static get observedAttributes() { return ["variant"]; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { this.render(); }
  render() {
    const variant = this.getAttribute("variant") || "primary";
    this.className = `ev-badge ev-badge-${variant}`;
  }
}
if (typeof customElements !== "undefined" && !customElements.get("ev-badge")) {
  customElements.define("ev-badge", EvBadge);
}
