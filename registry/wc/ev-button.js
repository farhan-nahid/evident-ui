// Framework-agnostic Web Component (<ev-button>)
export class EvButton extends HTMLElement {
  static get observedAttributes() {
    return ["variant", "size", "disabled"];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const variant = this.getAttribute("variant") || "primary";
    const size = this.getAttribute("size") || "md";
    const sizeClass = size === "md" ? "" : `ev-btn-${size}`;
    this.className = ["ev-btn", `ev-btn-${variant}`, sizeClass]
      .filter(Boolean)
      .join(" ");
    if (!this.hasAttribute("role")) {
      this.setAttribute("role", "button");
    }
    if (!this.hasAttribute("tabindex") && !this.hasAttribute("disabled")) {
      this.setAttribute("tabindex", "0");
    }
  }
}

if (typeof customElements !== "undefined" && !customElements.get("ev-button")) {
  customElements.define("ev-button", EvButton);
}
