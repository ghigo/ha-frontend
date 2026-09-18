import { css, html, LitElement, type TemplateResult } from "lit";
import { customElement, property } from "lit/decorators";
import "../../components/ha-control-button";
import "../../components/ha-state-icon";
import type { CoverEntity } from "../../data/cover";
import { UNAVAILABLE } from "../../data/entity/entity";
import { forwardHaptic } from "../../data/haptics";
import type { HomeAssistant } from "../../types";

@customElement("ha-state-control-cover-press")
export class HaStateControlCoverPress extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;

  @property({ attribute: false }) public stateObj!: CoverEntity;

  private _onPress(ev: Event): void {
    ev.stopPropagation();
    forwardHaptic(this, "light");
    this.hass.callService("cover", "toggle", {
      entity_id: this.stateObj.entity_id,
    });
  }

  protected render(): TemplateResult {
    return html`
      <ha-control-button
        .label=${this.hass.localize("ui.card.cover.press")}
        .disabled=${this.stateObj.state === UNAVAILABLE}
        @click=${this._onPress}
      >
        <ha-state-icon
          .hass=${this.hass}
          .stateObj=${this.stateObj}
        ></ha-state-icon>
      </ha-control-button>
    `;
  }

  static styles = css`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    ha-control-button {
      width: min(180px, 45vw, 30vh);
      height: min(180px, 45vw, 30vh);
      --control-button-border-radius: var(--ha-border-radius-6xl);
      --mdc-icon-size: 56px;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "ha-state-control-cover-press": HaStateControlCoverPress;
  }
}
