import{d as Fe}from"./chunk-IH33LT7K.js";import{$a as m,$f as be,Aa as N,B as O,Ba as D,C as d,Cb as te,Cc as ae,Dc as g,E as V,Ec as se,Fc as le,G as r,Gc as ce,Ia as Q,Ic as de,Jb as M,Jh as Te,Kb as ie,La as L,N as v,Na as q,P as R,Qa as U,Qd as pe,Ra as J,Sa as S,Sb as ne,T as x,Ta as _,V as E,Vb as oe,Yg as ve,Zf as C,Zg as ke,_a as K,af as he,ba as k,bf as fe,bh as Se,cf as me,df as we,eh as _e,ei as u,fi as Ie,gh as w,ha as j,hh as Ae,hi as Ee,ii as Ne,ji as De,kb as Y,ki as Le,l as B,la as z,lf as ye,li as Me,ma as $,mb as X,mh as Ce,mi as Pe,na as G,pc as re,qa as h,si as Be,ta as H,ua as W,vd as p,wd as ue,xd as ge,yb as Z,yc as A,za as f,zb as ee}from"./chunk-5VY6T6AA.js";import{a as I}from"./chunk-YF5SMAQB.js";var Oe=class e{translate=r(re);preferences=r(A);document=r(v);language=this.preferences.language.asReadonly();async use(n){this.preferences.language.set(n),this.document.documentElement.lang=n,await B(this.translate.use(n))}pluralKey(n,i){return`${n}.${new Intl.PluralRules(this.language()).select(i)}`}static \u0275fac=function(i){return new(i||e)};static \u0275prov=d({token:e,factory:e.\u0275fac,providedIn:"root"})};function je(e){try{return JSON.parse(e)}catch{return}}var T=class e{folder=r(g);async migrate(){let n=new Map,i=async s=>{let a=await this.folder.list(s),l=a.filter(c=>c.kind==="file").map(c=>c.name);if(s&&!l.includes(p))for(let c of l.filter(b=>b.toLowerCase().endsWith(".json")))n.set(c,(n.get(c)??new Set).add(s));return a.filter(c=>c.kind==="directory").map(c=>c.name)};for(let s of await i(""))for(let a of await i(s))await i(`${s}/${a}`);let o=0,t=new Set;for(let[s,a]of n)for(let{folder:l,text:c}of await this.folder.readFiles(s))a.has(l)&&!t.has(l)&&me(s,je(c))&&(await this.folder.move(`${l}/${s}`,`${l}/${p}`),t.add(l),o++);return o}static \u0275fac=function(i){return new(i||e)};static \u0275prov=d({token:e,factory:e.\u0275fac,providedIn:"root"})};var F=class e{folder=r(g);applications=r(se);cv=r(ce);contactData=r(le);assets=r(de);notifier=r(C);fileNames=r(T);running=null;sync(){return this.running??=this.run().finally(()=>this.running=null),this.running}async run(){await this.fileNames.migrate();let n=[];for(let{folder:a,text:l}of await this.folder.readFiles(p)){let c=$e(l),b=c===void 0?null:fe(c);b&&n.push({folder:a,file:b})}let i=await this.applications.list(),o=ye(i,n,new Set(await this.folder.syncedIds()));for(let a of o.toApp)await this.applications.put(a);for(let{folder:a,application:l,sender:c}of o.toFolder)await this.folder.writeFile(a,p,we(he(l,c)));await this.folder.writeFile("",ue,await this.masterData());let t=new Set([...i,...o.toApp].map(a=>a.id));await this.folder.setSyncedIds([...t]),o.toApp.length>0&&this.notifier.notify("applications");let s={};for(let{folder:a,file:l}of n)s[l.application.id]??=a;for(let{folder:a,application:l}of o.toFolder)s[l.id]=a;return{imported:o.toApp.length,written:o.toFolder.length,locations:s}}async masterData(){let n={kind:ge,version:3,applications:[],cv:await this.cv.get()??null,profiles:[],contactData:await this.contactData.list(),signature:await this.assets.get("signature")??null,photo:await this.assets.get("photo")??null};return`${JSON.stringify(n,null,2)}
`}static \u0275fac=function(i){return new(i||e)};static \u0275prov=d({token:e,factory:e.\u0275fac,providedIn:"root"})};function $e(e){try{return JSON.parse(e)}catch{return}}var Ge=2e3,Dt=Ie({providedIn:"root"},Me({access:null,folderName:null,syncing:!1,failed:!1,locations:{}}),Ee(()=>({_folder:r(g),_sync:r(F),_workspace:r(Be),_notifier:r(C),_notifications:r(ae),_feedback:r(Pe),_now:r(be),_preferences:r(A),_document:r(v),_timer:{id:void 0}})),Ne(({access:e,syncing:n,failed:i,_preferences:o})=>({lastSyncAt:o.folderLastSync.asReadonly(),indicator:ee(()=>{switch(e()){case"granted":return n()?"syncing":i()?"failed":"synced";case"prompt":return"access";default:return"off"}})})),Le(e=>{let n=async()=>{u(e,{access:await e._folder.access(),folderName:await e._folder.name()})},i=async o=>{if(e.access()==="granted"){u(e,{syncing:!0});try{let t=await e._sync.sync();e._preferences.folderLastSync.set(e._now().toISOString()),u(e,{failed:!1,locations:t.locations}),o&&e._notifications.success("folder.synced",{imported:t.imported,written:t.written})}catch(t){u(e,{failed:!0}),await n(),o&&e._feedback.error(t)}finally{u(e,{syncing:!1})}}};return{refresh:n,syncNow:()=>i(!0),syncQuietly:()=>i(!1),async connect(){await e._folder.connect()&&(await n(),await i(!0))},async requestAccess(){await e._folder.requestAccess()&&(await n(),await i(!0))},async disconnect(){await e._folder.disconnect(),e._preferences.folderLastSync.set(null),u(e,{failed:!1,locations:{}}),await n()},scheduleSync(){clearTimeout(e._timer.id),e._timer.id=setTimeout(()=>{i(!1)},Ge)}}}),De({onInit(e){(async()=>(await e._workspace.whenLoaded(),await e.refresh(),await e.syncQuietly()))();let n=()=>{e._document.visibilityState==="visible"&&e.refresh().then(()=>e.syncQuietly())};e._document.addEventListener("visibilitychange",n);let i=["applications","cv","contactData","imageAssets"].map(o=>e._notifier.version(o));x(()=>{i.some(t=>t()>0)&&Z(()=>e.scheduleSync())})},onDestroy(e){clearTimeout(e._timer.id)}}));var He="tutorial-example-";function y(e,n){return new Date(e.getTime()-n*864e5).toISOString().slice(0,10)}function Pt(e){let n=(i,o,t,s,a)=>{let l=new Date(e.getTime()-a*864e5).toISOString();return{id:`${He}${i}`,title:o,data:{posting:{job:t,companyName:o},tracking:I(I({},pe()),s)},letters:{"cover-letter":i!==3,"motivation-letter":!1},createdAt:l,updatedAt:l}};return[n(1,"Beispiel GmbH","Sachbearbeitung (m/w/d)",{status:"interview",appliedOn:y(e,21),confirmedOn:y(e,19),invitedOn:y(e,6),lastContactOn:y(e,6),notes:"Gespr\xE4ch vor Ort"},6),n(2,"Muster AG","Projektassistenz (m/w/d)",{status:"applied",appliedOn:y(e,4)},4),n(3,"Nordwind e. V.","Teamleitung (m/w/d)",{status:"draft"},1)]}function Bt(e,n){let i=n.toISOString();return e==="en"?{postingText:"Beispiel GmbH is looking for a clerk (m/f/d) for order processing. You handle customer orders from enquiry to invoice, keep delivery dates and work closely with sales. Wanted: completed commercial training, confident use of spreadsheets, a careful way of working. Start: as soon as possible.",analysis:{strengths:["Commercial training: asked for, and completed according to your CV",'Three years of order processing: matches "from enquiry to invoice"'],gaps:[{gap:"Spreadsheets are asked for, your CV does not name them",hint:"If you use them daily, say so with one example"}],distinction:["You introduced a checklist that cut delivery errors: few can show that"],criteria:{value:["Which delay or error do you prevent for the company? Name one case."],skills:["Give a number: how many orders a week did you handle?"],motivation:["What draws you to this company in particular, not only to the job?"],culture:['"Close work with sales": describe how you coordinate with colleagues.'],opening:["State your earliest start date; the posting asks for it."]},createdAt:i},answers:{value:"My checklist cut wrong deliveries by half within a year.",skills:"About 120 orders a week, from enquiry to invoice."}}:{postingText:"Die Beispiel GmbH sucht eine Sachbearbeitung (m/w/d) f\xFCr die Auftragsabwicklung. Sie betreuen Kundenauftr\xE4ge von der Anfrage bis zur Rechnung, halten Liefertermine ein und arbeiten eng mit dem Vertrieb zusammen. Gew\xFCnscht: abgeschlossene kaufm\xE4nnische Ausbildung, sicherer Umgang mit Tabellenkalkulation, sorgf\xE4ltige Arbeitsweise. Eintritt: baldm\xF6glichst.",analysis:{strengths:["Kaufm\xE4nnische Ausbildung: gefordert und laut Lebenslauf abgeschlossen","Drei Jahre Auftragsabwicklung: passt zu \u201Evon der Anfrage bis zur Rechnung\u201C"],gaps:[{gap:"Tabellenkalkulation ist gefordert, dein Lebenslauf nennt sie nicht",hint:"Wenn du sie t\xE4glich nutzt, sag das mit einem Beispiel"}],distinction:["Du hast eine Checkliste eingef\xFChrt, die Lieferfehler senkte: Das k\xF6nnen wenige zeigen"],criteria:{value:["Welche Verz\xF6gerung oder welchen Fehler verhinderst du? Nenne einen Fall."],skills:["Nenne eine Zahl: Wie viele Auftr\xE4ge pro Woche hast du betreut?"],motivation:["Was reizt dich an genau diesem Unternehmen, nicht nur an der Stelle?"],culture:["\u201EEnge Arbeit mit dem Vertrieb\u201C: Beschreibe, wie du dich mit Kollegen abstimmst."],opening:["Nenne deinen fr\xFChesten Eintrittstermin; die Anzeige fragt danach."]},createdAt:i},answers:{value:"Meine Checkliste hat Falschlieferungen in einem Jahr halbiert.",skills:"Rund 120 Auftr\xE4ge pro Woche, von der Anfrage bis zur Rechnung."}}}var Ve=`
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }
`;var We=["handle"],Qe=["input"],qe=e=>({checked:e});function Ue(e,n){e&1&&Q(0)}function Je(e,n){if(e&1&&G(0,Ue,1,0,"ng-container",3),e&2){let i=q();f("ngTemplateOutlet",i.handleTemplate||i._handleTemplate)("ngTemplateOutletContext",X(2,qe,i.checked()))}}var Ke=`
    ${Ve}

    p-toggleswitch.ng-invalid.ng-dirty > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }
`,Ye={root:{position:"relative"}},Xe={root:({instance:e})=>["p-toggleswitch p-component",{"p-toggleswitch p-component":!0,"p-toggleswitch-checked":e.checked(),"p-disabled":e.$disabled(),"p-invalid":e.invalid()}],input:"p-toggleswitch-input",slider:"p-toggleswitch-slider",handle:"p-toggleswitch-handle"},Re=(()=>{class e extends Se{name="toggleswitch";style=Ke;classes=Xe;inlineStyles=Ye;static \u0275fac=(()=>{let i;return function(t){return(i||(i=E(e)))(t||e)}})();static \u0275prov=d({token:e,factory:e.\u0275fac})}return e})();var xe=new V("TOGGLESWITCH_INSTANCE"),Ze={provide:Te,useExisting:O(()=>et),multi:!0},et=(()=>{class e extends Fe{componentName="ToggleSwitch";$pcToggleSwitch=r(xe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=r(w,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;tabindex;inputId;readonly;trueValue=!0;falseValue=!1;ariaLabel;size=te();ariaLabelledBy;autofocus;onChange=new R;input;handleTemplate;_handleTemplate;focused=!1;_componentStyle=r(Re);templates;onHostClick(i){this.onClick(i)}onAfterContentInit(){this.templates.forEach(i=>{i.getType()==="handle"?this._handleTemplate=i.template:this._handleTemplate=i.template})}onClick(i){!this.$disabled()&&!this.readonly&&(this.writeModelValue(this.checked()?this.falseValue:this.trueValue),this.onModelChange(this.modelValue()),this.onChange.emit({originalEvent:i,checked:this.modelValue()}),this.input.nativeElement.focus())}onFocus(){this.focused=!0}onBlur(){this.focused=!1,this.onModelTouched()}checked(){return this.modelValue()===this.trueValue}writeControlValue(i,o){o(i),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.checked(),disabled:this.$disabled(),invalid:this.invalid()})}static \u0275fac=(()=>{let i;return function(t){return(i||(i=E(e)))(t||e)}})();static \u0275cmp=j({type:e,selectors:[["p-toggleswitch"],["p-toggleSwitch"],["p-toggle-switch"]],contentQueries:function(o,t,s){if(o&1&&U(s,We,4)(s,ve,4),o&2){let a;S(a=_())&&(t.handleTemplate=a.first),S(a=_())&&(t.templates=a)}},viewQuery:function(o,t){if(o&1&&J(Qe,5),o&2){let s;S(s=_())&&(t.input=s.first)}},hostVars:7,hostBindings:function(o,t){o&1&&L("click",function(a){return t.onHostClick(a)}),o&2&&(h("data-p-checked",t.checked())("data-p-disabled",t.$disabled())("data-p",t.dataP),K(t.sx("root")),m(t.cn(t.cx("root"),t.styleClass)))},inputs:{styleClass:"styleClass",tabindex:[2,"tabindex","tabindex",ie],inputId:"inputId",readonly:[2,"readonly","readonly",M],trueValue:"trueValue",falseValue:"falseValue",ariaLabel:"ariaLabel",size:[1,"size"],ariaLabelledBy:"ariaLabelledBy",autofocus:[2,"autofocus","autofocus",M]},outputs:{onChange:"onChange"},features:[Y([Ze,Re,{provide:xe,useExisting:e},{provide:_e,useExisting:e}]),z([w]),$],decls:5,vars:22,consts:[["input",""],["type","checkbox","role","switch",3,"focus","blur","checked","pAutoFocus","pBind"],[3,"pBind"],[4,"ngTemplateOutlet","ngTemplateOutletContext"]],template:function(o,t){o&1&&(N(0,"input",1,0),L("focus",function(){return t.onFocus()})("blur",function(){return t.onBlur()}),D(),N(2,"div",2)(3,"div",2),H(4,Je,1,4,"ng-container"),D()()),o&2&&(m(t.cx("input")),f("checked",t.checked())("pAutoFocus",t.autofocus)("pBind",t.ptm("input")),h("id",t.inputId)("required",t.required()?"":void 0)("disabled",t.$disabled()?"":void 0)("aria-checked",t.checked())("aria-labelledby",t.ariaLabelledBy)("aria-label",t.ariaLabel)("name",t.name())("tabindex",t.tabindex),k(2),m(t.cx("slider")),f("pBind",t.ptm("slider")),h("data-p",t.dataP),k(),m(t.cx("handle")),f("pBind",t.ptm("handle")),h("data-p",t.dataP),k(),W(t.handleTemplate||t._handleTemplate?4:-1))},dependencies:[oe,ne,Ce,ke,Ae,w],encapsulation:2,changeDetection:0})}return e})();export{Oe as a,Dt as b,et as c,Pt as d,Bt as e};
