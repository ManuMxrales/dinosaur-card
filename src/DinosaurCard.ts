import { LitElement, html, nothing } from "lit";
import { when } from "lit/directives/when.js";
import { classMap } from "lit/directives/class-map.js";
import { customElement, property } from "lit/decorators.js";
import DinosaurCardStyles from "./styles/DinosaurCard.ts";

@customElement("dinosaur-card")
export class DinosaurCard extends LitElement {
  static styles = [DinosaurCardStyles];

  /**
   * Card variant. Determines the visual style of the component.
   * If set to "circle", renders with circular shape; otherwise uses the default style.
   * @type {string}
   * @values "circle", "default"
   * @default ""
   */
  @property({ type: String, attribute: "variant" })
  variant = "";

  /**
   * Indicates whether the card is clickable. When true, applies hover styles and pointer cursor.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, attribute: "is-clickable" })
  isClickable = false;

  /**
   * Card title. Displayed as an h3 heading in the card content.
   * @type {string}
   * @default ""
   */
  @property({ type: String, attribute: "card-title" })
  cardTitle = "";

  /**
   * Description or additional text for the card. Displayed as a paragraph in the content.
   * @type {string}
   * @default ""
   */
  @property({ type: String, attribute: "description" })
  description = "";

  /**
   * URL of the image to display in the card. Only used if hasImage is true.
   * @type {string}
   * @default ""
   */
  @property({ type: String, attribute: "image-url" })
  imageUrl = "";

  /**
   * Indicates whether the card should display an image. When true, renders the image using imageUrl.
   * @type {boolean}
   * @default false
   */
  @property({ type: Boolean, attribute: "has-image" })
  hasImage = false;

  /**
   * Getter that generates the HTML template for the card image.
   * Only renders the image if hasImage is true, otherwise returns nothing.
   * @returns {TemplateResult | typeof nothing} HTML template of the image or nothing if no image.
   * @private
   */
  get _cardImage() {
    return html` ${when(
      this.hasImage,
      () => html`<img src="${this.imageUrl}" alt="${this.cardTitle}" />`,
      () => nothing
    )}`;
  }

  /**
   * Getter that generates the HTML template for the card text content.
   * Includes the title (h3) and description (p) if available.
   * @returns {TemplateResult} HTML template with the card title and description.
   * @private
   */
  get _cardText() {
    return html`
      ${this.cardTitle ? html`<h3>${this.cardTitle}</h3>` : nothing}
      ${this.description ? html`<p>${this.description}</p>` : nothing}
    `;
  }

  /**
   * Renders the card with the default style (rectangular).
   * Applies the "clickable" class if isClickable is true.
   * @returns {TemplateResult} HTML template of the card with default style.
   * @private
   */
  _renderDefault() {
    const classList = {
      clickable: this.isClickable,
    };
    return html`
      <div class="card ${classMap(classList)}">
        ${this._cardImage}
        <div class="content">${this._cardText}</div>
      </div>
    `;
  }

  /**
   * Renders the card with the circular style.
   * Applies the "radiusHover" class if isClickable is true.
   * @returns {TemplateResult} HTML template of the card with circular style.
   * @private
   */
  _renderCircle() {
    const classList = {
      radiusHover: this.isClickable,
    };
    return html`
      <div class="circle ${classMap(classList)}">
        ${this._cardImage}
        <div class="content">${this._cardText}</div>
      </div>
    `;
  }

  /**
   * Main render method of LitElement.
   * Selects the rendering style based on the variant property.
   * If variant is "circle", renders with circular style; otherwise uses the default style.
   * @returns {TemplateResult} HTML template of the complete component.
   */
  render() {
    return html`
      ${this.variant === "circle"
        ? this._renderCircle()
        : this._renderDefault()}
    `;
  }
}
