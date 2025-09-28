import { LitElement, html, css } from 'lit';

export class MyCard extends LitElement {
  static get tag() {
    return 'my-card';
  }

  static get properties() {
    return {
      title: { type: String },
      source: { type: String },
      description: { type: String },
      fancy: { type: Boolean, reflect: true }
    };
  }

  constructor() {
    super();
    this.title = 'My card';
    this.source = '';
    this.description = '';
    this.fancy = false;
  }

  openChange(event) {
    console.log(event.target);
    this.fancy = event.target.open;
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
      }
      :host([fancy]) {
        display: block;
        background-color: pink;
        border: 2px solid fuchsia;
        box-shadow: 10px 5px 5px red;
      }
      details summary {
        text-align: left;
        font-size: 20px;
        padding: 8px 0;
      }
      details[open] summary {
        font-weight: bold;
      }
      details div {
        border: 2px solid black;
        text-align: left;
        padding: 8px;
        height: 70px;
        overflow: auto;
      }
    `;
  }

  render() {
    return html`
      <div class="card">
        <h1>${this.title}</h1>
        <img src="${this.source}" alt="${this.title}" />
        <div>
          <details ?open="${this.fancy}" @toggle="${this.openChange}">
            <summary>Description</summary>
            <div>
              <slot>${this.description}</slot>
            </div>
          </details>
        </div>
      </div>
    `;
  }
}

globalThis.customElements.define(MyCard.tag, MyCard);
