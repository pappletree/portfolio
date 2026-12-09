import{a as ee}from"./chunk-IPC5ESUR.js";import{$a as z,Aa as c,Ba as p,Bb as O,Bc as U,C as v,Ca as m,Cb as r,E as k,G as a,Hh as W,J as D,Ja as L,K as C,La as P,N as M,Na as B,O as S,S as T,V as y,Vb as X,Xa as R,Zg as $,_a as j,ai as Z,ba as l,bh as Y,eh as G,fh as J,gh as u,ha as s,ja as I,kb as V,la as N,ma as E,pc as q,qa as d,ta as w,ua as _,va as x,xa as F,ya as A,yh as Q,za as b,zb as K,zc as H}from"./chunk-5VY6T6AA.js";import{a as f,b as g}from"./chunk-YF5SMAQB.js";var te=`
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
`;var ce={root:{position:"relative"}},pe={root:({instance:e})=>["p-skeleton p-component",{"p-skeleton-circle":e.shape==="circle","p-skeleton-animation-none":e.animation==="none"}]},ne=(()=>{class e extends Y{name="skeleton";style=te;classes=pe;inlineStyles=ce;static \u0275fac=(()=>{let t;return function(i){return(t||(t=y(e)))(i||e)}})();static \u0275prov=v({token:e,factory:e.\u0275fac})}return e})();var oe=new k("SKELETON_INSTANCE"),ie=(()=>{class e extends J{componentName="Skeleton";$pcSkeleton=a(oe,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=a(u,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;shape="rectangle";animation="wave";borderRadius;size;width="100%";height="1rem";_componentStyle=a(ne);get containerStyle(){let t=this._componentStyle?.inlineStyles.root,n;return this.$unstyled()||(this.size?n=g(f({},t),{width:this.size,height:this.size,borderRadius:this.borderRadius}):n=g(f({},t),{width:this.width,height:this.height,borderRadius:this.borderRadius})),n}get dataP(){return this.cn({[this.shape]:this.shape})}static \u0275fac=(()=>{let t;return function(i){return(t||(t=y(e)))(i||e)}})();static \u0275cmp=s({type:e,selectors:[["p-skeleton"]],hostVars:6,hostBindings:function(n,i){n&2&&(d("aria-hidden",!0)("data-p",i.dataP),j(i.containerStyle),z(i.cn(i.cx("root"),i.styleClass)))},inputs:{styleClass:"styleClass",shape:"shape",animation:"animation",borderRadius:"borderRadius",size:"size",width:"width",height:"height"},features:[V([ne,{provide:oe,useExisting:e},{provide:G,useExisting:e}]),N([u]),E],decls:0,vars:0,template:function(n,i){},dependencies:[X,$],encapsulation:2,changeDetection:0})}return e})();function ue(e,o){e&1&&m(0,"p-skeleton",1)}function fe(e,o){if(e&1&&(c(0,"div",0),F(1,ue,1,0,"p-skeleton",1,x),p()),e&2){let t=B();l(),A(t.cardList())}}var ge=250,ae=class e{cards=r(3);visible=T(!1);cardList=()=>Array.from({length:this.cards()});constructor(){let o=setTimeout(()=>this.visible.set(!0),ge);a(S).onDestroy(()=>clearTimeout(o))}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=s({type:e,selectors:[["app-page-skeleton"]],inputs:{cards:[1,"cards"]},decls:1,vars:1,consts:[["aria-hidden","true",1,"flex","flex-col","gap-4"],["height","10rem","borderRadius","0.75rem"]],template:function(t,n){t&1&&w(0,fe,3,0,"div",0),t&2&&_(n.visible()?0:-1)},dependencies:[ie],encapsulation:2,changeDetection:0})};var ye="input:not([disabled]), textarea:not([disabled]), select:not([disabled])",re=class e{constructor(){let o=a(W),t=a(M);o.focusOnShow=!1,o.onShow.pipe(H()).subscribe(()=>{let n=o.container();!n||n.contains(t.activeElement)||n.querySelector(ye)?.focus()})}static \u0275fac=function(t){return new(t||e)};static \u0275dir=I({type:e,selectors:[["p-dialog","appDialogFocus",""]]})};var se=class e{menuId=r.required();label=r.required();items=r.required();icon=r("pi pi-ellipsis-v");disabled=r(!1);tooltip=r(!1);selected=O();translate=a(q);loadedLanguage=U(this.translate.onLangChange);model=K(()=>(this.loadedLanguage(),this.items().flatMap(o=>[...o.separated?[{separator:!0}]:[],{label:this.translate.instant(o.labelKey),icon:o.icon,disabled:o.disabled??!1,command:()=>this.selected.emit(o.id)}])));static \u0275fac=function(t){return new(t||e)};static \u0275cmp=s({type:e,selectors:[["app-actions-menu"]],inputs:{menuId:[1,"menuId"],label:[1,"label"],items:[1,"items"],icon:[1,"icon"],disabled:[1,"disabled"],tooltip:[1,"tooltip"]},outputs:{selected:"selected"},decls:3,vars:11,consts:[["menu",""],["severity","secondary","tooltipPosition","left","aria-haspopup","true",3,"onClick","icon","text","rounded","disabled","ariaLabel","pTooltip","tooltipDisabled"],["appendTo","body",3,"id","model","popup"]],template:function(t,n){if(t&1){let i=L();c(0,"p-button",1),P("onClick",function(le){D(i);let de=R(2);return C(de.toggle(le))}),p(),m(1,"p-menu",2,0)}t&2&&(b("icon",n.icon())("text",!0)("rounded",!0)("disabled",n.disabled())("ariaLabel",n.label())("pTooltip",n.label())("tooltipDisabled",!n.tooltip()),d("aria-controls",n.menuId()),l(),b("id",n.menuId())("model",n.model())("popup",!0))},dependencies:[Q,ee,Z],encapsulation:2,changeDetection:0})};export{ae as a,re as b,se as c};
