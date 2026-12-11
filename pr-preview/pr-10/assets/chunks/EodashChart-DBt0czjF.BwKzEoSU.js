import{o as F}from"./handling-Bvyg5E5A.BvfQTwFL.js";import{l as j,au as J,p as s,a2 as E,K,z as $,M as P,D as Q,b3 as X,b4 as Z}from"./eo-dash.B1tEtE6J.js";import{c as G,u as Y}from"./useActivity-COHZMI92.DYNsu-Pt.js";import{T as tt}from"./tooltip-DV3h9pMn.BjHXgZ8X.js";import"./main.bkjirgQX.js";import{aM as S,aH as et,a3 as at,Z as rt,a7 as p,l as h,aS as it,au as b,i as A,k as M,U as _,W as I,ao as W,h as i,ac as m,Q as ot}from"./framework.C-7C1gzj.js";import"./async-sO7iRIYH.CaUFcTbS.js";import"./utils.BpBu2a2T.js";import"./index.BlRfQdx3.js";import"./commonjsHelpers.C4iS2aBk.js";import"./main.ZYtDAgt0.js";import"./lit-element.BMPlKsWQ.js";import"./dispatchElementEvent.Bo2C1VcW.js";import"./GeoTIFF.Ct62_rnj.js";import"./intersectsextent.CHG-70oA.js";import"./util.Dhne-uB2.js";import"./XYZ.BV4H7ogB.js";import"./GeoJSON.ejrIESfp.js";import"./geoZarrRangeHelpers.Clw_Db1D.js";import"./getElement.COiK8z0h.js";import"./safeCloneValue.qA8hrvIz.js";import"./VTooltip-BxedrcSh.DuPMXr4B.js";import"./forwardRefs-bQgX5t2S.23TSrz1l.js";import"./transition-CEsyjk3t.B81DP0fY.js";import"./d3-scale.FoUikROO.js";var nt=".bg-surface:not(:has(.eodash-process-container)):has(.eodash-chart-wrapper){flex-direction:column;height:100%;display:flex}",st=".eodash-chart-wrapper[data-v-12f2427c]{flex-direction:column;flex-grow:1;height:100%;min-height:180px;display:flex;position:relative}.eodash-chart-wrapper.fit-x-layout[data-v-12f2427c]{height:auto!important}.eodash-chart-wrapper.fit-x-maximized[data-v-12f2427c]{background:#00000008;align-items:center;padding:16px 10%;overflow-y:auto}.chart-frame[data-v-12f2427c]{flex-direction:column;flex-grow:1;min-height:180px;display:flex;position:relative}.chart-frame.fit-x-layout[data-v-12f2427c]{height:auto!important}.eodash-chart-wrapper.fit-x-maximized .chart-frame[data-v-12f2427c]{background:#fff;border-radius:8px;width:100%;max-width:900px;box-shadow:0 4px 15px #0000001a}eox-chart[data-v-12f2427c]{flex-grow:1;min-height:0}eox-chart.fit-x-layout[data-v-12f2427c]{height:var(--fit-height)!important}.chart-toggle[data-v-12f2427c]{z-index:2;cursor:pointer;position:absolute;top:8px;right:46px}",lt={viewBox:"0 0 20 20",width:"20",height:"20","aria-hidden":"true"},ut=["d"],ct=[".spec",".dataValues",".opt"],Tt=j({__name:"EodashChart",props:{enableCompare:{type:Boolean,default:!1},vegaEmbedOptions:{type:Object,default(){return{actions:!0}}}},setup(u){const B=Y(),C=G((t,e)=>t.detail.element==="eox-chart"&&t.detail.action==="click:item"&&t.detail.payload===e),O=t=>C.intercept(t),D=async t=>{const e=E.value,r=F(t),a=E.value,q=u.enableCompare?"compare":"primary";t.isUser===!0&&a!==e&&C.mark(t.detail),await r,t.isUser===!0&&a!==e&&B("date-change",{source:"chart",datetime:a,previousDatetime:e},t,q)},c=i(()=>u.enableCompare?K.value:$.value),o=i(()=>u.enableCompare?P.value:Q.value);function R(t){var e;return t?t.mark==="image"||((e=t.mark)==null?void 0:e.type)==="image"?!0:Array.isArray(t.layer)?t.layer.some(r=>{var a;return r.mark==="image"||((a=r.mark)==null?void 0:a.type)==="image"}):!1:!1}const T=i(()=>R(o.value)),n=i(()=>{var e;const t=o.value;return t?(t.autosize==="fit-x"||((e=t.autosize)==null?void 0:e.type)==="fit-x")&&T.value:!1}),U=i(()=>{const t=o.value;if(!t)return!1;let e=!1;const r=a=>{if(!(e||!a||typeof a!="object")){if("bind"in a&&typeof a.bind=="object"&&a.bind!==null&&"input"in a.bind){e=!0;return}Object.values(a).forEach(r)}};return r(t),e}),d=m(null);function H(t,e){let r=k(t);return r||e&&e.data&&Array.isArray(e.data.values)&&(r=k(e.data.values),r)?r:null}function k(t){if(!Array.isArray(t)||t.length===0)return null;const e=t[0];if(!e||typeof e!="object")return null;for(const r of Object.keys(e)){const a=e[r];if(typeof a=="string"&&(a.startsWith("http")||a.startsWith("/")))return a}return null}const f=m(1.414),v=m(400);S([c,o],([t,e])=>{const r=H(t,e);if(!r)return;const a=new Image;a.onload=()=>{a.naturalWidth>0&&a.naturalHeight>0&&(f.value=a.naturalHeight/a.naturalWidth)},a.src=r},{immediate:!0});const g=i(()=>Math.round(v.value*f.value));function x(){const t=z.value;if(t){const e=t.querySelector(".chart-frame"),r=Math.round((e?e.clientWidth:t.clientWidth)||400);Math.abs(v.value-r)>2&&(v.value=r)}}S([o,f],([t])=>{if(!t){d.value=null;return}const e=JSON.parse(JSON.stringify(t));e.width="container";const r=t;n.value?e.height=g.value:typeof r.height=="number"?e.height=r.height:e.height="container",ot(()=>{d.value=e,y.value=Math.random(),setTimeout(()=>{window.dispatchEvent(new Event("resize"))},150)})},{immediate:!0});const y=m(0),z=et("container");let l=null,w=null;at(()=>{const t=z.value;if(!t)return;x(),window.addEventListener("resize",x),w=window.setInterval(()=>{if(t){const r=t.querySelector("eox-chart");if(r&&r.shadowRoot&&!r.shadowRoot.querySelector("#eodash-chart-styles")){const a=document.createElement("style");a.id="eodash-chart-styles",a.innerHTML=`
            * {
              box-sizing: border-box !important;
            }
            #vis {
              min-height: 100px !important;
              flex: 1 1 auto !important;
            }
            :host, .vega-embed {
              display: flex !important;
              flex-direction: column !important;
              height: 100% !important;
              padding: 0 !important;
              margin: 0 !important;
            }
            .vega-bindings {
              flex: 0 0 auto !important;
              display: flex !important;
              flex-wrap: wrap;
              gap: 2px !important;
              background: rgba(255, 255, 255, 0.85);
              padding: 6px 12px !important;
              border-radius: 6px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.15);
              margin: 0 !important;
              margin-top: -10px !important;
              z-index: 10;
            }
            .vega-bindings:empty {
              display: none !important;
            }
            .vega-embed > canvas, .vega-embed > svg {
              height: 100% !important;
              max-width: 100% !important;
              object-fit: contain;
            }
            .vega-bind {
              display: flex;
              align-items: center;
              gap: 6px;
              margin-bottom: 0 !important;
            }
          `,r.shadowRoot.appendChild(a)}}},200);const e=J(t);e&&(l=new MutationObserver(async()=>{getComputedStyle(e).display!=="none"&&(y.value=Math.random())}),l.observe(e,{attributes:!0,attributeFilter:["style","class"]}))}),rt(()=>{window.removeEventListener("resize",x),l==null||l.disconnect(),w&&window.clearInterval(w)});const L=i(()=>n.value?{"--fit-height":`${g.value}px`,height:`${g.value}px`,width:"100%"}:{height:"100%",width:"100%"}),N=i(()=>s.value?X:Z);function V(){s.value=!s.value}return(t,e)=>(p(),h("div",{ref:"container",class:_(["eodash-chart-wrapper",{"fit-x-layout":n.value,maximized:b(s),"fit-x-maximized":n.value&&b(s)}])},[c.value&&o.value?it((p(),h("button",{key:0,class:"chart-toggle",onClick:V},[(p(),h("svg",lt,[A("path",{d:N.value},null,8,ut)]))])),[[tt,b(s)?"Minimize":"Maximize"]]):M("v-if",!0),A("div",{class:_(["chart-frame",{"fit-x-layout":n.value}]),style:I({paddingBottom:U.value?"25px":"0px"})},[c.value&&d.value?(p(),h("eox-chart",{key:y.value,".spec":W(d.value),".dataValues":W(c.value),style:I(L.value),class:_({"fit-x-layout":n.value}),".opt":u.vegaEmbedOptions,"onClick:item":D,"onEox:activity":O},null,46,ct)):M("v-if",!0)],6)],2))}},[["styles",[nt,st]],["__scopeId","data-v-12f2427c"]]);export{Tt as default};
