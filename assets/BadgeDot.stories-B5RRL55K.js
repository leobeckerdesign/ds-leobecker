import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{c as k}from"./utils-BQHNewu7.js";import{c as F}from"./index-D1SQP9Z-.js";const P=F("inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wide",{variants:{variant:{default:"text-muted-foreground",success:"[&_.badge-dot]:bg-green-500",error:"[&_.badge-dot]:bg-red-500",warning:"[&_.badge-dot]:bg-yellow-500",info:"[&_.badge-dot]:bg-blue-500",muted:"text-muted-foreground [&_.badge-dot]:bg-muted-foreground [&_.badge-dot]:!animate-none"}},defaultVariants:{variant:"default"}});function a({label:c,variant:S,className:V,...h}){return e.jsxs("div",{className:k(P({variant:S}),V),...h,children:[e.jsx("span",{className:"badge-dot size-2 shrink-0 bg-primary animate-blink"}),e.jsx("span",{className:"text-foreground",children:c})]})}try{a.displayName="BadgeDot",a.__docgenInfo={description:"",displayName:"BadgeDot",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/components/badge-dot.tsx",methods:[],props:{label:{defaultValue:null,declarations:[{fileName:"ds-leobecker/src/components/badge-dot.tsx",name:"BadgeDotProps"}],description:"",name:"label",parent:{fileName:"ds-leobecker/src/components/badge-dot.tsx",name:"BadgeDotProps"},required:!0,tags:{},type:{name:"string"}},variant:{defaultValue:null,declarations:[],description:"",name:"variant",required:!1,tags:{},type:{name:'"default" | "success" | "error" | "warning" | "info" | "muted" | null'}}},tags:{}}}catch{}const Y={title:"Components/Custom/BadgeDot",component:a,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","success","error","warning","info","muted"]},label:{control:"text"}},args:{label:"LIVE",variant:"default"}},r={},s={args:{variant:"success",label:"DEPLOYED"}},t={args:{variant:"error",label:"FAILED"}},n={args:{variant:"warning",label:"DEGRADED"}},o={args:{variant:"info",label:"INFO"}},l={args:{variant:"muted",label:"IDLE"}},d={render:()=>e.jsxs("div",{style:{display:"flex",gap:24,flexWrap:"wrap"},children:[e.jsx(a,{label:"LIVE",variant:"default"}),e.jsx(a,{label:"DEPLOYED",variant:"success"}),e.jsx(a,{label:"FAILED",variant:"error"}),e.jsx(a,{label:"DEGRADED",variant:"warning"}),e.jsx(a,{label:"INFO",variant:"info"}),e.jsx(a,{label:"IDLE",variant:"muted"})]})};var i,u,g;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(g=(u=r.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var m,p,b;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variant: "success",
    label: "DEPLOYED"
  }
}`,...(b=(p=s.parameters)==null?void 0:p.docs)==null?void 0:b.source}}};var D,f,v;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    variant: "error",
    label: "FAILED"
  }
}`,...(v=(f=t.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var E,x,I;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    variant: "warning",
    label: "DEGRADED"
  }
}`,...(I=(x=n.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var _,L,y;o.parameters={...o.parameters,docs:{...(_=o.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    variant: "info",
    label: "INFO"
  }
}`,...(y=(L=o.parameters)==null?void 0:L.docs)==null?void 0:y.source}}};var j,w,B;l.parameters={...l.parameters,docs:{...(j=l.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    variant: "muted",
    label: "IDLE"
  }
}`,...(B=(w=l.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var N,A,O;d.parameters={...d.parameters,docs:{...(N=d.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 24,
    flexWrap: "wrap"
  }}>
      <BadgeDot label="LIVE" variant="default" />
      <BadgeDot label="DEPLOYED" variant="success" />
      <BadgeDot label="FAILED" variant="error" />
      <BadgeDot label="DEGRADED" variant="warning" />
      <BadgeDot label="INFO" variant="info" />
      <BadgeDot label="IDLE" variant="muted" />
    </div>
}`,...(O=(A=d.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};const q=["Default","Success","Error","Warning","Info","Muted","AllVariants"];export{d as AllVariants,r as Default,t as Error,o as Info,l as Muted,s as Success,n as Warning,q as __namedExportsOrder,Y as default};
