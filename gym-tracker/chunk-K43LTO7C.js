import{d as X,i as Y,k as Z,p as ee,s as te}from"./chunk-24D3HVZD.js";import{Dd as W,Gd as U,Md as J,Nd as p,Od as K,f as $,h as q,sd as x,td as G}from"./chunk-BVCEEZL7.js";import{$b as z,Ab as A,Ac as T,Bc as P,Db as h,Eb as L,Hb as H,Ib as O,Jb as b,Kb as f,La as l,N as M,O as S,R as I,Rb as R,Sb as u,T as w,Tb as v,Ub as C,Za as m,bb as D,bc as Q,cb as B,db as N,ea as E,kb as g,lb as V,mb as F,na as y,qc as r,rb as d,sb as a,tb as s,uc as j}from"./chunk-45EUMIIL.js";var ie=`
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
`;var ae=["handle"],se=["input"],re=t=>({checked:t});function ce(t,k){t&1&&A(0)}function ge(t,k){if(t&1&&N(0,ce,1,0,"ng-container",3),t&2){let i=L();d("ngTemplateOutlet",i.handleTemplate||i._handleTemplate)("ngTemplateOutletContext",Q(2,re,i.checked()))}}var he=`
    ${ie}

    p-toggleswitch.ng-invalid.ng-dirty > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }
`,ue={root:{position:"relative"}},pe={root:({instance:t})=>["p-toggleswitch p-component",{"p-toggleswitch p-component":!0,"p-toggleswitch-checked":t.checked(),"p-disabled":t.$disabled(),"p-invalid":t.invalid()}],input:"p-toggleswitch-input",slider:"p-toggleswitch-slider",handle:"p-toggleswitch-handle"},ne=(()=>{class t extends W{name="toggleswitch";style=he;classes=pe;inlineStyles=ue;static \u0275fac=(()=>{let i;return function(e){return(i||(i=y(t)))(e||t)}})();static \u0275prov=S({token:t,factory:t.\u0275fac})}return t})();var oe=new I("TOGGLESWITCH_INSTANCE"),we={provide:X,useExisting:M(()=>_),multi:!0},_=(()=>{class t extends te{componentName="ToggleSwitch";$pcToggleSwitch=w(oe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=w(p,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;tabindex;inputId;readonly;trueValue=!0;falseValue=!1;ariaLabel;size=r();ariaLabelledBy;autofocus;onChange=new E;input;handleTemplate;_handleTemplate;focused=!1;_componentStyle=w(ne);templates;onHostClick(i){this.onClick(i)}onAfterContentInit(){this.templates.forEach(i=>{i.getType()==="handle"?this._handleTemplate=i.template:this._handleTemplate=i.template})}onClick(i){!this.$disabled()&&!this.readonly&&(this.writeModelValue(this.checked()?this.falseValue:this.trueValue),this.onModelChange(this.modelValue()),this.onChange.emit({originalEvent:i,checked:this.modelValue()}),this.input.nativeElement.focus())}onFocus(){this.focused=!0}onBlur(){this.focused=!1,this.onModelTouched()}checked(){return this.modelValue()===this.trueValue}writeControlValue(i,n){n(i),this.cd.markForCheck()}get dataP(){return this.cn({checked:this.checked(),disabled:this.$disabled(),invalid:this.invalid()})}static \u0275fac=(()=>{let i;return function(e){return(i||(i=y(t)))(e||t)}})();static \u0275cmp=m({type:t,selectors:[["p-toggleswitch"],["p-toggleSwitch"],["p-toggle-switch"]],contentQueries:function(n,e,o){if(n&1&&H(o,ae,4)(o,x,4),n&2){let c;b(c=f())&&(e.handleTemplate=c.first),b(c=f())&&(e.templates=c)}},viewQuery:function(n,e){if(n&1&&O(se,5),n&2){let o;b(o=f())&&(e.input=o.first)}},hostVars:7,hostBindings:function(n,e){n&1&&h("click",function(c){return e.onHostClick(c)}),n&2&&(g("data-p-checked",e.checked())("data-p-disabled",e.$disabled())("data-p",e.dataP),R(e.sx("root")),u(e.cn(e.cx("root"),e.styleClass)))},inputs:{styleClass:"styleClass",tabindex:[2,"tabindex","tabindex",P],inputId:"inputId",readonly:[2,"readonly","readonly",T],trueValue:"trueValue",falseValue:"falseValue",ariaLabel:"ariaLabel",size:[1,"size"],ariaLabelledBy:"ariaLabelledBy",autofocus:[2,"autofocus","autofocus",T]},outputs:{onChange:"onChange"},features:[z([we,ne,{provide:oe,useExisting:t},{provide:U,useExisting:t}]),D([p]),B],decls:5,vars:22,consts:[["input",""],["type","checkbox","role","switch",3,"focus","blur","checked","pAutoFocus","pBind"],[3,"pBind"],[4,"ngTemplateOutlet","ngTemplateOutletContext"]],template:function(n,e){n&1&&(a(0,"input",1,0),h("focus",function(){return e.onFocus()})("blur",function(){return e.onBlur()}),s(),a(2,"div",2)(3,"div",2),V(4,ge,1,4,"ng-container"),s()()),n&2&&(u(e.cx("input")),d("checked",e.checked())("pAutoFocus",e.autofocus)("pBind",e.ptm("input")),g("id",e.inputId)("required",e.required()?"":void 0)("disabled",e.$disabled()?"":void 0)("aria-checked",e.checked())("aria-labelledby",e.ariaLabelledBy)("aria-label",e.ariaLabel)("name",e.name())("tabindex",e.tabindex),l(2),u(e.cx("slider")),d("pBind",e.ptm("slider")),g("data-p",e.dataP),l(),u(e.cx("handle")),d("pBind",e.ptm("handle")),g("data-p",e.dataP),l(),F(e.handleTemplate||e._handleTemplate?4:-1))},dependencies:[q,$,J,G,K,p],encapsulation:2,changeDetection:0})}return t})();var le=class t{inputId=r.required();label=r.required();hint=r("");disabled=r(!1);checked=j(!1);static \u0275fac=function(i){return new(i||t)};static \u0275cmp=m({type:t,selectors:[["app-toggle-row"]],hostAttrs:[1,"flex","items-center","justify-between","gap-4"],inputs:{inputId:[1,"inputId"],label:[1,"label"],hint:[1,"hint"],disabled:[1,"disabled"],checked:[1,"checked"]},outputs:{checked:"checkedChange"},decls:6,vars:6,consts:[[1,"min-w-0","flex-1"],[1,"block","text-sm","font-medium",3,"for"],[1,"text-sm","text-muted-color"],[1,"shrink-0",3,"ngModelChange","inputId","disabled","ngModel"]],template:function(i,n){i&1&&(a(0,"span",0)(1,"label",1),v(2),s(),a(3,"span",2),v(4),s()(),a(5,"p-toggleswitch",3),h("ngModelChange",function(o){return n.checked.set(o)}),s()),i&2&&(l(),d("for",n.inputId()),l(),C(n.label()),l(2),C(n.hint()),l(),d("inputId",n.inputId())("disabled",n.disabled())("ngModel",n.checked()))},dependencies:[ee,Y,Z,_],encapsulation:2,changeDetection:0})};export{le as a};
