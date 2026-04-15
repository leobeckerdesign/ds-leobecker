import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{u as r,M as o}from"./blocks-DIkj_noL.js";import"./preload-helper-C1FmrZbK.js";import"./iframe-I5Sh8z9Q.js";import"./index-DyGJKanI.js";function i(s){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{title:"Introduction"}),`
`,e.jsx(n.h1,{id:"ds-leo-becker",children:"DS Leo Becker"}),`
`,e.jsx(n.p,{children:"Design system oficial da LBK Content House. Brutalista, monocromático, zero-radius por padrão. Construído em Tailwind 4 + shadcn/ui."}),`
`,e.jsx(n.h2,{id:"instalação",children:"Instalação"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`pnpm add ds-leobecker
`})}),`
`,e.jsx(n.p,{children:"No CSS raiz do seu app:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`@import "tailwindcss";
@import "ds-leobecker/theme";
`})}),`
`,e.jsxs(n.p,{children:["Aplique o modo desejado em ",e.jsx(n.code,{children:"<html>"})," ou qualquer wrapper:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<html class="dark">   <!-- default -->
<html class="light">  <!-- modo claro -->
`})}),`
`,e.jsx(n.h2,{id:"uso",children:"Uso"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { StripeButton, BadgeDot, Pill } from "ds-leobecker";

<StripeButton>Ver mais</StripeButton>
<BadgeDot>Live</BadgeDot>
<Pill>Active</Pill>
`})}),`
`,e.jsx(n.h2,{id:"princípios",children:"Princípios"}),`
`,e.jsxs(n.ol,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Zero radius"})," — cantos retos são o padrão. Pill e progress são as únicas exceções."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Mono chrome"})," — Geist Mono uppercase para toda UI chrome (labels, metas, badges)."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"1px borders"})," — sólidas para componentes, tracejadas para ritmo."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Stripe hover"})," — diagonal 45deg nos botões primários."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Accent dot"})," — ponto de 8px com blink para indicar atividade."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Texture as background"})," — padrões visuais só em fundos, nunca em primeiro plano."]}),`
`]}),`
`,e.jsx(n.h2,{id:"stack",children:"Stack"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Tailwind 4"})," — tema CSS-first via ",e.jsx(n.code,{children:"@theme inline"})]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"shadcn/ui"})," — primitivas copiadas, tematizadas automaticamente"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"5 custom components"})," — BadgeDot, StripeButton, AccentDot, BackgroundPattern, Pill"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"OKLch"})," — toda paleta em espaço de cor perceptualmente uniforme"]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Geist Sans + Geist Mono"})," — tipografia padrão"]}),`
`]}),`
`,e.jsx(n.h2,{id:"links",children:"Links"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/leobeckerdesign/ds-leobecker",rel:"nofollow",children:"GitHub"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.npmjs.com/package/ds-leobecker",rel:"nofollow",children:"npm"})}),`
`]})]})}function h(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(i,{...s})}):i(s)}export{h as default};
