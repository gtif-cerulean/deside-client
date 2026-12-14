import{o as et}from"./handling-Bvyg5E5A.B0ln6NOF.js";import{l as at,au as it,p as c,a2 as L,K as nt,z as ot,M as rt,D as st,b3 as lt,b4 as ct}from"./eo-dash.KpYI2RVF.js";import{c as ut,u as ht}from"./useActivity-COHZMI92.DBEt-mVT.js";import{T as dt}from"./tooltip-DV3h9pMn.F9Z2E1e2.js";import"./main.Dt5b8z95.js";import{aH as b,aM as w,a3 as ft,Z as pt,a7 as _,l as C,aS as vt,au as M,i as T,k as U,U as I,W as V,ao as F,h as n,ac as E,Q as mt}from"./framework.C1s7njWy.js";import"./async-sO7iRIYH.WkMtLzrY.js";import"./utils.BpBu2a2T.js";import"./index.BlRfQdx3.js";import"./commonjsHelpers.C4iS2aBk.js";import"./main.pzQVikGb.js";import"./lit-element.BMPlKsWQ.js";import"./dispatchElementEvent.QNT0jfy5.js";import"./GeoTIFF.CdkksB_x.js";import"./intersectsextent.CHG-70oA.js";import"./util.Dhne-uB2.js";import"./XYZ.BV4H7ogB.js";import"./GeoJSON.ejrIESfp.js";import"./geoZarrRangeHelpers.Clw_Db1D.js";import"./getElement.COiK8z0h.js";import"./safeCloneValue.qA8hrvIz.js";import"./VTooltip-BxedrcSh.gkL3LvBz.js";import"./forwardRefs-bQgX5t2S.BgTrMhM-.js";import"./transition-CEsyjk3t.DC-mj1RU.js";import"./d3-scale.FoUikROO.js";var gt=".bg-surface:not(:has(.eodash-process-container)):has(.eodash-chart-wrapper:not(.fit-x-layout):not(.intrinsic-height-layout)){flex-direction:column;height:100%;display:flex;overflow:hidden}.bg-surface:not(:has(.eodash-process-container)):has(.eodash-chart-wrapper.fit-x-layout),.bg-surface:not(:has(.eodash-process-container)):has(.eodash-chart-wrapper.intrinsic-height-layout){scrollbar-gutter:stable;flex-direction:column;height:100%;display:flex;overflow:hidden auto}",yt=".eodash-chart-wrapper[data-v-df078238]{flex-direction:column;flex:1 1 0;min-width:0;height:100%;min-height:180px;display:flex;position:relative;overflow:hidden}.eodash-chart-wrapper.fit-x-layout[data-v-df078238],.eodash-chart-wrapper.intrinsic-height-layout[data-v-df078238]{flex:none;overflow:visible;height:auto!important}.eodash-chart-wrapper.fit-x-maximized[data-v-df078238]{box-sizing:border-box;background:#00000008;align-items:center;padding:16px 10%}.chart-frame[data-v-df078238]{contain:size layout;box-sizing:border-box;flex-direction:column;flex:1 1 0;min-width:0;min-height:0;display:flex;position:relative;overflow:hidden}.chart-frame.fit-x-layout[data-v-df078238]{contain:none;flex:none;min-height:180px;overflow:visible;height:auto!important}.chart-frame.intrinsic-height-layout[data-v-df078238]{contain:none;flex:none;min-height:0;overflow-y:hidden;height:auto!important}.chart-frame.intrinsic-width-layout[data-v-df078238]{scrollbar-width:thin;contain:none;overflow-x:auto}.eodash-chart-wrapper.fit-x-maximized .chart-frame[data-v-df078238]{background:#fff;border-radius:8px;width:100%;max-width:900px;box-shadow:0 4px 15px #0000001a}eox-chart[data-v-df078238]{flex:1 1 0;min-width:0;min-height:0;display:block;overflow:hidden}eox-chart.fit-x-layout[data-v-df078238]{flex:none;height:var(--fit-height)!important}eox-chart.intrinsic-height-layout[data-v-df078238]{flex:none;overflow:visible;height:auto!important}eox-chart.intrinsic-width-layout[data-v-df078238]{min-width:100%;overflow:visible;width:max-content!important}.eodash-chart-bindings[data-v-df078238]{box-sizing:border-box;z-index:2;background:#ffffffd9;border-radius:6px;flex-wrap:wrap;flex:none;align-items:center;gap:4px 12px;min-height:25px;margin-top:-25px;padding:4px 12px 6px;display:flex}.eodash-chart-bindings[data-v-df078238]:empty{min-height:0;margin-top:0;padding:0;display:none}.eodash-chart-bindings[data-v-df078238] .vega-bind{flex-wrap:wrap;align-items:center;gap:6px;max-width:100%;font-size:.85rem;display:flex}.eodash-chart-bindings[data-v-df078238] select,.eodash-chart-bindings[data-v-df078238] input{appearance:auto;border:1px solid rgba(var(--v-theme-on-surface,0, 0, 0), .25);background-color:rgb(var(--v-theme-surface,255, 255, 255));max-width:100%;color:rgb(var(--v-theme-on-surface,0, 0, 0));border-radius:4px;padding:2px 6px}.chart-toggle[data-v-df078238]{z-index:2;cursor:pointer;position:absolute;top:8px;right:46px}",xt={viewBox:"0 0 20 20",width:"20",height:"20","aria-hidden":"true"},bt=["d"],wt=[".spec",".dataValues",".opt"],_t=`
  * {
    box-sizing: border-box !important;
  }
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) {
    display: block !important;
    height: 100% !important;
    overflow-y: hidden !important;
  }
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) #vis,
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) .chart-container,
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) .vega-embed,
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) .vega-embed .chart-wrapper {
    height: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    overflow-y: hidden !important;
  }
  :host(:not(.intrinsic-width-layout):not(.fit-x-layout)) {
    width: 100% !important;
    overflow-x: hidden !important;
  }
  :host(:not(.intrinsic-width-layout):not(.fit-x-layout)) #vis,
  :host(:not(.intrinsic-width-layout):not(.fit-x-layout)) .chart-container,
  :host(:not(.intrinsic-width-layout):not(.fit-x-layout)) .vega-embed,
  :host(:not(.intrinsic-width-layout):not(.fit-x-layout)) .vega-embed .chart-wrapper {
    width: 100% !important;
    overflow-x: hidden !important;
  }
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) .vega-embed > canvas,
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) .vega-embed > svg,
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) .vega-embed > .chart-wrapper > canvas,
  :host(:not(.intrinsic-height-layout):not(.fit-x-layout)) .vega-embed > .chart-wrapper > svg {
    max-height: 100% !important;
  }
  :host(:not(.intrinsic-width-layout)) .vega-embed > canvas,
  :host(:not(.intrinsic-width-layout)) .vega-embed > svg,
  :host(:not(.intrinsic-width-layout)) .vega-embed > .chart-wrapper > canvas,
  :host(:not(.intrinsic-width-layout)) .vega-embed > .chart-wrapper > svg {
    max-width: 100% !important;
  }
  .vega-embed > canvas,
  .vega-embed > svg,
  .vega-embed > .chart-wrapper > canvas,
  .vega-embed > .chart-wrapper > svg {
    display: block !important;
  }
  .vega-embed .vega-actions {
    right: 0 !important;
  }
  .vega-embed .vega-actions::before {
    right: 5px !important;
  }
  .vega-embed .vega-actions::after {
    right: 6px !important;
  }
  .vega-embed .vega-actions .vega-fullscreen,
  .vega-embed > .vega-fullscreen-close {
    display: none !important;
  }
  .vega-bindings:empty {
    display: none !important;
  }
`,Qt=at({__name:"EodashChart",props:{enableCompare:{type:Boolean,default:!1},vegaEmbedOptions:{type:Object,default(){return{actions:{fullscreen:!1}}}}},setup(v){const q=ht(),O=ut((t,e)=>t.detail.element==="eox-chart"&&t.detail.action==="click:item"&&t.detail.payload===e),J=t=>O.intercept(t),K=async t=>{const e=L.value,a=et(t),i=L.value,s=v.enableCompare?"compare":"primary";t.isUser===!0&&i!==e&&O.mark(t.detail),await a,t.isUser===!0&&i!==e&&q("date-change",{source:"chart",datetime:i,previousDatetime:e},t,s)},u=n(()=>v.enableCompare?nt.value:ot.value),o=n(()=>v.enableCompare?rt.value:st.value);function R(t){return t==="image"?!0:t&&typeof t=="object"&&"type"in t?t.type==="image":!1}function $(t){if(!t||typeof t!="object")return!1;const e=t;return R(e.mark)?!0:Array.isArray(e.layer)?e.layer.some(a=>!!a&&typeof a=="object"&&R(a.mark)):!1}const P=n(()=>$(o.value)),r=n(()=>{const t=o.value;if(!t||typeof t!="object")return!1;const e=t.autosize;return(e==="fit-x"||!!e&&typeof e=="object"&&e.type==="fit-x")&&P.value}),W=n(()=>{const t=o.value;if(!t||typeof t!="object")return!1;const e=t;return"vconcat"in e||"hconcat"in e||"concat"in e||"facet"in e||"repeat"in e}),h=n(()=>{if(r.value)return!1;const t=o.value;if(!t||typeof t!="object")return!1;const e=t;return typeof e.height=="number"||e.height==="step"||typeof e.height=="object"&&e.height!==null?!0:W.value}),l=n(()=>{if(r.value)return!1;const t=o.value;if(!t||typeof t!="object")return!1;const e=t;return typeof e.width=="number"||e.width==="step"||typeof e.width=="object"&&e.width!==null?!0:W.value&&e.width!=="container"}),k=n(()=>{const t=o.value;if(!t)return!1;let e=!1;const a=i=>{if(e||!i||typeof i!="object")return;const s=i;if("bind"in s&&typeof s.bind=="object"&&s.bind!==null&&"input"in s.bind){e=!0;return}Object.values(s).forEach(a)};return a(t),e}),m=E(null),B=E(0),z=b("container"),A=b("frame"),d=b("bindingsEl"),g=b("eoxChartRef");function Q(t){if(t.actions===!0)return{...t,actions:{fullscreen:!1}};if(typeof t.actions=="object"&&t.actions!==null){const e=t.actions;if(e.fullscreen!==!1)return{...t,actions:{...e,fullscreen:!1}}}return t}const X=n(()=>{const t=Q(v.vegaEmbedOptions);return k.value&&d.value&&t.bind===void 0?{...t,bind:d.value}:t});w([k,u,o],([t,e,a])=>{(!t||!e||!a)&&d.value&&d.value.replaceChildren()},{flush:"post"});function Y(t){if(!t.isTrusted&&t.isUser!==!0)return;const e=t.target;if(!(e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement))return;const a=e instanceof HTMLInputElement&&e.type==="checkbox"?e.checked:e.value,i=g.value??z.value;i&&i.dispatchEvent(new CustomEvent("eox:activity",{detail:{element:"eox-chart",action:"change:binding",payload:{name:e.getAttribute("name")||e.getAttribute("id")||e.className,value:a},originalEvent:t},bubbles:!0,composed:!0}))}function H(t){if(t!=null&&t.shadowRoot&&!t.shadowRoot.querySelector("#eodash-chart-styles")){const e=document.createElement("style");e.id="eodash-chart-styles",e.textContent=_t,t.shadowRoot.appendChild(e)}}w(g,t=>{H(t)},{flush:"post"});function Z(t,e){let a=D(t);if(a)return a;if(e&&typeof e=="object"&&"data"in e){const i=e.data;if(i&&Array.isArray(i.values)&&(a=D(i.values),a))return a}return null}function D(t){if(!Array.isArray(t)||t.length===0)return null;const e=t[0];if(!e||typeof e!="object")return null;for(const a of Object.keys(e)){const i=e[a];if(typeof i=="string"&&(i.startsWith("http")||i.startsWith("/")))return i}return null}const S=E(1.414),j=E(400);w([u,o],([t,e])=>{const a=Z(t,e);if(!a)return;const i=new Image;i.onload=()=>{i.naturalWidth>0&&i.naturalHeight>0&&(S.value=i.naturalHeight/i.naturalWidth)},i.src=a},{immediate:!0});const y=n(()=>Math.round(j.value*S.value));function x(){const t=z.value;if(t){const e=A.value??t.querySelector(".chart-frame"),a=Math.round((e?e.clientWidth:t.clientWidth)||400);Math.abs(j.value-a)>2&&(j.value=a)}}w([o,S,()=>r.value?y.value:0],([t])=>{if(!t){m.value=null;return}const e=JSON.parse(JSON.stringify(t)),a=t;typeof a.width=="number"||a.width==="step"||typeof a.width=="object"&&a.width!==null?e.width=a.width:l.value||(e.width="container"),r.value?e.height=y.value:typeof a.height=="number"||a.height==="step"||typeof a.height=="object"&&a.height!==null?e.height=a.height:h.value||(e.height="container"),mt(()=>{m.value=e})},{immediate:!0});let f=null,p=null;ft(()=>{const t=z.value;if(!t)return;x(),window.addEventListener("resize",x),typeof ResizeObserver<"u"&&A.value&&(p=new ResizeObserver(()=>{r.value&&x()}),p.observe(A.value)),H(g.value);const e=it(t);e&&(f=new MutationObserver(()=>{getComputedStyle(e).display!=="none"&&(B.value=Math.random())}),f.observe(e,{attributes:!0,attributeFilter:["style","class"]}))}),pt(()=>{window.removeEventListener("resize",x),p==null||p.disconnect(),f==null||f.disconnect()});const G=n(()=>r.value?{"--fit-height":`${y.value}px`,height:`${y.value}px`,width:"100%"}:{height:h.value?"auto":"100%",width:l.value?"max-content":"100%",...l.value?{minWidth:"100%"}:{}}),N=n(()=>c.value?lt:ct);function tt(){c.value=!c.value}return(t,e)=>(_(),C("div",{ref:"container",class:I(["eodash-chart-wrapper",{"fit-x-layout":r.value,"intrinsic-height-layout":h.value,"intrinsic-width-layout":l.value,maximized:M(c),"fit-x-maximized":r.value&&M(c)}])},[u.value&&o.value?vt((_(),C("button",{key:0,class:"chart-toggle",onClick:tt},[(_(),C("svg",xt,[T("path",{d:N.value},null,8,bt)]))])),[[dt,M(c)?"Minimize":"Maximize"]]):U("v-if",!0),T("div",{ref:"frame",class:I(["chart-frame",{"fit-x-layout":r.value,"intrinsic-height-layout":h.value,"intrinsic-width-layout":l.value}]),style:V({paddingBottom:k.value?"25px":"0px"})},[u.value&&m.value?(_(),C("eox-chart",{key:B.value,ref_key:"eoxChartRef",ref:g,".spec":F(m.value),".dataValues":F(u.value),style:V(G.value),class:I({"fit-x-layout":r.value,"intrinsic-height-layout":h.value,"intrinsic-width-layout":l.value}),".opt":X.value,"onClick:item":K,"onEox:activity":J},null,46,wt)):U("v-if",!0)],6),T("div",{ref_key:"bindingsEl",ref:d,class:"eodash-chart-bindings",onChange:Y},null,544)],2))}},[["styles",[gt,yt]],["__scopeId","data-v-df078238"]]);export{Qt as default};
