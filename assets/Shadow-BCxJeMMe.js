import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{u as d,M as t}from"./blocks-DIkj_noL.js";import{t as i}from"./tokens-BP3s5YCS.js";import"./preload-helper-C1FmrZbK.js";import"./iframe-I5Sh8z9Q.js";import"./index-DyGJKanI.js";function a(s){const o={code:"code",h1:"h1",h2:"h2",hr:"hr",p:"p",strong:"strong",...d(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Foundations/Shadow"}),`
`,e.jsx(o.h1,{id:"shadow",children:"Shadow"}),`
`,e.jsxs(o.p,{children:["Sombras são usadas com restrição. Em DS brutalist, elevação é frequentemente sinalizada por ",e.jsx(o.strong,{children:"borda 1px + contraste de surface"}),", não por blur. Use shadows só pra separar camadas visualmente (popover sobre conteúdo, modal sobre backdrop)."]}),`
`,e.jsx(o.hr,{}),`
`,e.jsx(o.h2,{id:"escala",children:"Escala"}),`
`,e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:24},children:Object.entries(i.shadow).map(([r,n])=>e.jsxs("div",{style:{padding:32},children:[e.jsx("div",{style:{width:"100%",height:120,background:"var(--background-secondary)",boxShadow:n.value,border:"1px solid var(--border)"}}),e.jsxs("div",{style:{fontFamily:"var(--font-mono)",fontSize:11,textTransform:"uppercase",letterSpacing:"0.05em",marginTop:16},children:[e.jsxs("div",{style:{color:"var(--foreground-strong)"},children:["shadow-",r]}),e.jsx("div",{style:{color:"var(--foreground-muted)",marginTop:4,textTransform:"none",letterSpacing:0,fontSize:10},children:n.value})]})]},r))}),`
`,e.jsx(o.hr,{}),`
`,e.jsx(o.h2,{id:"quando-usar",children:"Quando usar"}),`
`,e.jsxs(o.p,{children:[`| Token | Uso |
| --- | --- |
| `,e.jsx(o.code,{children:"shadow-sm"}),` | Raramente. Inputs focados ou cards interativos. |
| `,e.jsx(o.code,{children:"shadow-md"}),` | Cards flutuantes dentro de layouts densos. |
| `,e.jsx(o.code,{children:"shadow-lg"}),` | Drawers, sheets deslizantes. |
| `,e.jsx(o.code,{children:"shadow-xl"}),` | Dialog/modal overlays. |
| `,e.jsx(o.code,{children:"shadow-popover"})," | Popovers, menus suspensos, tooltips. |"]})]})}function x(s={}){const{wrapper:o}={...d(),...s.components};return o?e.jsx(o,{...s,children:e.jsx(a,{...s})}):a(s)}export{x as default};
