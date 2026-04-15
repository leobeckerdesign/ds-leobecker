import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{I as r}from"./input-BKJzZWSQ.js";import{L as x}from"./label-wHYKJuin.js";import"./iframe-I5Sh8z9Q.js";import"./preload-helper-C1FmrZbK.js";import"./utils-BQHNewu7.js";import"./index-DyGJKanI.js";import"./index-BBh_M9Vi.js";import"./index-CAtASNdB.js";import"./index-D1SQP9Z-.js";const P={title:"Components/Primitives/Input",component:r,tags:["autodocs"],args:{placeholder:"Digite aqui..."}},a={},s={render:()=>e.jsxs("div",{style:{display:"grid",gap:8,width:320},children:[e.jsx(x,{htmlFor:"email",children:"Email"}),e.jsx(r,{id:"email",type:"email",placeholder:"leo@leobecker.com"})]})},t={args:{disabled:!0,placeholder:"Disabled"}},o={render:()=>e.jsxs("div",{style:{display:"grid",gap:12,width:320},children:[e.jsx(r,{type:"text",placeholder:"Text"}),e.jsx(r,{type:"email",placeholder:"Email"}),e.jsx(r,{type:"password",placeholder:"Password"}),e.jsx(r,{type:"number",placeholder:"Number"})]})};var l,p,i;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(i=(p=a.parameters)==null?void 0:p.docs)==null?void 0:i.source}}};var d,n,m;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 8,
    width: 320
  }}>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="leo@leobecker.com" />
    </div>
}`,...(m=(n=s.parameters)==null?void 0:n.docs)==null?void 0:m.source}}};var c,u,h;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    disabled: true,
    placeholder: "Disabled"
  }
}`,...(h=(u=t.parameters)==null?void 0:u.docs)==null?void 0:h.source}}};var y,b,g;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 12,
    width: 320
  }}>
      <Input type="text" placeholder="Text" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Input type="number" placeholder="Number" />
    </div>
}`,...(g=(b=o.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};const k=["Default","WithLabel","Disabled","Types"];export{a as Default,t as Disabled,o as Types,s as WithLabel,k as __namedExportsOrder,P as default};
