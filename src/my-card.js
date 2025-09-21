import { LitElement, html, css } from 'lit';

export class MyCard extends LitElement {
  static get tag() {
    return 'my-card';
  }

  constructor() {
    super();
    this.title = "My card";   
    this.source = "";         
  }

  static get properties() {
    return {
      title: { type: String },
      source: { type: String }
    };
  }

  static get styles() {
    return css`
      :host {
        display: inline-block;
        padding: 16px;
        border: 1px solid gray;
        border-radius: 12px;
        max-width: 320px;
        background-color: #DDDD00;
      }

      img {
        width: 300px;
        height: 200px;
        border-radius: 12px;
      }`;
  }

  render() {
    return html`
      <div>
        <img src="${this.source}" alt="${this.title}">
        <div>
          <h2>${this.title}</h2>
          <slot></slot>
        </div>
      </div>`;
  }
}

globalThis.customElements.define(MyCard.tag, MyCard);
