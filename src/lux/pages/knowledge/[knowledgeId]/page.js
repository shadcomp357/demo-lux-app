import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { AIUXElement, getHeaders } from "@servicenow/aiux-components-core"
import "@servicenow/aiux-components-control"

@customElement('my-app-knowledge-record-page')
export default class KnowledgeRecordPage extends AIUXElement {

  static async loader(ctx) {
    const { knowledgeId } = ctx.params;
    const res = await fetch(`${ctx.protocol}://${ctx.hostname}/api/now/table/kb_knowledge/${knowledgeId}?sysparm_fields=number%2Cshort_description%2Ctext`, { headers: getHeaders(ctx) })
    return (await res.json()).result ?? {};
  }

  render() {
    const { number, short_description, text } = this.loaderData;
    // console.log("my-app-knowledge-text", JSON.stringify(text));
    return html`<div class="aiux-card m-8">
          <div class="aiux-card-body flex flex-col gap-2">
          <h1>${number}</h1>
          <aiux-control-rich-text .value=${text ?? ''} height="0"></aiux-control-rich-text>
          </div>
          </div>`
  }
}