import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{c as y}from"./utils-BQHNewu7.js";const b={diagonal:{image:"repeating-linear-gradient(45deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 12px)"},grid:{image:"linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",size:"24px 24px"},lines:{image:"linear-gradient(currentColor 1px, transparent 1px)",size:"1px 24px"}};function r({pattern:a="diagonal",className:j,...P}){const d=b[a];return e.jsx("div",{className:y("absolute inset-0 pointer-events-none opacity-[0.04]",j),style:{backgroundImage:d.image,backgroundSize:d.size},"aria-hidden":"true",...P})}try{r.displayName="BackgroundPattern",r.__docgenInfo={description:"",displayName:"BackgroundPattern",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/components/background-pattern.tsx",methods:[],props:{pattern:{defaultValue:{value:"diagonal"},declarations:[{fileName:"ds-leobecker/src/components/background-pattern.tsx",name:"BackgroundPatternProps"}],description:"",name:"pattern",parent:{fileName:"ds-leobecker/src/components/background-pattern.tsx",name:"BackgroundPatternProps"},required:!1,tags:{},type:{name:"enum",raw:"PatternType",value:[{value:'"grid"'},{value:'"diagonal"'},{value:'"lines"'}]}}},tags:{}}}catch{}const S={title:"Components/Custom/BackgroundPattern",component:r,tags:["autodocs"],argTypes:{pattern:{control:"select",options:["diagonal","grid","lines"]}},args:{pattern:"diagonal"}},n=({children:a})=>e.jsxs("div",{style:{position:"relative",width:320,height:180,background:"var(--background-secondary)",overflow:"hidden",border:"1px solid var(--border)"},children:[a,e.jsx("div",{style:{position:"relative",padding:24,fontFamily:"var(--font-mono)",fontSize:11,textTransform:"uppercase",letterSpacing:"0.05em",color:"var(--foreground-strong)"},children:"CONTEÚDO SOBRE TEXTURA"})]}),t={render:()=>e.jsx(n,{children:e.jsx(r,{pattern:"diagonal"})})},o={render:()=>e.jsx(n,{children:e.jsx(r,{pattern:"grid"})})},s={render:()=>e.jsx(n,{children:e.jsx(r,{pattern:"lines"})})},i={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:16},children:[e.jsx(n,{children:e.jsx(r,{pattern:"diagonal"})}),e.jsx(n,{children:e.jsx(r,{pattern:"grid"})}),e.jsx(n,{children:e.jsx(r,{pattern:"lines"})})]})};var p,c,l;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <Container>
      <BackgroundPattern pattern="diagonal" />
    </Container>
}`,...(l=(c=t.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var g,u,m;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <Container>
      <BackgroundPattern pattern="grid" />
    </Container>
}`,...(m=(u=o.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};var x,k,C;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <Container>
      <BackgroundPattern pattern="lines" />
    </Container>
}`,...(C=(k=s.parameters)==null?void 0:k.docs)==null?void 0:C.source}}};var v,f,h;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16
  }}>
      <Container><BackgroundPattern pattern="diagonal" /></Container>
      <Container><BackgroundPattern pattern="grid" /></Container>
      <Container><BackgroundPattern pattern="lines" /></Container>
    </div>
}`,...(h=(f=i.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};const T=["Diagonal","Grid","Lines","AllPatterns"];export{i as AllPatterns,t as Diagonal,o as Grid,s as Lines,T as __namedExportsOrder,S as default};
