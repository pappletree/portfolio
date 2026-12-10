import{Ad as $,Kd as J,Nd as Q,Od as U,Ud as T,f as H,h as K,te as W}from"./chunk-BCSQ5U5A.js";import{Ab as g,Eb as r,Fb as O,Gb as R,Kc as L,La as a,O as I,Ob as u,Qb as j,R as M,Rb as z,Sb as _,T as y,Tb as x,Ub as k,Za as C,bb as D,cb as F,cc as A,db as N,dc as V,ec as X,ic as G,jc as q,kb as B,lb as v,mb as S,mc as w,na as P,ob as m,pb as c,qb as d,rb as f,sb as o,tb as i,tc as h,ub as s}from"./chunk-3QB57RS3.js";import{a as b,b as E}from"./chunk-C6Q5SG76.js";var ae=["*"];function le(e,n){if(e&1&&(o(0,"p",4),x(1),i()),e&2){let t=r();a(),k(t.description())}}var Y=class e{icon=h("info");title=h.required();description=h("");static \u0275fac=function(t){return new(t||e)};static \u0275cmp=C({type:e,selectors:[["app-empty-state"]],inputs:{icon:[1,"icon"],title:[1,"title"],description:[1,"description"]},ngContentSelectors:ae,decls:7,vars:3,consts:[[1,"flex","flex-col","items-center","gap-3","rounded-2xl","border","border-dashed","border-surface-300","px-6","py-10","text-center","dark:border-surface-700"],[1,"flex","h-12","w-12","items-center","justify-center","rounded-full","bg-surface-100","text-muted-color","dark:bg-surface-800"],["size","1.25rem",3,"name"],[1,"m-0","font-medium"],[1,"m-0","max-w-sm","text-sm","text-muted-color"]],template:function(t,l){t&1&&(O(),o(0,"div",0)(1,"span",1),s(2,"app-icon",2),i(),o(3,"p",3),x(4),i(),v(5,le,2,1,"p",4),R(6),i()),t&2&&(a(2),f("name",l.icon()),a(2),k(l.title()),a(),S(l.description()?5:-1))},dependencies:[W],encapsulation:2,changeDetection:0})};var ee=`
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
`;var se={root:{position:"relative"}},pe={root:({instance:e})=>["p-skeleton p-component",{"p-skeleton-circle":e.shape==="circle","p-skeleton-animation-none":e.animation==="none"}]},te=(()=>{class e extends J{name="skeleton";style=ee;classes=pe;inlineStyles=se;static \u0275fac=(()=>{let t;return function(p){return(t||(t=P(e)))(p||e)}})();static \u0275prov=I({token:e,factory:e.\u0275fac})}return e})();var ne=new M("SKELETON_INSTANCE"),ie=(()=>{class e extends U{componentName="Skeleton";$pcSkeleton=y(ne,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=y(T,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;shape="rectangle";animation="wave";borderRadius;size;width="100%";height="1rem";_componentStyle=y(te);get containerStyle(){let t=this._componentStyle?.inlineStyles.root,l;return this.$unstyled()||(this.size?l=E(b({},t),{width:this.size,height:this.size,borderRadius:this.borderRadius}):l=E(b({},t),{width:this.width,height:this.height,borderRadius:this.borderRadius})),l}get dataP(){return this.cn({[this.shape]:this.shape})}static \u0275fac=(()=>{let t;return function(p){return(t||(t=P(e)))(p||e)}})();static \u0275cmp=C({type:e,selectors:[["p-skeleton"]],hostVars:6,hostBindings:function(l,p){l&2&&(B("aria-hidden",!0)("data-p",p.dataP),z(p.containerStyle),_(p.cn(p.cx("root"),p.styleClass)))},inputs:{styleClass:"styleClass",shape:"shape",animation:"animation",borderRadius:"borderRadius",size:"size",width:"width",height:"height"},features:[A([te,{provide:ne,useExisting:e},{provide:Q,useExisting:e}]),D([T]),F],decls:0,vars:0,template:function(l,p){},dependencies:[K,$],encapsulation:2,changeDetection:0})}return e})();var me=e=>({count:e}),ce=()=>({count:4});function de(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(13);f("ngTemplateOutlet",t)}}function fe(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(13);f("ngTemplateOutlet",t)}}function ge(e,n){if(e&1&&(o(0,"div"),s(1,"p-skeleton",6)(2,"p-skeleton",7)(3,"p-skeleton",8),i(),o(4,"div",5),s(5,"p-skeleton",9),c(6,de,1,1,"ng-container",10,m),i(),o(8,"div",5),s(9,"p-skeleton",11),c(10,fe,1,1,"ng-container",10,m),i()),e&2){let t=r();_(t.card),a(6),d(t.rows(3)),a(4),d(t.rows(3))}}function ue(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(13);f("ngTemplateOutlet",t)}}function _e(e,n){if(e&1&&(o(0,"div",5),c(1,ue,1,1,"ng-container",10,m),i()),e&2){let t=r();a(),d(t.rows(4))}}function he(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(13);f("ngTemplateOutlet",t)}}function Ce(e,n){if(e&1&&(o(0,"div",12),s(1,"p-skeleton",13)(2,"p-skeleton",14),i(),o(3,"div",5),c(4,he,1,1,"ng-container",10,m),i()),e&2){let t=r();a(4),d(t.rows(5))}}function xe(e,n){e&1&&(o(0,"div",19),s(1,"p-skeleton",20)(2,"p-skeleton",21),i())}function ke(e,n){if(e&1&&(o(0,"div"),s(1,"p-skeleton",18),c(2,xe,3,0,"div",19,m),i()),e&2){let t=r(2);_(t.card),a(2),d(t.rows(3))}}function ye(e,n){if(e&1&&(o(0,"div",12),s(1,"p-skeleton",15)(2,"p-skeleton",16),i(),c(3,ke,4,2,"div",17,m)),e&2){let t=r();a(3),d(t.rows(2))}}function ve(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(13);f("ngTemplateOutlet",t)}}function Se(e,n){if(e&1&&(o(0,"div",22),s(1,"p-skeleton",23)(2,"p-skeleton",24),i(),g(3,25),s(4,"p-skeleton",26),o(5,"div",5),c(6,ve,1,1,"ng-container",10,m),i()),e&2){let t=r(),l=u(15);a(3),f("ngTemplateOutlet",l)("ngTemplateOutletContext",X(2,me,t.tiles())),a(3),d(t.rows(3))}}function we(e,n){e&1&&s(0,"p-skeleton",28)}function Te(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(13);f("ngTemplateOutlet",t)}}function be(e,n){if(e&1&&(o(0,"div",27),c(1,we,1,0,"p-skeleton",28,m),i(),g(3,25),s(4,"p-skeleton",26),o(5,"div",5),c(6,Te,1,1,"ng-container",10,m),i()),e&2){let t=r(),l=u(15);a(),d(t.rows(4)),a(2),f("ngTemplateOutlet",l)("ngTemplateOutletContext",V(2,ce)),a(3),d(t.rows(4))}}function Ee(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(17);f("ngTemplateOutlet",t)}}function Pe(e,n){if(e&1&&(o(0,"div",22),s(1,"p-skeleton",29)(2,"p-skeleton",28),i(),c(3,Ee,1,1,"ng-container",10,m)),e&2){let t=r();a(3),d(t.rows(2))}}function Ie(e,n){if(e&1&&g(0,10),e&2){r(2);let t=u(17);f("ngTemplateOutlet",t)}}function Me(e,n){if(e&1&&(o(0,"div",22),s(1,"p-skeleton",30)(2,"p-skeleton",31),i(),c(3,Ie,1,1,"ng-container",10,m)),e&2){let t=r();a(3),d(t.rows(2))}}function De(e,n){if(e&1&&(o(0,"div")(1,"div",32),s(2,"p-skeleton",33)(3,"p-skeleton",34),i(),s(4,"p-skeleton",35),i()),e&2){let t=r();_(t.card)}}function Fe(e,n){if(e&1&&(o(0,"div"),s(1,"p-skeleton",36)(2,"p-skeleton",37),i()),e&2){let t=r(2);_(t.card)}}function Ne(e,n){if(e&1&&(o(0,"div",27),c(1,Fe,3,2,"div",17,m),i()),e&2){let t=n.count,l=r();j("sm:grid-cols-3",t===3)("sm:grid-cols-4",t===4),a(),d(l.rows(t))}}function Be(e,n){e&1&&(o(0,"div",39),s(1,"p-skeleton",21)(2,"p-skeleton",40)(3,"p-skeleton",40)(4,"p-skeleton",41),i())}function Oe(e,n){if(e&1&&(o(0,"div")(1,"div",32),s(2,"p-skeleton",38)(3,"p-skeleton",21),i(),c(4,Be,5,0,"div",39,m),i()),e&2){let t=r();_(t.card),a(4),d(t.rows(3))}}var Re="flex flex-col gap-3 rounded-2xl border border-surface-200 bg-surface-0 p-4 dark:border-surface-800 dark:bg-surface-900",oe=class e{variant=h.required();tiles=h(3);card=Re;rows(n){return Array.from({length:n},(t,l)=>l)}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=C({type:e,selectors:[["app-page-skeleton"]],hostAttrs:["role","status",1,"block"],inputs:{variant:[1,"variant"],tiles:[1,"tiles"]},decls:18,vars:4,consts:[["listRow",""],["tileGrid",""],["setCard",""],[1,"sr-only"],[1,"flex","flex-col","gap-6"],[1,"flex","flex-col","gap-3"],["width","8rem","height","1rem"],["width","5rem","height","2rem"],["width","12rem","height","0.75rem"],["width","9rem","height","1.25rem"],[3,"ngTemplateOutlet"],["width","11rem","height","1.25rem"],[1,"flex","flex-wrap","gap-3"],["height","2.5rem","styleClass","!w-full sm:!w-64"],["width","10rem","height","2.5rem"],["height","2.5rem","styleClass","!w-full sm:!w-72"],["width","8rem","height","2.5rem"],[3,"class"],["width","7rem","height","1.25rem"],[1,"flex","items-center","justify-between","gap-3","py-1"],["width","60%","height","1rem"],["shape","circle","size","2rem"],[1,"flex","flex-col","gap-2"],["width","14rem","height","1.75rem"],["width","9rem","height","1rem"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],["height","12rem","borderRadius","1rem"],[1,"grid","grid-cols-2","gap-3"],["height","2.5rem"],["width","6rem","height","1rem"],["width","12rem","height","1.5rem"],["height","0.5rem","borderRadius","1rem"],[1,"flex","items-center","justify-between","gap-3"],["width","45%","height","1.125rem"],["width","4rem","height","0.875rem"],["width","70%","height","0.875rem"],["width","60%","height","0.75rem"],["width","4rem","height","1.75rem"],["width","50%","height","1.25rem"],[1,"flex","items-center","gap-3"],["height","2.5rem","styleClass","flex-1"],["width","2.5rem","height","2.5rem"]],template:function(t,l){if(t&1&&(o(0,"span",3),x(1),G(2,"translate"),i(),o(3,"div",4),v(4,ge,12,2)(5,_e,3,0,"div",5)(6,Ce,6,0)(7,ye,5,0)(8,Se,8,4)(9,be,8,3)(10,Pe,5,0)(11,Me,5,0),i(),N(12,De,5,2,"ng-template",null,0,w)(14,Ne,3,4,"ng-template",null,1,w)(16,Oe,6,2,"ng-template",null,2,w)),t&2){let p;a(),k(q(2,2,"common.loading")),a(3),S((p=l.variant())==="dashboard"?4:p==="cards"?5:p==="list"?6:p==="library"?7:p==="detail"?8:p==="progress"?9:p==="editor"?10:p==="workout"?11:-1)}},dependencies:[H,ie,L],styles:["[_nghost-%COMP%]{animation:_ngcontent-%COMP%_fade-in .2s ease-out .25s both}@keyframes _ngcontent-%COMP%_fade-in{0%{opacity:0}to{opacity:1}}"],changeDetection:0})};export{Y as a,oe as b};
