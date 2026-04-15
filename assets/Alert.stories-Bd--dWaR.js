import{j as e}from"./jsx-runtime-BjG_zV1W.js";import{r as n}from"./iframe-I5Sh8z9Q.js";import{c as x}from"./index-D1SQP9Z-.js";import{c}from"./utils-BQHNewu7.js";import"./preload-helper-C1FmrZbK.js";const _=x("relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",{variants:{variant:{default:"bg-background text-foreground",destructive:"border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"}},defaultVariants:{variant:"default"}}),t=n.forwardRef(({className:r,variant:s,...a},h)=>e.jsx("div",{ref:h,role:"alert",className:c(_({variant:s}),r),...a}));t.displayName="Alert";const o=n.forwardRef(({className:r,...s},a)=>e.jsx("h5",{ref:a,className:c("mb-1 font-medium leading-none tracking-tight",r),...s}));o.displayName="AlertTitle";const i=n.forwardRef(({className:r,...s},a)=>e.jsx("div",{ref:a,className:c("text-sm [&_p]:leading-relaxed",r),...s}));i.displayName="AlertDescription";try{t.displayName="Alert",t.__docgenInfo={description:"",displayName:"Alert",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/alert.tsx",methods:[],props:{variant:{defaultValue:null,declarations:[],description:"",name:"variant",required:!1,tags:{},type:{name:'"default" | "destructive" | null'}}},tags:{}}}catch{}try{o.displayName="AlertTitle",o.__docgenInfo={description:"",displayName:"AlertTitle",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/alert.tsx",methods:[],props:{},tags:{}}}catch{}try{i.displayName="AlertDescription",i.__docgenInfo={description:"",displayName:"AlertDescription",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/alert.tsx",methods:[],props:{},tags:{}}}catch{}const N={title:"Components/Primitives/Alert",component:t,tags:["autodocs"],argTypes:{variant:{control:"select",options:["default","destructive"]}}},l={render:()=>e.jsxs(t,{style:{maxWidth:480},children:[e.jsx(o,{children:"Release shipped"}),e.jsx(i,{children:"ds-leobecker@0.2.0 publicado. Storybook live em leobeckerdesign.github.io/ds-leobecker."})]})},d={render:()=>e.jsxs(t,{variant:"destructive",style:{maxWidth:480},children:[e.jsx(o,{children:"Build falhou"}),e.jsx(i,{children:"Erro de tipagem em src/ui/form.tsx — verifique os imports."})]})};var p,m,u;l.parameters={...l.parameters,docs:{...(p=l.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <Alert style={{
    maxWidth: 480
  }}>
      <AlertTitle>Release shipped</AlertTitle>
      <AlertDescription>
        ds-leobecker@0.2.0 publicado. Storybook live em leobeckerdesign.github.io/ds-leobecker.
      </AlertDescription>
    </Alert>
}`,...(u=(m=l.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var f,g,v;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <Alert variant="destructive" style={{
    maxWidth: 480
  }}>
      <AlertTitle>Build falhou</AlertTitle>
      <AlertDescription>
        Erro de tipagem em src/ui/form.tsx — verifique os imports.
      </AlertDescription>
    </Alert>
}`,...(v=(g=d.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};const j=["Default","Destructive"];export{l as Default,d as Destructive,j as __namedExportsOrder,N as default};
