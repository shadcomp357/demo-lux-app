import { html } from "lit";
import { customElement } from "lit/decorators.js";
import { AIUXElement, getHeaders } from "@servicenow/aiux-components-core";

@customElement('my-app-knowledge-page')
export default class RiskPage extends AIUXElement {
  static async loader(ctx) {
    const res = await fetch(`${ctx.protocol}://${ctx.hostname}/api/now/table/kb_knowledge?sysparm_fields=number%2Cshort_description%2Csys_id&sysparm_limit=10`, { headers: getHeaders(ctx) })
    return {items: (await res.json()).result ?? []}
  }

  _openRecord(event) {
    const knowledgeId = e.currentTarget;
    console.log("my-app-knolwedgeId", knowledgeId);
  }

  render() {
    const { items } = this.loaderData;
    // console.log("my-app-items: ", items);
    return html`<section class="p-4 flex flex-col gap-2">
      ${items.map((item) => html`<div class="aiux-card flex flex-row gap-2 p-4"><a class="aiux-link" href="/knowledge/${item.sys_id}">${item.number}</a><div class="">${item.short_description}</div></div>`)}
    </section>`
  }
}