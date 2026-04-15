import{j as r}from"./jsx-runtime-BjG_zV1W.js";import{c as D}from"./index-D1SQP9Z-.js";import{c as O}from"./utils-BQHNewu7.js";const V=D("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",{variants:{variant:{default:"border-transparent bg-primary text-primary-foreground hover:bg-primary/80",secondary:"border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",destructive:"border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",outline:"text-foreground"}},defaultVariants:{variant:"default"}});function e({className:i,variant:S,...j}){return r.jsx("div",{className:O(V({variant:S}),i),...j})}try{e.displayName="Badge",e.__docgenInfo={description:"",displayName:"Badge",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/badge.tsx",methods:[],props:{variant:{defaultValue:null,declarations:[],description:"",name:"variant",required:!1,tags:{},type:{name:'"secondary" | "default" | "destructive" | "outline" | null'}}},tags:{}}}catch{}const E={title:"Components/Primitives/Badge",component:e,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","secondary","destructive","outline"]}},args:{children:"Badge"}},a={},t={args:{variant:"secondary"}},s={args:{variant:"destructive"}},n={args:{variant:"outline"}},o={render:()=>r.jsxs("div",{style:{display:"flex",gap:8},children:[r.jsx(e,{children:"Default"}),r.jsx(e,{variant:"secondary",children:"Secondary"}),r.jsx(e,{variant:"destructive",children:"Destructive"}),r.jsx(e,{variant:"outline",children:"Outline"})]})};var d,c,u;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(u=(c=a.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var l,p,g;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    variant: "secondary"
  }
}`,...(g=(p=t.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var m,v,f;s.parameters={...s.parameters,docs:{...(m=s.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    variant: "destructive"
  }
}`,...(f=(v=s.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var y,x,b;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    variant: "outline"
  }
}`,...(b=(x=n.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var h,B,_;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8
  }}>
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
}`,...(_=(B=o.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};const P=["Default","Secondary","Destructive","Outline","AllVariants"];export{o as AllVariants,a as Default,s as Destructive,n as Outline,t as Secondary,P as __namedExportsOrder,E as default};
