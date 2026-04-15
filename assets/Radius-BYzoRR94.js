import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{u as i,M as t}from"./blocks-DIkj_noL.js";import"./preload-helper-C1FmrZbK.js";import"./iframe-I5Sh8z9Q.js";import"./index-DyGJKanI.js";function n(a){const r={h1:"h1",h2:"h2",hr:"hr",li:"li",p:"p",strong:"strong",ul:"ul",...i(),...a.components};return e.jsxs(e.Fragment,{children:[e.jsx(t,{title:"Foundations/Radius"}),`
`,e.jsx(r.h1,{id:"radius",children:"Radius"}),`
`,e.jsxs(r.p,{children:[e.jsx(r.strong,{children:"Zero radius por padrão."})," Brutalist. Cantos retos comunicam precisão e intenção arquitetônica."]}),`
`,e.jsx(r.p,{children:"As únicas exceções são:"}),`
`,e.jsxs(r.ul,{children:[`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Pill"})," — toggle, avatar, status pill"]}),`
`,e.jsxs(r.li,{children:[e.jsx(r.strong,{children:"Progress"})," — barras de progresso"]}),`
`]}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"escala",children:"Escala"}),`
`,e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:16},children:[{name:"none",value:"0",usage:"padrão"},{name:"sm",value:"calc(var(--radius) - 4px)",usage:"raramente"},{name:"md",value:"calc(var(--radius) - 2px)",usage:"raramente"},{name:"lg",value:"var(--radius)",usage:"base = 0"},{name:"xl",value:"calc(var(--radius) + 4px)",usage:"toggles"},{name:"full",value:"9999px",usage:"pill, avatar"}].map(s=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:"100%",height:80,background:"var(--primary)",borderRadius:s.value,border:"1px solid var(--border)"}}),e.jsxs("div",{style:{fontFamily:"var(--font-mono)",fontSize:11,textTransform:"uppercase",letterSpacing:"0.05em",marginTop:8},children:[e.jsx("div",{style:{color:"var(--foreground-strong)"},children:s.name}),e.jsx("div",{style:{color:"var(--foreground-muted)"},children:s.usage})]})]},s.name))}),`
`,e.jsx(r.hr,{}),`
`,e.jsx(r.h2,{id:"filosofia",children:"Filosofia"}),`
`,e.jsx(r.p,{children:"Radius é uma decisão de personalidade. Zero é deliberado: transmite autoridade, utilidade, engenharia. Forma segue função."}),`
`,e.jsxs(r.p,{children:["Botões, cards, inputs, dialogs → ",e.jsx(r.strong,{children:"0"}),`.
Elementos circulares (avatar, dot, pill) → `,e.jsx(r.strong,{children:"full"}),`.
Progresso → `,e.jsx(r.strong,{children:"xl"})," (leve curvatura pra suavizar a trajetória)."]})]})}function x(a={}){const{wrapper:r}={...i(),...a.components};return r?e.jsx(r,{...a,children:e.jsx(n,{...a})}):n(a)}export{x as default};
