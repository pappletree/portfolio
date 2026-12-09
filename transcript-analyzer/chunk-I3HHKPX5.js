import{n as Z}from"./chunk-QDZO2YIH.js";import{o as ee}from"./chunk-GGOJFEMB.js";import{_a as Q,c as w,hb as U,kb as W,lb as Y,rb as T}from"./chunk-ITRNU6IC.js";import{Ab as D,B as F,D as v,Fa as j,Ib as G,Ka as p,Kb as J,La as z,Ma as q,P as B,S as g,Ua as X,Xa as $,Y as s,Ya as m,Za as u,_a as f,ca as c,ea as R,ga as A,gb as H,ha as C,ia as O,lb as x,mb as M,na as V,pb as K,qa as h,ra as k,rb as L,ta as b,ua as S,ub as l,va as _,wa as y,xa as a,ya as r,z as P,za as d}from"./chunk-D4IYU7Z6.js";import{a as E,b as N}from"./chunk-7CGTOI24.js";var le=["*"];function de(e,o){e&1&&d(0,"app-state-mark",2),e&2&&y("state",o)}function pe(e,o){if(e&1&&(a(0,"p",6),u(1),r()),e&2){let t=p();s(),f(t.description())}}var te=class e{title=l.required();description=l("");note=l("");mark=l(null);static \u0275fac=function(t){return new(t||e)};static \u0275cmp=c({type:e,selectors:[["app-empty-state"]],hostAttrs:[1,"block"],inputs:{title:[1,"title"],description:[1,"description"],note:[1,"note"],mark:[1,"mark"]},ngContentSelectors:le,decls:13,vars:6,consts:[[1,"app-ruled"],[1,"app-ruled-row"],[1,"app-ruled-mark",3,"state"],[1,"app-ruled-margin"],[1,"app-ruled-body","flex","flex-col","items-start","gap-1"],[1,"m-0","font-medium"],[1,"m-0","max-w-[60ch]","text-sm","text-muted-color"],["aria-hidden","true",1,"app-ruled-row","h-10"]],template:function(t,n){if(t&1&&(z(),a(0,"div",0)(1,"div",1),h(2,de,1,1,"app-state-mark",2),a(3,"span",3),u(4),x(5,"translate"),r(),a(6,"div",4)(7,"p",5),u(8),r(),h(9,pe,2,1,"p",6),q(10),r()(),d(11,"div",7)(12,"div",7),r()),t&2){let i;s(2),k((i=n.mark())?2:-1,i),s(2),f(n.note()||M(5,4,"empty.note")),s(4),f(n.title()),s(),k(n.description()?9:-1)}},dependencies:[Z,w],encapsulation:2,changeDetection:0})};var ne=`
    .p-skeleton {
        display: block;
        overflow: hidden;
        background: dt('skeleton.background');
        border-radius: dt('skeleton.border.radius');
    }

    .p-skeleton::after {
        content: '';
        animation: p-skeleton-animation 1.2s infinite;
        height: 100%;
        left: 0;
        position: absolute;
        right: 0;
        top: 0;
        transform: translateX(-100%);
        z-index: 1;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0), dt('skeleton.animation.background'), rgba(255, 255, 255, 0));
    }

    [dir='rtl'] .p-skeleton::after {
        animation-name: p-skeleton-animation-rtl;
    }

    .p-skeleton-circle {
        border-radius: 50%;
    }

    .p-skeleton-animation-none::after {
        animation: none;
    }

    @keyframes p-skeleton-animation {
        from {
            transform: translateX(-100%);
        }
        to {
            transform: translateX(100%);
        }
    }

    @keyframes p-skeleton-animation-rtl {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(-100%);
        }
    }
`;var me={root:{position:"relative"}},ce={root:({instance:e})=>["p-skeleton p-component",{"p-skeleton-circle":e.shape==="circle","p-skeleton-animation-none":e.animation==="none"}]},ie=(()=>{class e extends U{name="skeleton";style=ne;classes=ce;inlineStyles=me;static \u0275fac=(()=>{let t;return function(i){return(t||(t=g(e)))(i||e)}})();static \u0275prov=P({token:e,factory:e.\u0275fac})}return e})();var oe=new F("SKELETON_INSTANCE"),ae=(()=>{class e extends Y{componentName="Skeleton";$pcSkeleton=v(oe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=v(T,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;shape="rectangle";animation="wave";borderRadius;size;width="100%";height="1rem";_componentStyle=v(ie);get containerStyle(){let t=this._componentStyle?.inlineStyles.root,n;return this.$unstyled()||(this.size?n=N(E({},t),{width:this.size,height:this.size,borderRadius:this.borderRadius}):n=N(E({},t),{width:this.width,height:this.height,borderRadius:this.borderRadius})),n}get dataP(){return this.cn({[this.shape]:this.shape})}static \u0275fac=(()=>{let t;return function(i){return(t||(t=g(e)))(i||e)}})();static \u0275cmp=c({type:e,selectors:[["p-skeleton"]],hostVars:6,hostBindings:function(n,i){n&2&&(V("aria-hidden",!0)("data-p",i.dataP),$(i.containerStyle),m(i.cn(i.cx("root"),i.styleClass)))},inputs:{styleClass:"styleClass",shape:"shape",animation:"animation",borderRadius:"borderRadius",size:"size",width:"width",height:"height"},features:[H([ie,{provide:oe,useExisting:e},{provide:W,useExisting:e}]),A([T]),C],decls:0,vars:0,template:function(n,i){},dependencies:[J,Q],encapsulation:2,changeDetection:0})}return e})();function ue(e,o){if(e&1&&j(0,4),e&2){p(2);let t=X(8);y("ngTemplateOutlet",t)}}function fe(e,o){if(e&1&&(d(0,"p-skeleton",3),S(1,ue,1,1,"ng-container",4,b)),e&2){let t=p();s(),_(t.rows(5))}}function ge(e,o){if(e&1&&d(0,"p-skeleton",9),e&2){let t=o.$implicit;y("width",t%3===2?"60%":"100%")}}function he(e,o){if(e&1&&(a(0,"div"),d(1,"p-skeleton",5)(2,"p-skeleton",6),a(3,"div",7),d(4,"p-skeleton",8)(5,"p-skeleton",8),r()(),a(6,"div"),S(7,ge,1,1,"p-skeleton",9,b),r()),e&2){let t=p();m(t.card),s(6),m(t.card),s(),_(t.rows(8))}}function ke(e,o){if(e&1&&(a(0,"div"),d(1,"p-skeleton",11)(2,"p-skeleton",3)(3,"p-skeleton",12),r()),e&2){let t=p(2);m(t.card)}}function ye(e,o){if(e&1&&S(0,ke,4,2,"div",10,b),e&2){let t=p();_(t.rows(3))}}function ve(e,o){if(e&1&&(a(0,"div"),d(1,"p-skeleton",13)(2,"p-skeleton",14),r()),e&2){let t=p();m(t.card)}}var Ce="flex flex-col gap-3 rounded-sheet border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900",re=class e{variant=l.required();card=Ce;rows(o){return Array.from({length:o},(t,n)=>n)}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=c({type:e,selectors:[["app-page-skeleton"]],hostAttrs:["role","status",1,"block"],inputs:{variant:[1,"variant"]},decls:9,vars:4,consts:[["listRow",""],[1,"sr-only"],[1,"flex","flex-col","gap-4"],["height","2.5rem"],[3,"ngTemplateOutlet"],["width","70%","height","1.5rem"],["width","12rem","height","0.875rem"],[1,"flex","gap-2"],["width","8rem","height","2.25rem"],["height","0.875rem",3,"width"],[3,"class"],["width","10rem","height","1.25rem"],["width","70%","height","0.875rem"],["width","75%","height","1.125rem"],["width","9rem","height","0.875rem"]],template:function(t,n){if(t&1&&(a(0,"span",1),u(1),x(2,"translate"),r(),a(3,"div",2),h(4,fe,3,0)(5,he,9,4)(6,ye,2,0),r(),O(7,ve,3,2,"ng-template",null,0,K)),t&2){let i;s(),f(M(2,2,"common.loading")),s(3),k((i=n.variant())==="list"?4:i==="detail"?5:i==="settings"?6:-1)}},dependencies:[G,ae,w],styles:["[_nghost-%COMP%]{animation:_ngcontent-%COMP%_fade-in .2s ease-out .25s both}@keyframes _ngcontent-%COMP%_fade-in{0%{opacity:0}to{opacity:1}}"],changeDetection:0})};var nt=(()=>{class e extends ee{required=l(void 0,{transform:D});invalid=l(void 0,{transform:D});disabled=l(void 0,{transform:D});name=l();_disabled=B(!1);$disabled=L(()=>this.disabled()||this._disabled());onModelChange=()=>{};onModelTouched=()=>{};writeDisabledState(t){this._disabled.set(t)}writeControlValue(t,n){}writeValue(t){this.writeControlValue(t,this.writeModelValue.bind(this))}registerOnChange(t){this.onModelChange=t}registerOnTouched(t){this.onModelTouched=t}setDisabledState(t){this.writeDisabledState(t),this.cd.markForCheck()}static \u0275fac=(()=>{let t;return function(i){return(t||(t=g(e)))(i||e)}})();static \u0275dir=R({type:e,inputs:{required:[1,"required"],invalid:[1,"invalid"],disabled:[1,"disabled"],name:[1,"name"]},features:[C]})}return e})();export{te as a,ae as b,re as c,nt as d};
