import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { AIUXElement, decorators } from "@servicenow/aiux-components-core";

const { acl, order } = decorators;

@customElement('my-demo-app-itil-user-incident-page')
@order(10)
@acl([{ decision: "allow_if", roles: ["itil"] }])
export default class ItilUserIncidentPage extends AIUXElement {
  render() {
    return html`<p>ITIL User Incident List</p>`;
    }
}