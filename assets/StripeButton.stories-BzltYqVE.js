import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{c as P}from"./utils-BQHNewu7.js";import{c as q}from"./index-D1SQP9Z-.js";import{r as L}from"./iframe-I5Sh8z9Q.js";import"./preload-helper-C1FmrZbK.js";const R=q("relative inline-flex items-center justify-center gap-2 font-mono text-sm uppercase tracking-wide border transition-colors overflow-hidden disabled:opacity-50 disabled:pointer-events-none",{variants:{variant:{primary:"bg-card text-foreground border-border hover:border-primary hover:text-primary",accent:"bg-primary text-primary-foreground border-primary hover:bg-card hover:text-primary",secondary:"bg-card text-foreground border-border hover:border-primary",ghost:"bg-transparent text-muted-foreground border-transparent hover:text-foreground hover:bg-muted"},size:{sm:"h-[22px] px-3 text-xs",default:"h-[28px] px-5 text-sm",lg:"h-[34px] px-7 text-base"}},defaultVariants:{variant:"primary",size:"default"}}),r=L.forwardRef(({variant:d,size:k,className:A,children:G,...I},E)=>e.jsxs("button",{ref:E,className:P(R({variant:d,size:k}),"group",A),...I,children:[e.jsx("span",{className:"relative z-10",children:G}),e.jsx("span",{className:"absolute inset-0 opacity-0 group-hover:opacity-[0.08] transition-opacity duration-150 pointer-events-none",style:{backgroundImage:"repeating-linear-gradient(45deg, transparent, transparent 4px, currentColor 4px, currentColor 5px)"},"aria-hidden":"true"})]}));r.displayName="StripeButton";try{r.displayName="StripeButton",r.__docgenInfo={description:"",displayName:"StripeButton",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/components/stripe-button.tsx",methods:[],props:{size:{defaultValue:null,declarations:[],description:"",name:"size",required:!1,tags:{},type:{name:'"sm" | "default" | "lg" | null'}},variant:{defaultValue:null,declarations:[],description:"",name:"variant",required:!1,tags:{},type:{name:'"primary" | "accent" | "secondary" | "ghost" | null'}}},tags:{}}}catch{}const J={title:"Components/Custom/StripeButton",component:r,tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","accent","secondary","ghost"]},size:{control:"select",options:["sm","default","lg"]},disabled:{control:"boolean"},children:{control:"text"}},args:{children:"Ver mais",variant:"primary",size:"default"}},t={},a={args:{variant:"accent",children:"Deploy now"}},n={args:{variant:"secondary",children:"Cancel"}},s={args:{variant:"ghost",children:"Dismiss"}},o={render:()=>e.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center"},children:[e.jsx(r,{size:"sm",children:"Small"}),e.jsx(r,{size:"default",children:"Default"}),e.jsx(r,{size:"lg",children:"Large"})]})},i={render:()=>e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[e.jsx(r,{variant:"primary",children:"Primary"}),e.jsx(r,{variant:"accent",children:"Accent"}),e.jsx(r,{variant:"secondary",children:"Secondary"}),e.jsx(r,{variant:"ghost",children:"Ghost"})]})},c={args:{disabled:!0,children:"Disabled"}};var p,l,m;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(m=(l=t.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var u,g,y;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    variant: "accent",
    children: "Deploy now"
  }
}`,...(y=(g=a.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var h,x,v;n.parameters={...n.parameters,docs:{...(h=n.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    variant: "secondary",
    children: "Cancel"
  }
}`,...(v=(x=n.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};var f,S,b;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    variant: "ghost",
    children: "Dismiss"
  }
}`,...(b=(S=s.parameters)==null?void 0:S.docs)==null?void 0:b.source}}};var B,j,z;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 12,
    alignItems: "center"
  }}>
      <StripeButton size="sm">Small</StripeButton>
      <StripeButton size="default">Default</StripeButton>
      <StripeButton size="lg">Large</StripeButton>
    </div>
}`,...(z=(j=o.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var D,_,w;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 12,
    flexWrap: "wrap"
  }}>
      <StripeButton variant="primary">Primary</StripeButton>
      <StripeButton variant="accent">Accent</StripeButton>
      <StripeButton variant="secondary">Secondary</StripeButton>
      <StripeButton variant="ghost">Ghost</StripeButton>
    </div>
}`,...(w=(_=i.parameters)==null?void 0:_.docs)==null?void 0:w.source}}};var V,C,N;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    disabled: true,
    children: "Disabled"
  }
}`,...(N=(C=c.parameters)==null?void 0:C.docs)==null?void 0:N.source}}};const K=["Default","Accent","Secondary","Ghost","Sizes","Variants","Disabled"];export{a as Accent,t as Default,c as Disabled,s as Ghost,n as Secondary,o as Sizes,i as Variants,K as __namedExportsOrder,J as default};
