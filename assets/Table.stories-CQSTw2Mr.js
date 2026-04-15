import{j as a}from"./jsx-runtime-BjG_zV1W.js";import{r as t}from"./iframe-I5Sh8z9Q.js";import{c as s}from"./utils-BQHNewu7.js";import"./preload-helper-C1FmrZbK.js";const n=t.forwardRef(({className:e,...r},o)=>a.jsx("div",{className:"relative w-full overflow-auto",children:a.jsx("table",{ref:o,className:s("w-full caption-bottom text-sm",e),...r})}));n.displayName="Table";const b=t.forwardRef(({className:e,...r},o)=>a.jsx("thead",{ref:o,className:s("[&_tr]:border-b",e),...r}));b.displayName="TableHeader";const p=t.forwardRef(({className:e,...r},o)=>a.jsx("tbody",{ref:o,className:s("[&_tr:last-child]:border-0",e),...r}));p.displayName="TableBody";const _=t.forwardRef(({className:e,...r},o)=>a.jsx("tfoot",{ref:o,className:s("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",e),...r}));_.displayName="TableFooter";const c=t.forwardRef(({className:e,...r},o)=>a.jsx("tr",{ref:o,className:s("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",e),...r}));c.displayName="TableRow";const l=t.forwardRef(({className:e,...r},o)=>a.jsx("th",{ref:o,className:s("h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",e),...r}));l.displayName="TableHead";const d=t.forwardRef(({className:e,...r},o)=>a.jsx("td",{ref:o,className:s("p-4 align-middle [&:has([role=checkbox])]:pr-0",e),...r}));d.displayName="TableCell";const m=t.forwardRef(({className:e,...r},o)=>a.jsx("caption",{ref:o,className:s("mt-4 text-sm text-muted-foreground",e),...r}));m.displayName="TableCaption";try{n.displayName="Table",n.__docgenInfo={description:"",displayName:"Table",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}try{b.displayName="TableHeader",b.__docgenInfo={description:"",displayName:"TableHeader",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}try{p.displayName="TableBody",p.__docgenInfo={description:"",displayName:"TableBody",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}try{_.displayName="TableFooter",_.__docgenInfo={description:"",displayName:"TableFooter",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}try{l.displayName="TableHead",l.__docgenInfo={description:"",displayName:"TableHead",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}try{c.displayName="TableRow",c.__docgenInfo={description:"",displayName:"TableRow",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}try{d.displayName="TableCell",d.__docgenInfo={description:"",displayName:"TableCell",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}try{m.displayName="TableCaption",m.__docgenInfo={description:"",displayName:"TableCaption",filePath:"/home/runner/work/ds-leobecker/ds-leobecker/src/ui/table.tsx",methods:[],props:{},tags:{}}}catch{}const j={title:"Components/Primitives/Table",component:n,tags:["autodocs"]},f=[{id:"NYOS-001",project:"NYOS",status:"LIVE",version:"2.4.1"},{id:"MIA-001",project:"MiaGui Vision",status:"BUILDING",version:"1.0.0-rc.2"},{id:"AUR-001",project:"Aurora",status:"MAINTENANCE",version:"3.1.0"},{id:"ZEV-001",project:"ZevenOS",status:"LIVE",version:"1.2.0"}],i={render:()=>a.jsxs(n,{children:[a.jsx(m,{children:"Projetos ativos · abril 2026"}),a.jsx(b,{children:a.jsxs(c,{children:[a.jsx(l,{children:"ID"}),a.jsx(l,{children:"Projeto"}),a.jsx(l,{children:"Status"}),a.jsx(l,{style:{textAlign:"right"},children:"Versão"})]})}),a.jsx(p,{children:f.map(e=>a.jsxs(c,{children:[a.jsx(d,{style:{fontFamily:"var(--font-mono)"},children:e.id}),a.jsx(d,{children:e.project}),a.jsx(d,{children:e.status}),a.jsx(d,{style:{textAlign:"right",fontFamily:"var(--font-mono)"},children:e.version})]},e.id))})]})};var T,h,y;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <Table>
      <TableCaption>Projetos ativos · abril 2026</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Projeto</TableHead>
          <TableHead>Status</TableHead>
          <TableHead style={{
          textAlign: "right"
        }}>Versão</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map(r => <TableRow key={r.id}>
            <TableCell style={{
          fontFamily: "var(--font-mono)"
        }}>{r.id}</TableCell>
            <TableCell>{r.project}</TableCell>
            <TableCell>{r.status}</TableCell>
            <TableCell style={{
          textAlign: "right",
          fontFamily: "var(--font-mono)"
        }}>{r.version}</TableCell>
          </TableRow>)}
      </TableBody>
    </Table>
}`,...(y=(h=i.parameters)==null?void 0:h.docs)==null?void 0:y.source}}};const w=["Default"];export{i as Default,w as __namedExportsOrder,j as default};
