import{d as te}from"./chunk-AACPZCUU.js";import{a as X,e as Y,h as Z,m as ee}from"./chunk-H5EDF23P.js";import{$a as q,ab as G,jb as W,mb as U,sb as J,tb as w,ub as K}from"./chunk-TNBZVEGW.js";import{Ab as I,B as N,Bb as j,D as b,Fa as R,Ia as h,Ib as P,Ka as v,Kb as $,M as F,Na as H,Oa as O,Pa as C,Qa as T,S as _,Xa as x,Y as l,Ya as p,Za as M,_a as S,ca as f,ga as V,gb as z,ha as A,ia as L,ib as u,na as g,qa as k,ra as y,ub as r,wa as d,xa as s,xb as Q,y as D,ya as a,z as B}from"./chunk-HRJ6RLMW.js";var ie=`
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
`;var ae=["handle"],se=["input"],re=t=>({checked:t});function ce(t,m){t&1&&R(0)}function ge(t,m){if(t&1&&L(0,ce,1,0,"ng-container",3),t&2){let i=v();d("ngTemplateOutlet",i.handleTemplate||i._handleTemplate)("ngTemplateOutletContext",u(2,re,i.checked()))}}var he=`
    ${ie}

    p-toggleswitch.ng-invalid.ng-dirty > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }
`,pe={root:{position:"relative"}},ue={root:({instance:t})=>["p-toggleswitch p-component",{"p-toggleswitch p-component":!0,"p-toggleswitch-checked":t.checked(),"p-disabled":t.$disabled(),"p-invalid":t.invalid()}],input:"p-toggleswitch-input",slider:"p-toggleswitch-slider",handle:"p-toggleswitch-handle"},ne=(()=>{class t extends W{name="toggleswitch";style=he;classes=ue;inlineStyles=pe;static \u0275fac=(()=>{let i;return function(e){return(i||(i=_(t)))(e||t)}})();static \u0275prov=B({token:t,factory:t.\u0275fac})}return t})();var oe=new N("TOGGLESWITCH_INSTANCE"),we={provide:X,useExisting:D(()=>E),multi:!0},E=(()=>{class t extends te{componentName="ToggleSwitch";$pcToggleSwitch=b(oe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=b(w,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;tabindex;inputId;readonly;trueValue=!0;falseValue=!1;ariaLabel;size=r();ariaLabelledBy;autofocus;onChange=new F;input;handleTemplate;_handleTemplate;focused=!1;_componentStyle=b(ne);templates;onHostClick(i){this.onClick(i)}onAfterContentInit(){this.templates.forEach(i=>{i.getType()==="handle"?this._handleTemplate=i.template:this._handleTemplate=i.template})}onClick(i){!this.$disabled()&&!this.readonly&&(this.writeModelValue(this.checked()?this.falseValue:this.trueValue),this.onModelChange(this.modelValue()),this.onChange.emit({originalEvent:i,checked:this.modelValue()}),this.input.nativeElement.focus())}onFocus(){this.focused=!0}onBlur(){this.focused=!1,this.onModelTouched()}checked(){return this.modelValue()===this.trueValue}writeControlValue(i,n){n(i),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.checked(),disabled:this.$disabled(),invalid:this.invalid()})}static \u0275fac=(()=>{let i;return function(e){return(i||(i=_(t)))(e||t)}})();static \u0275cmp=f({type:t,selectors:[["p-toggleswitch"],["p-toggleSwitch"],["p-toggle-switch"]],contentQueries:function(n,e,o){if(n&1&&H(o,ae,4)(o,q,4),n&2){let c;C(c=T())&&(e.handleTemplate=c.first),C(c=T())&&(e.templates=c)}},viewQuery:function(n,e){if(n&1&&O(se,5),n&2){let o;C(o=T())&&(e.input=o.first)}},hostVars:7,hostBindings:function(n,e){n&1&&h("click",function(c){return e.onHostClick(c)}),n&2&&(g("data-p-checked",e.checked())("data-p-disabled",e.$disabled())("data-p",e.dataP),x(e.sx("root")),p(e.cn(e.cx("root"),e.styleClass)))},inputs:{styleClass:"styleClass",tabindex:[2,"tabindex","tabindex",j],inputId:"inputId",readonly:[2,"readonly","readonly",I],trueValue:"trueValue",falseValue:"falseValue",ariaLabel:"ariaLabel",size:[1,"size"],ariaLabelledBy:"ariaLabelledBy",autofocus:[2,"autofocus","autofocus",I]},outputs:{onChange:"onChange"},features:[z([we,ne,{provide:oe,useExisting:t},{provide:U,useExisting:t}]),V([w]),A],decls:5,vars:22,consts:[["input",""],["type","checkbox","role","switch",3,"focus","blur","checked","pAutoFocus","pBind"],[3,"pBind"],[4,"ngTemplateOutlet","ngTemplateOutletContext"]],template:function(n,e){n&1&&(s(0,"input",1,0),h("focus",function(){return e.onFocus()})("blur",function(){return e.onBlur()}),a(),s(2,"div",2)(3,"div",2),k(4,ge,1,4,"ng-container"),a()()),n&2&&(p(e.cx("input")),d("checked",e.checked())("pAutoFocus",e.autofocus)("pBind",e.ptm("input")),g("id",e.inputId)("required",e.required()?"":void 0)("disabled",e.$disabled()?"":void 0)("aria-checked",e.checked())("aria-labelledby",e.ariaLabelledBy)("aria-label",e.ariaLabel)("name",e.name())("tabindex",e.tabindex),l(2),p(e.cx("slider")),d("pBind",e.ptm("slider")),g("data-p",e.dataP),l(),p(e.cx("handle")),d("pBind",e.ptm("handle")),g("data-p",e.dataP),l(),y(e.handleTemplate||e._handleTemplate?4:-1))},dependencies:[$,P,J,G,K,w],encapsulation:2,changeDetection:0})}return t})();var me=t=>({"aria-describedby":t}),be=t=>({input:t});function fe(t,m){if(t&1&&(s(0,"span",2),M(1),a()),t&2){let i=v();d("id",i.inputId()+"-hint"),l(),S(i.hint())}}var le=class t{inputId=r.required();label=r.required();hint=r("");disabled=r(!1);checked=Q(!1);static \u0275fac=function(i){return new(i||t)};static \u0275cmp=f({type:t,selectors:[["app-toggle-row"]],hostAttrs:[1,"flex","items-center","justify-between","gap-4"],inputs:{inputId:[1,"inputId"],label:[1,"label"],hint:[1,"hint"],disabled:[1,"disabled"],checked:[1,"checked"]},outputs:{checked:"checkedChange"},decls:5,vars:11,consts:[[1,"min-w-0","flex-1"],[1,"block","text-sm","font-medium",3,"for"],[1,"block","max-w-[68ch]","text-sm","text-muted-color",3,"id"],[1,"shrink-0",3,"ngModelChange","inputId","disabled","ngModel","pt"]],template:function(i,n){i&1&&(s(0,"span",0)(1,"label",1),M(2),a(),k(3,fe,2,2,"span",2),a(),s(4,"p-toggleswitch",3),h("ngModelChange",function(o){return n.checked.set(o)}),a()),i&2&&(l(),d("for",n.inputId()),l(),S(n.label()),l(),y(n.hint()?3:-1),l(),d("inputId",n.inputId())("disabled",n.disabled())("ngModel",n.checked())("pt",u(9,be,u(7,me,n.hint()?n.inputId()+"-hint":null))))},dependencies:[ee,Y,Z,E],encapsulation:2,changeDetection:0})};export{le as a};
