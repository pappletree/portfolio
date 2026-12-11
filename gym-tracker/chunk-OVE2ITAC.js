import{bd as L,f as G,h as H,ld as $,od as q,pd as J,vd as x}from"./chunk-ZDY6HESN.js";import{Cb as g,Hb as r,La as p,Nc as K,O as T,R as b,Rb as _,T as h,Tb as O,Ub as R,Vb as u,Wb as D,Xb as N,Za as C,bb as P,cb as E,db as I,fc as A,gc as j,hc as z,kb as F,lc as V,mc as X,na as S,nb as M,ob as B,pc as k,qb as m,rb as c,sb as d,tb as f,ub as o,vb as i,wb as l,wc as w}from"./chunk-FFXROS7R.js";import{a as y,b as v}from"./chunk-C6Q5SG76.js";var Q=`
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
`;var te={root:{position:"relative"}},ne={root:({instance:e})=>["p-skeleton p-component",{"p-skeleton-circle":e.shape==="circle","p-skeleton-animation-none":e.animation==="none"}]},U=(()=>{class e extends ${name="skeleton";style=Q;classes=ne;inlineStyles=te;static \u0275fac=(()=>{let t;return function(a){return(t||(t=S(e)))(a||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac})}return e})();var W=new b("SKELETON_INSTANCE"),Y=(()=>{class e extends J{componentName="Skeleton";$pcSkeleton=h(W,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=h(x,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;shape="rectangle";animation="wave";borderRadius;size;width="100%";height="1rem";_componentStyle=h(U);get containerStyle(){let t=this._componentStyle?.inlineStyles.root,s;return this.$unstyled()||(this.size?s=v(y({},t),{width:this.size,height:this.size,borderRadius:this.borderRadius}):s=v(y({},t),{width:this.width,height:this.height,borderRadius:this.borderRadius})),s}get dataP(){return this.cn({[this.shape]:this.shape})}static \u0275fac=(()=>{let t;return function(a){return(t||(t=S(e)))(a||e)}})();static \u0275cmp=C({type:e,selectors:[["p-skeleton"]],hostVars:6,hostBindings:function(s,a){s&2&&(F("aria-hidden",!0)("data-p",a.dataP),R(a.containerStyle),u(a.cn(a.cx("root"),a.styleClass)))},inputs:{styleClass:"styleClass",shape:"shape",animation:"animation",borderRadius:"borderRadius",size:"size",width:"width",height:"height"},features:[A([U,{provide:W,useExisting:e},{provide:q,useExisting:e}]),P([x]),E],decls:0,vars:0,template:function(s,a){},dependencies:[H,L],encapsulation:2,changeDetection:0})}return e})();var ie=e=>({count:e}),oe=()=>({count:4});function re(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(13);f("ngTemplateOutlet",t)}}function ae(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(13);f("ngTemplateOutlet",t)}}function le(e,n){if(e&1&&(o(0,"div"),l(1,"p-skeleton",6)(2,"p-skeleton",7)(3,"p-skeleton",8),i(),o(4,"div",5),l(5,"p-skeleton",9),c(6,re,1,1,"ng-container",10,m),i(),o(8,"div",5),l(9,"p-skeleton",11),c(10,ae,1,1,"ng-container",10,m),i()),e&2){let t=r();u(t.card),p(6),d(t.rows(3)),p(4),d(t.rows(3))}}function se(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(13);f("ngTemplateOutlet",t)}}function pe(e,n){if(e&1&&(o(0,"div",5),c(1,se,1,1,"ng-container",10,m),i()),e&2){let t=r();p(),d(t.rows(4))}}function me(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(13);f("ngTemplateOutlet",t)}}function ce(e,n){if(e&1&&(o(0,"div",12),l(1,"p-skeleton",13)(2,"p-skeleton",14),i(),o(3,"div",5),c(4,me,1,1,"ng-container",10,m),i()),e&2){let t=r();p(4),d(t.rows(5))}}function de(e,n){e&1&&(o(0,"div",19),l(1,"p-skeleton",20)(2,"p-skeleton",21),i())}function fe(e,n){if(e&1&&(o(0,"div"),l(1,"p-skeleton",18),c(2,de,3,0,"div",19,m),i()),e&2){let t=r(2);u(t.card),p(2),d(t.rows(3))}}function ge(e,n){if(e&1&&(o(0,"div",12),l(1,"p-skeleton",15)(2,"p-skeleton",16),i(),c(3,fe,4,2,"div",17,m)),e&2){let t=r();p(3),d(t.rows(2))}}function _e(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(13);f("ngTemplateOutlet",t)}}function ue(e,n){if(e&1&&(o(0,"div",22),l(1,"p-skeleton",23)(2,"p-skeleton",24),i(),g(3,25),l(4,"p-skeleton",26),o(5,"div",5),c(6,_e,1,1,"ng-container",10,m),i()),e&2){let t=r(),s=_(15);p(3),f("ngTemplateOutlet",s)("ngTemplateOutletContext",z(2,ie,t.tiles())),p(3),d(t.rows(3))}}function he(e,n){e&1&&l(0,"p-skeleton",28)}function Ce(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(13);f("ngTemplateOutlet",t)}}function ke(e,n){if(e&1&&(o(0,"div",27),c(1,he,1,0,"p-skeleton",28,m),i(),g(3,25),l(4,"p-skeleton",26),o(5,"div",5),c(6,Ce,1,1,"ng-container",10,m),i()),e&2){let t=r(),s=_(15);p(),d(t.rows(4)),p(2),f("ngTemplateOutlet",s)("ngTemplateOutletContext",j(2,oe)),p(3),d(t.rows(4))}}function xe(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(17);f("ngTemplateOutlet",t)}}function ye(e,n){if(e&1&&(o(0,"div",22),l(1,"p-skeleton",29)(2,"p-skeleton",28),i(),c(3,xe,1,1,"ng-container",10,m)),e&2){let t=r();p(3),d(t.rows(2))}}function ve(e,n){if(e&1&&g(0,10),e&2){r(2);let t=_(17);f("ngTemplateOutlet",t)}}function Se(e,n){if(e&1&&(o(0,"div",22),l(1,"p-skeleton",30)(2,"p-skeleton",31),i(),c(3,ve,1,1,"ng-container",10,m)),e&2){let t=r();p(3),d(t.rows(2))}}function we(e,n){if(e&1&&(o(0,"div")(1,"div",32),l(2,"p-skeleton",33)(3,"p-skeleton",34),i(),l(4,"p-skeleton",35),i()),e&2){let t=r();u(t.card)}}function Te(e,n){if(e&1&&(o(0,"div"),l(1,"p-skeleton",36)(2,"p-skeleton",37),i()),e&2){let t=r(2);u(t.card)}}function be(e,n){if(e&1&&(o(0,"div",27),c(1,Te,3,2,"div",17,m),i()),e&2){let t=n.count,s=r();O("sm:grid-cols-3",t===3)("sm:grid-cols-4",t===4),p(),d(s.rows(t))}}function Pe(e,n){e&1&&(o(0,"div",39),l(1,"p-skeleton",21)(2,"p-skeleton",40)(3,"p-skeleton",40)(4,"p-skeleton",41),i())}function Ee(e,n){if(e&1&&(o(0,"div")(1,"div",32),l(2,"p-skeleton",38)(3,"p-skeleton",21),i(),c(4,Pe,5,0,"div",39,m),i()),e&2){let t=r();u(t.card),p(4),d(t.rows(3))}}var Ie="flex flex-col gap-3 rounded-2xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900",Z=class e{variant=w.required();tiles=w(3);card=Ie;rows(n){return Array.from({length:n},(t,s)=>s)}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=C({type:e,selectors:[["app-page-skeleton"]],hostAttrs:["role","status",1,"block"],inputs:{variant:[1,"variant"],tiles:[1,"tiles"]},decls:18,vars:4,consts:[["listRow",""],["tileGrid",""],["setCard",""],[1,"sr-only"],[1,"flex","flex-col","gap-6"],[1,"flex","flex-col","gap-3"],["width","8rem","height","1rem"],["width","5rem","height","2rem"],["width","12rem","height","0.75rem"],["width","9rem","height","1.25rem"],[3,"ngTemplateOutlet"],["width","11rem","height","1.25rem"],[1,"flex","flex-wrap","gap-3"],["height","2.5rem","styleClass","!w-full sm:!w-64"],["width","10rem","height","2.5rem"],["height","2.5rem","styleClass","!w-full sm:!w-72"],["width","8rem","height","2.5rem"],[3,"class"],["width","7rem","height","1.25rem"],[1,"flex","items-center","justify-between","gap-3","py-1"],["width","60%","height","1rem"],["shape","circle","size","2rem"],[1,"flex","flex-col","gap-2"],["width","14rem","height","1.75rem"],["width","9rem","height","1rem"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["height","12rem","borderRadius","1rem"],[1,"grid","grid-cols-2","gap-3"],["height","2.5rem"],["width","6rem","height","1rem"],["width","12rem","height","1.5rem"],["height","0.5rem","borderRadius","1rem"],[1,"flex","items-center","justify-between","gap-3"],["width","45%","height","1.125rem"],["width","4rem","height","0.875rem"],["width","70%","height","0.875rem"],["width","60%","height","0.75rem"],["width","4rem","height","1.75rem"],["width","50%","height","1.25rem"],[1,"flex","items-center","gap-3"],["height","2.5rem","styleClass","flex-1"],["width","2.5rem","height","2.5rem"]],template:function(t,s){if(t&1&&(o(0,"span",3),D(1),V(2,"translate"),i(),o(3,"div",4),M(4,le,12,2)(5,pe,3,0,"div",5)(6,ce,6,0)(7,ge,5,0)(8,ue,8,4)(9,ke,8,3)(10,ye,5,0)(11,Se,5,0),i(),I(12,we,5,2,"ng-template",null,0,k)(14,be,3,4,"ng-template",null,1,k)(16,Ee,6,2,"ng-template",null,2,k)),t&2){let a;p(),N(X(2,2,"common.loading")),p(3),B((a=s.variant())==="dashboard"?4:a==="cards"?5:a==="list"?6:a==="library"?7:a==="detail"?8:a==="progress"?9:a==="editor"?10:a==="workout"?11:-1)}},dependencies:[G,Y,K],styles:["[_nghost-%COMP%]{animation:_ngcontent-%COMP%_fade-in .2s ease-out .25s both}@keyframes _ngcontent-%COMP%_fade-in{0%{opacity:0}to{opacity:1}}"],changeDetection:0})};export{Z as a};
