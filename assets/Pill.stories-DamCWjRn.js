import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{c as E}from"./utils-BQHNewu7.js";function r({active:n,className:v,children:A,...T}){return e.jsx("span",{className:E("inline-grid place-content-center h-5 px-2 border font-mono text-xs uppercase tracking-wide transition-colors",n?"bg-muted text-foreground border-border":"bg-card text-muted-foreground border-border",v),...T,children:A})}try{r.displayName="Pill",r.__docgenInfo={description:"",displayName:"Pill",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/components/pill.tsx",methods:[],props:{active:{defaultValue:null,declarations:[{fileName:"ds-leobecker/src/components/pill.tsx",name:"PillProps"}],description:"",name:"active",parent:{fileName:"ds-leobecker/src/components/pill.tsx",name:"PillProps"},required:!1,tags:{},type:{name:"boolean"}}},tags:{}}}catch{}const I={title:"Components/Custom/Pill",component:r,tags:["autodocs"],argTypes:{active:{control:"boolean"},children:{control:"text"}},args:{children:"ACTIVE",active:!1}},l={},s={args:{active:!0,children:"ACTIVE"}},a={render:()=>e.jsxs("div",{style:{display:"flex",gap:8},children:[e.jsx(r,{active:!0,children:"ALL"}),e.jsx(r,{children:"DRAFT"}),e.jsx(r,{children:"PUBLISHED"}),e.jsx(r,{children:"ARCHIVED"})]})},t={render:()=>e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(r,{children:"NEXT.JS"}),e.jsx(r,{children:"REACT"}),e.jsx(r,{active:!0,children:"TAILWIND"}),e.jsx(r,{children:"TYPESCRIPT"}),e.jsx(r,{active:!0,children:"SHADCN"})]})};var i,o,c;l.parameters={...l.parameters,docs:{...(i=l.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(c=(o=l.parameters)==null?void 0:o.docs)==null?void 0:c.source}}};var d,p,m;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    active: true,
    children: "ACTIVE"
  }
}`,...(m=(p=s.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var u,P,x;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8
  }}>
      <Pill active>ALL</Pill>
      <Pill>DRAFT</Pill>
      <Pill>PUBLISHED</Pill>
      <Pill>ARCHIVED</Pill>
    </div>
}`,...(x=(P=a.parameters)==null?void 0:P.docs)==null?void 0:x.source}}};var g,f,h;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8,
    flexWrap: "wrap"
  }}>
      <Pill>NEXT.JS</Pill>
      <Pill>REACT</Pill>
      <Pill active>TAILWIND</Pill>
      <Pill>TYPESCRIPT</Pill>
      <Pill active>SHADCN</Pill>
    </div>
}`,...(h=(f=t.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};const b=["Default","Active","Group","Filters"];export{s as Active,l as Default,t as Filters,a as Group,b as __namedExportsOrder,I as default};
