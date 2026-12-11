import{bd as C,h as D,ld as M,od as N,pd as k,vd as r,wd as S}from"./chunk-ZDY6HESN.js";import{Ib as i,Jb as p,La as f,O as c,R as u,T as n,Vb as y,Wb as x,Xb as F,Za as o,bb as h,cb as m,fc as I,na as s,sc as w,tb as v,ub as b,vb as g,wc as d}from"./chunk-FFXROS7R.js";var L=`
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
`;var P=["*"],Y=`
    ${L}

    /* For PrimeNG */
    .p-floatlabel:has(.ng-invalid.ng-dirty) label {
        color: dt('floatlabel.invalid.color');
    }
`,z={root:({instance:e})=>["p-floatlabel",{"p-floatlabel-over":e.variant==="over","p-floatlabel-on":e.variant==="on","p-floatlabel-in":e.variant==="in"}]},A=(()=>{class e extends M{name="floatlabel";style=Y;classes=z;static \u0275fac=(()=>{let l;return function(a){return(l||(l=s(e)))(a||e)}})();static \u0275prov=c({token:e,factory:e.\u0275fac})}return e})();var B=new u("FLOATLABEL_INSTANCE"),j=(()=>{class e extends k{componentName="FloatLabel";_componentStyle=n(A);$pcFloatLabel=n(B,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=n(r,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}variant="over";static \u0275fac=(()=>{let l;return function(a){return(l||(l=s(e)))(a||e)}})();static \u0275cmp=o({type:e,selectors:[["p-floatlabel"],["p-floatLabel"],["p-float-label"]],hostVars:2,hostBindings:function(t,a){t&2&&y(a.cx("root"))},inputs:{variant:"variant"},features:[I([A,{provide:B,useExisting:e},{provide:N,useExisting:e}]),h([r]),m],ngContentSelectors:P,decls:1,vars:0,template:function(t,a){t&1&&(i(),p(0))},dependencies:[D,C,S],encapsulation:2,changeDetection:0})}return e})();var V=["*"],E=class e{inputId=d.required();label=d.required();labelId=w(()=>`${this.inputId()}-label`);static \u0275fac=function(l){return new(l||e)};static \u0275cmp=o({type:e,selectors:[["app-float-field"]],hostAttrs:[1,"block","pt-2"],inputs:{inputId:[1,"inputId"],label:[1,"label"]},ngContentSelectors:V,decls:4,vars:3,consts:[["variant","on"],[3,"for","id"]],template:function(l,t){l&1&&(i(),b(0,"p-floatlabel",0),p(1),b(2,"label",1),x(3),g()()),l&2&&(f(2),v("for",t.inputId())("id",t.labelId()),f(),F(t.label()))},dependencies:[j],encapsulation:2,changeDetection:0})};export{E as a};
