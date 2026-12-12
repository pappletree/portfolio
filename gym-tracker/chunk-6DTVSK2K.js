import{a as ne}from"./chunk-UW4M7U5C.js";import{ad as Y,b as $,bd as J,cd as W,d as q,f as G,h as U,ld as X,od as Z,pd as ee,vd as v}from"./chunk-MYLX7WWG.js";import{Ab as I,Bb as w,Db as h,Fb as u,Gc as E,Hb as r,Ia as M,Ib as R,Jb as j,Kb as F,La as p,Mb as T,Nb as k,O as B,R as V,Rb as O,T as y,Ub as z,Vb as m,Wb as L,Xb as H,Y as s,Z as l,Za as P,_ as S,bb as A,cb as D,db as d,ea as x,fc as K,kb as f,na as C,pc as Q,tb as c,ub as _,vb as g,wb as N}from"./chunk-FFXROS7R.js";var te=`
    .p-chip {
        display: inline-flex;
        align-items: center;
        background: dt('chip.background');
        color: dt('chip.color');
        border-radius: dt('chip.border.radius');
        padding-block: dt('chip.padding.y');
        padding-inline: dt('chip.padding.x');
        gap: dt('chip.gap');
    }

    .p-chip-icon {
        color: dt('chip.icon.color');
        font-size: dt('chip.icon.size');
        width: dt('chip.icon.size');
        height: dt('chip.icon.size');
    }

    .p-chip-image {
        border-radius: 50%;
        width: dt('chip.image.width');
        height: dt('chip.image.height');
        margin-inline-start: calc(-1 * dt('chip.padding.y'));
    }

    .p-chip:has(.p-chip-remove-icon) {
        padding-inline-end: dt('chip.padding.y');
    }

    .p-chip:has(.p-chip-image) {
        padding-block-start: calc(dt('chip.padding.y') / 2);
        padding-block-end: calc(dt('chip.padding.y') / 2);
    }

    .p-chip-remove-icon {
        cursor: pointer;
        font-size: dt('chip.remove.icon.size');
        width: dt('chip.remove.icon.size');
        height: dt('chip.remove.icon.size');
        color: dt('chip.remove.icon.color');
        border-radius: 50%;
        transition:
            outline-color dt('chip.transition.duration'),
            box-shadow dt('chip.transition.duration');
        outline-color: transparent;
    }

    .p-chip-remove-icon:focus-visible {
        box-shadow: dt('chip.remove.icon.focus.ring.shadow');
        outline: dt('chip.remove.icon.focus.ring.width') dt('chip.remove.icon.focus.ring.style') dt('chip.remove.icon.focus.ring.color');
        outline-offset: dt('chip.remove.icon.focus.ring.offset');
    }
`;var re=["removeicon"],ce=["*"];function ae(n,a){if(n&1){let e=h();_(0,"img",4),u("error",function(i){s(e);let o=r();return l(o.imageError(i))}),g()}if(n&2){let e=r();m(e.cx("image")),c("pBind",e.ptm("image"))("src",e.image,M)("alt",e.alt)}}function pe(n,a){if(n&1&&N(0,"span",6),n&2){let e=r(2);m(e.icon),c("pBind",e.ptm("icon"))("ngClass",e.cx("icon"))}}function se(n,a){if(n&1&&d(0,pe,1,4,"span",5),n&2){let e=r();c("ngIf",e.icon)}}function le(n,a){if(n&1&&(_(0,"div",7),L(1),g()),n&2){let e=r();m(e.cx("label")),c("pBind",e.ptm("label")),p(),H(e.label)}}function me(n,a){if(n&1){let e=h();_(0,"span",11),u("click",function(i){s(e);let o=r(3);return l(o.close(i))})("keydown",function(i){s(e);let o=r(3);return l(o.onKeydown(i))}),g()}if(n&2){let e=r(3);m(e.removeIcon),c("pBind",e.ptm("removeIcon"))("ngClass",e.cx("removeIcon")),f("tabindex",e.disabled?-1:0)("aria-label",e.removeAriaLabel)}}function de(n,a){if(n&1){let e=h();S(),_(0,"svg",12),u("click",function(i){s(e);let o=r(3);return l(o.close(i))})("keydown",function(i){s(e);let o=r(3);return l(o.onKeydown(i))}),g()}if(n&2){let e=r(3);m(e.cx("removeIcon")),c("pBind",e.ptm("removeIcon")),f("tabindex",e.disabled?-1:0)("aria-label",e.removeAriaLabel)}}function _e(n,a){if(n&1&&(I(0),d(1,me,1,6,"span",9)(2,de,1,5,"svg",10),w()),n&2){let e=r(2);p(),c("ngIf",e.removeIcon),p(),c("ngIf",!e.removeIcon)}}function ge(n,a){}function fe(n,a){n&1&&d(0,ge,0,0,"ng-template")}function he(n,a){if(n&1){let e=h();_(0,"span",13),u("click",function(i){s(e);let o=r(2);return l(o.close(i))})("keydown",function(i){s(e);let o=r(2);return l(o.onKeydown(i))}),d(1,fe,1,0,null,14),g()}if(n&2){let e=r(2);m(e.cx("removeIcon")),c("pBind",e.ptm("removeIcon")),f("tabindex",e.disabled?-1:0)("aria-label",e.removeAriaLabel),p(),c("ngTemplateOutlet",e.removeIconTemplate||e._removeIconTemplate)}}function ue(n,a){if(n&1&&(I(0),d(1,_e,3,2,"ng-container",3)(2,he,2,6,"span",8),w()),n&2){let e=r();p(),c("ngIf",!e.removeIconTemplate&&!e._removeIconTemplate),p(),c("ngIf",e.removeIconTemplate||e._removeIconTemplate)}}var ve={root:({instance:n})=>({display:!n.visible&&"none"})},be={root:({instance:n})=>["p-chip p-component",{"p-disabled":n.disabled}],image:"p-chip-image",icon:"p-chip-icon",label:"p-chip-label",removeIcon:"p-chip-remove-icon"},ie=(()=>{class n extends X{name="chip";style=te;classes=be;inlineStyles=ve;static \u0275fac=(()=>{let e;return function(i){return(e||(e=C(n)))(i||n)}})();static \u0275prov=B({token:n,factory:n.\u0275fac})}return n})();var oe=new V("CHIP_INSTANCE"),Ke=(()=>{class n extends ee{componentName="Chip";$pcChip=y(oe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=y(v,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}label;icon;image;alt;styleClass;disabled=!1;removable=!1;removeIcon;onRemove=new x;onImageError=new x;visible=!0;get removeAriaLabel(){return this.config.getTranslation(W.ARIA).removeLabel}get chipProps(){return this._chipProps}set chipProps(e){this._chipProps=e,e&&typeof e=="object"&&Object.entries(e).forEach(([t,i])=>this[`_${t}`]!==i&&(this[`_${t}`]=i))}_chipProps;_componentStyle=y(ie);removeIconTemplate;templates;_removeIconTemplate;onAfterContentInit(){this.templates.forEach(e=>{e.getType()==="removeicon"?this._removeIconTemplate=e.template:this._removeIconTemplate=e.template})}onChanges(e){if(e.chipProps&&e.chipProps.currentValue){let{currentValue:t}=e.chipProps;t.label!==void 0&&(this.label=t.label),t.icon!==void 0&&(this.icon=t.icon),t.image!==void 0&&(this.image=t.image),t.alt!==void 0&&(this.alt=t.alt),t.styleClass!==void 0&&(this.styleClass=t.styleClass),t.removable!==void 0&&(this.removable=t.removable),t.removeIcon!==void 0&&(this.removeIcon=t.removeIcon)}}close(e){this.visible=!1,this.onRemove.emit(e)}onKeydown(e){(e.key==="Enter"||e.key==="Backspace")&&this.close(e)}imageError(e){this.onImageError.emit(e)}get dataP(){return this.cn({removable:this.removable})}static \u0275fac=(()=>{let e;return function(i){return(e||(e=C(n)))(i||n)}})();static \u0275cmp=P({type:n,selectors:[["p-chip"]],contentQueries:function(t,i,o){if(t&1&&F(o,re,4)(o,Y,4),t&2){let b;T(b=k())&&(i.removeIconTemplate=b.first),T(b=k())&&(i.templates=b)}},hostVars:6,hostBindings:function(t,i){t&2&&(f("aria-label",i.label)("data-p",i.dataP),z(i.sx("root")),m(i.cn(i.cx("root"),i.styleClass)))},inputs:{label:"label",icon:"icon",image:"image",alt:"alt",styleClass:"styleClass",disabled:[2,"disabled","disabled",E],removable:[2,"removable","removable",E],removeIcon:"removeIcon",chipProps:"chipProps"},outputs:{onRemove:"onRemove",onImageError:"onImageError"},features:[K([ie,{provide:oe,useExisting:n},{provide:Z,useExisting:n}]),A([v]),D],ngContentSelectors:ce,decls:6,vars:4,consts:[["iconTemplate",""],[3,"pBind","class","src","alt","error",4,"ngIf","ngIfElse"],[3,"pBind","class",4,"ngIf"],[4,"ngIf"],[3,"error","pBind","src","alt"],[3,"pBind","class","ngClass",4,"ngIf"],[3,"pBind","ngClass"],[3,"pBind"],["role","button",3,"pBind","class","click","keydown",4,"ngIf"],["role","button",3,"pBind","class","ngClass","click","keydown",4,"ngIf"],["data-p-icon","times-circle","role","button",3,"pBind","class","click","keydown",4,"ngIf"],["role","button",3,"click","keydown","pBind","ngClass"],["data-p-icon","times-circle","role","button",3,"click","keydown","pBind"],["role","button",3,"click","keydown","pBind"],[4,"ngTemplateOutlet"]],template:function(t,i){if(t&1&&(R(),j(0),d(1,ae,1,5,"img",1)(2,se,1,1,"ng-template",null,0,Q)(4,le,2,4,"div",2)(5,ue,3,2,"ng-container",3)),t&2){let o=O(3);p(),c("ngIf",i.image)("ngIfElse",o),p(3),c("ngIf",i.label),p(),c("ngIf",i.removable)}},dependencies:[U,$,q,G,ne,J,v],encapsulation:2,changeDetection:0})}return n})();var qe={responsive:{breakpoint:"639px",direction:"top",contentStyleClass:"mx-auto mt-[calc(env(safe-area-inset-top)+1rem)] w-[calc(100vw-2rem)]"}};export{Ke as a,qe as b};
