import{d as Z,v as ee}from"./chunk-SWL5RZ6I.js";import{Jd as X,dd as Y,h as U,nd as G,qd as Q,rd as J,xd as w,yd as W}from"./chunk-WXMSG327.js";import{Db as x,Fb as C,Hb as f,Ib as N,Jb as D,La as r,N as L,O as T,Pb as H,Qb as K,R as S,Rb as P,T as o,Tb as E,Vb as d,Wb as O,Xb as R,Y as v,Z as g,Za as p,ba as A,bb as V,ca as B,cb as j,fc as _,ja as y,kb as z,na as F,nb as M,ob as k,sc as m,tb as u,ub as s,vb as c,vc as $,wb as I,wc as a,xc as q}from"./chunk-FFXROS7R.js";var ue=["field"];function ce(l,t){if(l&1){let e=x();s(0,"button",3),C("click",function(){v(e);let i=f();return g(i.stepBy(i.inline()?-1:1))}),I(1,"i"),c()}if(l&2){let e=f();d(e.stepButtonClass+(e.inline()?" w-11 shrink-0 rounded-s-md border-e-0":" h-8 rounded-t-md border-b-0")),u("disabled",e.disabled()),r(),d((e.inline()?"pi pi-minus":"pi pi-plus")+" text-xs")}}function be(l,t){if(l&1){let e=x();s(0,"button",3),C("click",function(){v(e);let i=f();return g(i.stepBy(i.inline()?1:-1))}),I(1,"i"),c()}if(l&2){let e=f();d(e.stepButtonClass+(e.inline()?" w-11 shrink-0 rounded-e-md border-s-0":" h-8 rounded-b-md border-t-0")),u("disabled",e.disabled()),r(),d((e.inline()?"pi pi-plus":"pi pi-minus")+" text-xs")}}function te(l){let t=l.trim().replace(/\s/g,"");if(t==="")return null;let e=t.replace(",",".");return/^-?(\d+\.?\d*|\.\d+)$/.test(e)?Number(e):Number.NaN}function ne(l,t,e,n){let i=10**n;return Math.min(e,Math.max(t,Math.round(l*i)/i))}var le=class l{locale=o(X).locale;document=o(A);field=q.required("field");min=a(0);max=a(9999);maxFractionDigits=a(0);step=a(1);ariaLabel=a(null);inputId=a(null);invalid=a(!1);size=a("small");buttons=a(!1);buttonLayout=a("stacked");enterKeyHint=a(null);entered=$();inline=m(()=>this.buttons()&&this.buttonLayout()==="inline");stepButtonClass="flex items-center justify-center border border-surface-300 bg-surface-50 text-muted-color hover:bg-emphasis disabled:opacity-50 dark:border-surface-600 dark:bg-surface-800";value=y(null);disabled=y(!1);text=y("");format=m(()=>new Intl.NumberFormat(this.locale(),{maximumFractionDigits:this.maxFractionDigits(),useGrouping:!1}));onChange=()=>{};onTouched=()=>{};justFocused=!1;constructor(){let t=this.document,e=t.defaultView,n=i=>{i.type==="visibilitychange"&&t.visibilityState!=="hidden"||t.activeElement===this.field().nativeElement&&this.commit()};for(let i of["visibilitychange","pagehide"])e?.addEventListener(i,n,{capture:!0});o(B).onDestroy(()=>{for(let i of["visibilitychange","pagehide"])e?.removeEventListener(i,n,{capture:!0})})}writeValue(t){this.value.set(t??null),this.text.set(this.display(t??null))}registerOnChange(t){this.onChange=t}registerOnTouched(t){this.onTouched=t}setDisabledState(t){this.disabled.set(t)}selectAll(){this.justFocused=!0;let t=this.field().nativeElement;t.select(),setTimeout(()=>{t.ownerDocument.activeElement===t&&t.select()})}keepSelection(t){this.justFocused&&t.preventDefault(),this.justFocused=!1}flush(){this.document.activeElement===this.field().nativeElement&&this.commit()}commit(){this.justFocused=!1;let t=te(this.text()),e=null;t!==null&&(e=Number.isNaN(t)?this.value():ne(t,this.min(),this.max(),this.maxFractionDigits())),this.show(e),e!==this.value()&&(this.value.set(e),this.onChange(e)),this.onTouched()}onKeydown(t){if(t.key==="Enter"){t.preventDefault(),this.commit(),this.entered.emit();return}t.key!=="ArrowUp"&&t.key!=="ArrowDown"||(t.preventDefault(),this.stepBy(t.key==="ArrowUp"?1:-1))}stepBy(t){let e=te(this.text()),n=e===null||Number.isNaN(e)?this.value()??0:e,i=ne(n+t*this.step(),this.min(),this.max(),this.maxFractionDigits());this.show(i),this.value.set(i),this.onChange(i),this.onTouched()}show(t){let e=this.display(t);this.text.set(e);let n=this.field().nativeElement;n.value!==e&&(n.value=e)}display(t){return t===null?"":this.format().format(t)}static \u0275fac=function(e){return new(e||l)};static \u0275cmp=p({type:l,selectors:[["app-number-field"]],viewQuery:function(e,n){e&1&&H(n.field,ue,5),e&2&&K()},hostAttrs:[1,"app-set-input","flex"],hostVars:4,hostBindings:function(e,n){e&2&&E("flex-col",n.buttonLayout()==="stacked")("items-stretch",n.buttonLayout()==="inline")},inputs:{min:[1,"min"],max:[1,"max"],maxFractionDigits:[1,"maxFractionDigits"],step:[1,"step"],ariaLabel:[1,"ariaLabel"],inputId:[1,"inputId"],invalid:[1,"invalid"],size:[1,"size"],buttons:[1,"buttons"],buttonLayout:[1,"buttonLayout"],enterKeyHint:[1,"enterKeyHint"]},outputs:{entered:"entered"},features:[_([{provide:Z,useExisting:L(()=>l),multi:!0}])],decls:4,vars:22,consts:[["field",""],["type","button","tabindex","-1","aria-hidden","true",3,"class","disabled"],["pInputText","","type","text","role","spinbutton","autocomplete","off",3,"input","focus","mouseup","blur","keydown","pSize","invalid","disabled","value"],["type","button","tabindex","-1","aria-hidden","true",3,"click","disabled"]],template:function(e,n){if(e&1){let i=x();M(0,ce,2,5,"button",1),s(1,"input",2,0),C("input",function(){v(i);let b=P(2);return g(n.text.set(b.value))})("focus",function(){return n.selectAll()})("mouseup",function(b){return n.keepSelection(b)})("blur",function(){return n.commit()})("keydown",function(b){return n.onKeydown(b)}),c(),M(3,be,2,5,"button",1)}e&2&&(k(n.buttons()?0:-1),r(),E("rounded-none",n.buttons())("min-w-0",n.inline())("flex-1",n.inline())("text-center",n.inline()),u("pSize",n.size()==="small"?"small":void 0)("invalid",n.invalid())("disabled",n.disabled())("value",n.text()),z("id",n.inputId())("inputmode",n.maxFractionDigits()>0?"decimal":"numeric")("enterkeyhint",n.enterKeyHint())("aria-label",n.ariaLabel())("aria-valuenow",n.value())("aria-valuemin",n.min())("aria-valuemax",n.max())("aria-invalid",n.invalid()||null),r(2),k(n.buttons()?3:-1))},dependencies:[ee],encapsulation:2,changeDetection:0})};var ae=`
    .p-floatlabel {
        display: block;
        position: relative;
    }

    .p-floatlabel label {
        position: absolute;
        pointer-events: none;
        top: 50%;
        transform: translateY(-50%);
        transition-property: all;
        transition-timing-function: ease;
        line-height: 1;
        font-weight: dt('floatlabel.font.weight');
        inset-inline-start: dt('floatlabel.position.x');
        color: dt('floatlabel.color');
        transition-duration: dt('floatlabel.transition.duration');
    }

    .p-floatlabel:has(.p-textarea) label {
        top: dt('floatlabel.position.y');
        transform: translateY(0);
    }

    .p-floatlabel:has(.p-inputicon:first-child) label {
        inset-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-floatlabel:has(input:focus) label,
    .p-floatlabel:has(input.p-filled) label,
    .p-floatlabel:has(input:-webkit-autofill) label,
    .p-floatlabel:has(textarea:focus) label,
    .p-floatlabel:has(textarea.p-filled) label,
    .p-floatlabel:has(.p-inputwrapper-focus) label,
    .p-floatlabel:has(.p-inputwrapper-filled) label,
    .p-floatlabel:has(input[placeholder]) label,
    .p-floatlabel:has(textarea[placeholder]) label {
        top: dt('floatlabel.over.active.top');
        transform: translateY(0);
        font-size: dt('floatlabel.active.font.size');
        font-weight: dt('floatlabel.active.font.weight');
    }

    .p-floatlabel:has(input.p-filled) label,
    .p-floatlabel:has(textarea.p-filled) label,
    .p-floatlabel:has(.p-inputwrapper-filled) label {
        color: dt('floatlabel.active.color');
    }

    .p-floatlabel:has(input:focus) label,
    .p-floatlabel:has(input:-webkit-autofill) label,
    .p-floatlabel:has(textarea:focus) label,
    .p-floatlabel:has(.p-inputwrapper-focus) label {
        color: dt('floatlabel.focus.color');
    }

    .p-floatlabel-in .p-inputtext,
    .p-floatlabel-in .p-textarea,
    .p-floatlabel-in .p-select-label,
    .p-floatlabel-in .p-multiselect-label,
    .p-floatlabel-in .p-multiselect-label:has(.p-chip),
    .p-floatlabel-in .p-autocomplete-input-multiple,
    .p-floatlabel-in .p-cascadeselect-label,
    .p-floatlabel-in .p-treeselect-label {
        padding-block-start: dt('floatlabel.in.input.padding.top');
        padding-block-end: dt('floatlabel.in.input.padding.bottom');
    }

    .p-floatlabel-in:has(input:focus) label,
    .p-floatlabel-in:has(input.p-filled) label,
    .p-floatlabel-in:has(input:-webkit-autofill) label,
    .p-floatlabel-in:has(textarea:focus) label,
    .p-floatlabel-in:has(textarea.p-filled) label,
    .p-floatlabel-in:has(.p-inputwrapper-focus) label,
    .p-floatlabel-in:has(.p-inputwrapper-filled) label,
    .p-floatlabel-in:has(input[placeholder]) label,
    .p-floatlabel-in:has(textarea[placeholder]) label {
        top: dt('floatlabel.in.active.top');
    }

    .p-floatlabel-on:has(input:focus) label,
    .p-floatlabel-on:has(input.p-filled) label,
    .p-floatlabel-on:has(input:-webkit-autofill) label,
    .p-floatlabel-on:has(textarea:focus) label,
    .p-floatlabel-on:has(textarea.p-filled) label,
    .p-floatlabel-on:has(.p-inputwrapper-focus) label,
    .p-floatlabel-on:has(.p-inputwrapper-filled) label,
    .p-floatlabel-on:has(input[placeholder]) label,
    .p-floatlabel-on:has(textarea[placeholder]) label {
        top: 0;
        transform: translateY(-50%);
        border-radius: dt('floatlabel.on.border.radius');
        background: dt('floatlabel.on.active.background');
        padding: dt('floatlabel.on.active.padding');
    }

    .p-floatlabel:has([class^='p-'][class$='-fluid']) {
        width: 100%;
    }

    .p-floatlabel:has(.p-invalid) label {
        color: dt('floatlabel.invalid.color');
    }
`;var fe=["*"],me=`
    ${ae}

    /* For PrimeNG */
    .p-floatlabel:has(.ng-invalid.ng-dirty) label {
        color: dt('floatlabel.invalid.color');
    }
`,he={root:({instance:l})=>["p-floatlabel",{"p-floatlabel-over":l.variant==="over","p-floatlabel-on":l.variant==="on","p-floatlabel-in":l.variant==="in"}]},oe=(()=>{class l extends G{name="floatlabel";style=me;classes=he;static \u0275fac=(()=>{let e;return function(i){return(e||(e=F(l)))(i||l)}})();static \u0275prov=T({token:l,factory:l.\u0275fac})}return l})();var re=new S("FLOATLABEL_INSTANCE"),se=(()=>{class l extends J{componentName="FloatLabel";_componentStyle=o(oe);$pcFloatLabel=o(re,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=o(w,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}variant="over";static \u0275fac=(()=>{let e;return function(i){return(e||(e=F(l)))(i||l)}})();static \u0275cmp=p({type:l,selectors:[["p-floatlabel"],["p-floatLabel"],["p-float-label"]],hostVars:2,hostBindings:function(n,i){n&2&&d(i.cx("root"))},inputs:{variant:"variant"},features:[_([oe,{provide:re,useExisting:l},{provide:Q,useExisting:l}]),V([w]),j],ngContentSelectors:fe,decls:1,vars:0,template:function(n,i){n&1&&(N(),D(0))},dependencies:[U,Y,W],encapsulation:2,changeDetection:0})}return l})();var ve=["*"],de=class l{inputId=a.required();label=a.required();labelId=m(()=>`${this.inputId()}-label`);static \u0275fac=function(e){return new(e||l)};static \u0275cmp=p({type:l,selectors:[["app-float-field"]],hostAttrs:[1,"block","pt-2"],inputs:{inputId:[1,"inputId"],label:[1,"label"]},ngContentSelectors:ve,decls:4,vars:3,consts:[["variant","on"],[3,"for","id"]],template:function(e,n){e&1&&(N(),s(0,"p-floatlabel",0),D(1),s(2,"label",1),O(3),c()()),e&2&&(r(2),u("for",n.inputId())("id",n.labelId()),r(),R(n.label()))},dependencies:[se],encapsulation:2,changeDetection:0})};export{le as a,de as b};
