import{a as at}from"./chunk-4TLJP4OR.js";import{a as ot,b as se}from"./chunk-X2OQZLYY.js";import{a as et,b as tt}from"./chunk-OIRTBWBD.js";import{b as Ye,d as nt,e as it,g as P}from"./chunk-6ZDXZNNQ.js";import{A as Qe,Dd as Ge,Gd as Ke,Hd as Ue,Jd as Xe,Kc as re,Kd as Je,Lc as He,Nd as R,Vc as oe,Xd as Z,b as ze,d as $e,f as Re,h as Pe,ld as ae,me as rt,sd as Ze,td as We,u as ie,z as je}from"./chunk-BVCEEZL7.js";import{$b as Oe,Ab as V,Ac as k,B as he,Bb as M,Bc as Ne,C as fe,Db as w,Eb as l,Fb as q,G as _e,Gb as N,Gc as qe,H as be,Hb as De,Hc as H,Ib as Ie,J as we,Jb as g,Kb as C,La as s,Mb as Be,Nb as Fe,O as A,Ob as X,R as ve,Rb as Ae,Sb as J,T as h,Tb as z,Ub as $,Y as _,Z as b,Za as E,_ as ge,ac as Y,bb as ke,bc as y,c as de,cb as Te,cc as Ve,d as ce,db as m,ea as Q,fa as Ce,fc as f,gc as v,hc as ee,ja as ye,jc as B,kb as u,lb as D,mb as I,mc as S,n as F,na as K,o as me,pa as U,pb as Me,pc as te,qb as Se,qc as x,r as ue,rb as a,rc as ne,sb as p,tb as d,ua as xe,ub as O,yb as Le,zb as Ee}from"./chunk-45EUMIIL.js";import{a as G}from"./chunk-C6Q5SG76.js";var wt=()=>({exact:!0}),vt=()=>({paths:"exact",queryParams:"ignored",matrixParams:"ignored",fragment:"ignored"}),gt="bg-surface-0 text-color shadow-sm dark:bg-surface-900",st=class t{active=gt;static \u0275fac=function(e){return new(e||t)};static \u0275cmp=E({type:t,selectors:[["app-history-tabs"]],hostAttrs:[1,"block","mb-6"],decls:13,vars:17,consts:[["workouts","routerLinkActive"],["progress","routerLinkActive"],[1,"m-0","flex","list-none","gap-1","rounded-xl","bg-surface-100","p-1","dark:bg-surface-800"],[1,"flex-1"],["routerLink","/history",1,"block","rounded-lg","px-3","py-2","text-center","text-sm","font-medium","no-underline","text-surface-700","hover:text-color","dark:text-surface-200",3,"routerLinkActive","routerLinkActiveOptions"],["routerLink","/history/progress",1,"block","rounded-lg","px-3","py-2","text-center","text-sm","font-medium","no-underline","text-surface-700","hover:text-color","dark:text-surface-200",3,"routerLinkActive","routerLinkActiveOptions"]],template:function(e,n){if(e&1&&(p(0,"nav"),f(1,"translate"),p(2,"ul",2)(3,"li",3)(4,"a",4,0),z(6),f(7,"translate"),d()(),p(8,"li",3)(9,"a",5,1),z(11),f(12,"translate"),d()()()()),e&2){let i=X(5),o=X(10);u("aria-label",v(1,9,"history.tabs.label")),s(4),a("routerLinkActive",n.active)("routerLinkActiveOptions",Y(15,wt)),u("aria-current",i.isActive?"page":null),s(2),$(v(7,11,"history.tabs.workouts")),s(3),a("routerLinkActive",n.active)("routerLinkActiveOptions",Y(16,vt)),u("aria-current",o.isActive?"page":null),s(2),$(v(12,13,"history.tabs.progress"))}},dependencies:[je,Qe,H],encapsulation:2,changeDetection:0})};var lt=new Set,L,dt=(()=>{class t{_platform=h(ot);_nonce=h(xe,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):yt}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&Ct(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(n){return new(n||t)};static \u0275prov=A({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function Ct(t,r){if(!lt.has(t))try{L||(L=document.createElement("style"),r&&L.setAttribute("nonce",r),L.setAttribute("type","text/css"),document.head.appendChild(L)),L.sheet&&(L.sheet.insertRule(`@media ${t} {body{ }}`,0),lt.add(t))}catch(e){console.error(e)}}function yt(t){return{matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}var pe=(()=>{class t{_mediaMatcher=h(dt);_zone=h(Ce);_queries=new Map;_destroySubject=new ce;constructor(){}ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return pt(se(e)).some(i=>this._registerQuery(i).mql.matches)}observe(e){let i=pt(se(e)).map(c=>this._registerQuery(c).observable),o=me(i);return o=ue(o.pipe(fe(1)),o.pipe(_e(1),he(0))),o.pipe(F(c=>{let T={matches:!1,breakpoints:{}};return c.forEach(({matches:j,query:_t})=>{T.matches=T.matches||j,T.breakpoints[_t]=j}),T}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let n=this._mediaMatcher.matchMedia(e),o={observable:new de(c=>{let T=j=>this._zone.run(()=>c.next(j));return n.addListener(T),()=>{n.removeListener(T)}}).pipe(be(n),F(({matches:c})=>({query:e,matches:c})),we(this._destroySubject)),mql:n};return this._queries.set(e,o),o}static \u0275fac=function(n){return new(n||t)};static \u0275prov=A({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function pt(t){return t.map(r=>r.split(",")).reduce((r,e)=>r.concat(e)).map(r=>r.trim())}var ct=`
    .p-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border-style: solid;
        border-color: dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .p-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .p-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .p-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .p-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .p-drawer-full .p-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .p-drawer-left .p-drawer-enter-active {
        animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-left .p-drawer-leave-active {
        animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-right .p-drawer-enter-active {
        animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-right .p-drawer-leave-active {
        animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-top .p-drawer-enter-active {
        animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-top .p-drawer-leave-active {
        animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-bottom .p-drawer-enter-active {
        animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-bottom .p-drawer-leave-active {
        animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-full .p-drawer-enter-active {
        animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-full .p-drawer-leave-active {
        animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    
    .p-drawer-left .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .p-drawer-right .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .p-drawer-top .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .p-drawer-bottom .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .p-drawer-left .p-drawer-content,
    .p-drawer-right .p-drawer-content,
    .p-drawer-top .p-drawer-content,
    .p-drawer-bottom .p-drawer-content {
        width: 100%;
        height: 100%;
    }

    .p-drawer-open {
        display: flex;
    }

    .p-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }

    @keyframes p-animate-drawer-enter-left {
        from {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-left {
        to {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-right {
        from {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-right {
        to {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-top {
        from {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-top {
        to {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-bottom {
        from {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-bottom {
        to {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-full {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-drawer-leave-full {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;var xt=["header"],kt=["footer"],Tt=["content"],Mt=["closeicon"],St=["headless"],Lt=["container"],Et=["closeButton"],Dt=["*"];function It(t,r){t&1&&V(0)}function Bt(t,r){if(t&1&&m(0,It,1,0,"ng-container",4),t&2){let e=l(2);a("ngTemplateOutlet",e.headlessTemplate||e._headlessTemplate)}}function Ft(t,r){t&1&&V(0)}function At(t,r){if(t&1&&(p(0,"div",9),z(1),d()),t&2){let e=l(3);J(e.cx("title")),a("pBind",e.ptm("title")),s(),$(e.header)}}function Ot(t,r){t&1&&(ge(),O(0,"svg",12)),t&2&&u("data-pc-section","closeicon")}function Vt(t,r){}function Nt(t,r){t&1&&m(0,Vt,0,0,"ng-template")}function zt(t,r){if(t&1&&m(0,Ot,1,1,"svg",11)(1,Nt,1,0,null,4),t&2){let e=l(4);a("ngIf",!e.closeIconTemplate&&!e._closeIconTemplate),s(),a("ngTemplateOutlet",e.closeIconTemplate||e._closeIconTemplate)}}function $t(t,r){if(t&1){let e=M();p(0,"p-button",10),w("onClick",function(i){_(e);let o=l(3);return b(o.close(i))})("keydown.enter",function(i){_(e);let o=l(3);return b(o.close(i))}),m(1,zt,2,2,"ng-template",null,1,B),d()}if(t&2){let e=l(3);a("pt",e.ptm("pcCloseButton"))("ngClass",e.cx("pcCloseButton"))("buttonProps",e.closeButtonProps)("ariaLabel",e.ariaCloseLabel)("unstyled",e.unstyled()),u("data-pc-group-section","iconcontainer")}}function Rt(t,r){t&1&&V(0)}function Pt(t,r){t&1&&V(0)}function jt(t,r){if(t&1&&(Le(0),p(1,"div",5),m(2,Pt,1,0,"ng-container",4),d(),Ee()),t&2){let e=l(3);s(),a("pBind",e.ptm("footer"))("ngClass",e.cx("footer")),u("data-pc-section","footer"),s(),a("ngTemplateOutlet",e.footerTemplate||e._footerTemplate)}}function Qt(t,r){if(t&1&&(p(0,"div",5),m(1,Ft,1,0,"ng-container",4)(2,At,2,4,"div",6)(3,$t,3,6,"p-button",7),d(),p(4,"div",5),N(5),m(6,Rt,1,0,"ng-container",4),d(),m(7,jt,3,4,"ng-container",8)),t&2){let e=l(2);a("pBind",e.ptm("header"))("ngClass",e.cx("header")),u("data-pc-section","header"),s(),a("ngTemplateOutlet",e.headerTemplate||e._headerTemplate),s(),a("ngIf",e.header),s(),a("ngIf",e.showCloseIcon&&e.closable),s(),a("pBind",e.ptm("content"))("ngClass",e.cx("content")),u("data-pc-section","content"),s(2),a("ngTemplateOutlet",e.contentTemplate||e._contentTemplate),s(),a("ngIf",e.footerTemplate||e._footerTemplate)}}function qt(t,r){if(t&1){let e=M();p(0,"div",3,0),w("pMotionOnBeforeEnter",function(i){_(e);let o=l();return b(o.onBeforeEnter(i))})("pMotionOnAfterLeave",function(i){_(e);let o=l();return b(o.onAfterLeave(i))})("keydown",function(i){_(e);let o=l();return b(o.onKeyDown(i))}),D(2,Bt,1,1,"ng-container")(3,Qt,8,11),d()}if(t&2){let e=l();Ae(e.style),J(e.cn(e.cx("root"),e.styleClass)),a("pBind",e.ptm("root"))("pMotion",e.visible)("pMotionAppear",!0)("pMotionEnterActiveClass",e.$enterAnimation())("pMotionLeaveActiveClass",e.$leaveAnimation())("pMotionOptions",e.computedMotionOptions()),u("data-p",e.dataP)("data-p-open",e.visible),s(2),I(e.headlessTemplate||e._headlessTemplate?2:3)}}var Ht=`
${ct}

/** For PrimeNG **/
.p-drawer {
    position: fixed;
}

.p-drawer-left {
    top: 0;
    left: 0;
    width: 20rem;
    height: 100%;
    border-inline-end-width: 1px;
}

.p-drawer-right {
    top: 0;
    right: 0;
    width: 20rem;
    height: 100%;
    border-inline-start-width: 1px;
}

.p-drawer-top {
    top: 0;
    left: 0;
    width: 100%;
    height: 10rem;
    border-block-end-width: 1px;
}

.p-drawer-bottom {
    bottom: 0;
    left: 0;
    width: 100%;
    height: 10rem;
    border-block-start-width: 1px;
}

.p-drawer-full {
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    -webkit-transition: none;
    transition: none;
}

/* Animations */
.p-drawer-enter-left {
    animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-left {
    animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-right {
    animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-right {
    animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-top {
    animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-top {
    animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-bottom {
    animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-bottom {
    animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-enter-full {
    animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}

.p-drawer-leave-full {
    animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
}
`,Zt={mask:({instance:t})=>["p-drawer-mask",{"p-overlay-mask p-overlay-mask-enter-active":t.modal},{"p-drawer-full":t.fullScreen()}],root:({instance:t})=>["p-drawer p-component",{"p-drawer-full":t.fullScreen(),"p-drawer-open":t.visible},`p-drawer-${t.position()}`],header:"p-drawer-header",title:"p-drawer-title",pcCloseButton:"p-drawer-close-button",content:"p-drawer-content",footer:"p-drawer-footer"},mt=(()=>{class t extends Ge{name="drawer";style=Ht;classes=Zt;static \u0275fac=(()=>{let e;return function(i){return(e||(e=K(t)))(i||t)}})();static \u0275prov=A({token:t,factory:t.\u0275fac})}return t})();var ut=new ve("DRAWER_INSTANCE"),W=(()=>{class t extends Ue{componentName="Drawer";$pcDrawer=h(ut,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=h(R,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("host"))}appendTo=x(void 0);motionOptions=x(void 0);computedMotionOptions=S(()=>G(G({},this.ptm("motion")),this.motionOptions()));blockScroll=!1;style;styleClass;ariaCloseLabel;autoZIndex=!0;baseZIndex=0;modal=!0;closeButtonProps={severity:"secondary",text:!0,rounded:!0};dismissible=!0;showCloseIcon=!0;closeOnEscape=!0;transitionOptions="150ms cubic-bezier(0, 0, 0.2, 1)";get visible(){return this._visible??!1}set visible(e){this._visible=e,this._visible&&!this.modalVisible&&(this.modalVisible=!0)}position=x("left");fullScreen=x(!1);$enterAnimation=S(()=>this.fullScreen()?"p-drawer-enter-full":`p-drawer-enter-${this.position()}`);$leaveAnimation=S(()=>this.fullScreen()?"p-drawer-leave-full":`p-drawer-leave-${this.position()}`);header;maskStyle;closable=!0;onShow=new Q;onHide=new Q;visibleChange=new Q;containerViewChild;closeButtonViewChild;initialized;_visible;_position="left";_fullScreen=!1;modalVisible=!1;container;mask;maskClickListener;documentEscapeListener;animationEndListener;_componentStyle=h(mt);onAfterViewInit(){this.initialized=!0}headerTemplate;footerTemplate;contentTemplate;closeIconTemplate;headlessTemplate;$appendTo=S(()=>this.appendTo()||this.config.overlayAppendTo());_headerTemplate;_footerTemplate;_contentTemplate;_closeIconTemplate;_headlessTemplate;templates;onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case"content":this._contentTemplate=e.template;break;case"header":this._headerTemplate=e.template;break;case"footer":this._footerTemplate=e.template;break;case"closeicon":this._closeIconTemplate=e.template;break;case"headless":this._headlessTemplate=e.template;break;default:this._contentTemplate=e.template;break}})}onKeyDown(e){e.code==="Escape"&&this.hide(!1)}show(){this.container?.setAttribute(this.$attrSelector,""),this.autoZIndex&&P.set("modal",this.container,this.baseZIndex||this.config.zIndex.modal),this.modal&&this.enableModality(),this.onShow.emit({}),this.visibleChange.emit(!0)}hide(e=!0){e&&this.onHide.emit({}),this.modal&&this.disableModality()}close(e){this.hide(),this.visibleChange.emit(!1),this.cd.markForCheck(),e.preventDefault()}enableModality(){let e=this.document.querySelectorAll('[data-p-open="true"]'),n=e.length,i=n==1?String(parseInt(this.container.style.zIndex)-1):String(parseInt(e[n-1].style.zIndex)-1);if(!this.mask){if(this.mask=this.renderer.createElement("div"),this.mask){let o=`z-index: ${i};${this.getMaskStyle()}`;ae(this.mask,"style",o),ae(this.mask,"data-p",this.dataP),re(this.mask,this.cx("mask"))}this.dismissible&&(this.maskClickListener=this.renderer.listen(this.mask,"click",o=>{this.dismissible&&this.close(o)})),this.renderer.appendChild(this.document.body,this.mask),this.blockScroll&&Xe()}}getMaskStyle(){return this.maskStyle?Object.entries(this.maskStyle).map(([e,n])=>`${e}: ${n}`).join("; "):""}disableModality(){this.mask&&(!this.$unstyled()&&He(this.mask,"p-overlay-mask-enter-active"),!this.$unstyled()&&re(this.mask,"p-overlay-mask-leave-active"),this.animationEndListener=this.renderer.listen(this.mask,"animationend",this.destroyModal.bind(this)))}destroyModal(){this.unbindMaskClickListener(),this.mask&&this.renderer.removeChild(this.document.body,this.mask),this.blockScroll&&Je(),this.unbindAnimationEndListener(),this.mask=null}onBeforeEnter(e){this.container=e.element,this.appendContainer(),this.show(),this.closeOnEscape&&this.bindDocumentEscapeListener()}onAfterLeave(){this.hide(!1),P.clear(this.container),this.unbindGlobalListeners(),this.modalVisible=!1,this.container=null}appendContainer(){this.$appendTo()&&this.$appendTo()!=="self"&&(this.$appendTo()==="body"?oe(this.document.body,this.container):oe(this.$appendTo(),this.container))}bindDocumentEscapeListener(){let e=this.el?this.el.nativeElement.ownerDocument:this.document;this.documentEscapeListener=this.renderer.listen(e,"keydown",n=>{n.which==27&&parseInt(this.container?.style.zIndex)===P.get(this.container)&&this.close(n)})}unbindDocumentEscapeListener(){this.documentEscapeListener&&(this.documentEscapeListener(),this.documentEscapeListener=null)}unbindMaskClickListener(){this.maskClickListener&&(this.maskClickListener(),this.maskClickListener=null)}unbindGlobalListeners(){this.unbindMaskClickListener(),this.unbindDocumentEscapeListener()}unbindAnimationEndListener(){this.animationEndListener&&this.mask&&(this.animationEndListener(),this.animationEndListener=null)}onDestroy(){this.initialized=!1,this.visible&&this.modal&&this.destroyModal(),this.$appendTo()&&this.container&&this.renderer.appendChild(this.el.nativeElement,this.container),this.container&&this.autoZIndex&&P.clear(this.container),this.container=null,this.unbindGlobalListeners(),this.unbindAnimationEndListener()}get dataP(){return this.cn({"full-screen":this.position()==="full",[this.position()]:this.position(),open:this.visible,modal:this.modal})}static \u0275fac=(()=>{let e;return function(i){return(e||(e=K(t)))(i||t)}})();static \u0275cmp=E({type:t,selectors:[["p-drawer"]],contentQueries:function(n,i,o){if(n&1&&De(o,xt,4)(o,kt,4)(o,Tt,4)(o,Mt,4)(o,St,4)(o,Ze,4),n&2){let c;g(c=C())&&(i.headerTemplate=c.first),g(c=C())&&(i.footerTemplate=c.first),g(c=C())&&(i.contentTemplate=c.first),g(c=C())&&(i.closeIconTemplate=c.first),g(c=C())&&(i.headlessTemplate=c.first),g(c=C())&&(i.templates=c)}},viewQuery:function(n,i){if(n&1&&Ie(Lt,5)(Et,5),n&2){let o;g(o=C())&&(i.containerViewChild=o.first),g(o=C())&&(i.closeButtonViewChild=o.first)}},inputs:{appendTo:[1,"appendTo"],motionOptions:[1,"motionOptions"],blockScroll:[2,"blockScroll","blockScroll",k],style:"style",styleClass:"styleClass",ariaCloseLabel:"ariaCloseLabel",autoZIndex:[2,"autoZIndex","autoZIndex",k],baseZIndex:[2,"baseZIndex","baseZIndex",Ne],modal:[2,"modal","modal",k],closeButtonProps:"closeButtonProps",dismissible:[2,"dismissible","dismissible",k],showCloseIcon:[2,"showCloseIcon","showCloseIcon",k],closeOnEscape:[2,"closeOnEscape","closeOnEscape",k],transitionOptions:"transitionOptions",visible:"visible",position:[1,"position"],fullScreen:[1,"fullScreen"],header:"header",maskStyle:"maskStyle",closable:[2,"closable","closable",k]},outputs:{onShow:"onShow",onHide:"onHide",visibleChange:"visibleChange"},features:[Oe([mt,{provide:ut,useExisting:t},{provide:Ke,useExisting:t}]),ke([R]),Te],ngContentSelectors:Dt,decls:1,vars:1,consts:[["container",""],["icon",""],["role","complementary","pFocusTrap","",3,"pBind","pMotion","pMotionAppear","pMotionEnterActiveClass","pMotionLeaveActiveClass","pMotionOptions","class","style"],["role","complementary","pFocusTrap","",3,"pMotionOnBeforeEnter","pMotionOnAfterLeave","keydown","pBind","pMotion","pMotionAppear","pMotionEnterActiveClass","pMotionLeaveActiveClass","pMotionOptions"],[4,"ngTemplateOutlet"],[3,"pBind","ngClass"],[3,"pBind","class",4,"ngIf"],[3,"pt","ngClass","buttonProps","ariaLabel","unstyled","onClick","keydown.enter",4,"ngIf"],[4,"ngIf"],[3,"pBind"],[3,"onClick","keydown.enter","pt","ngClass","buttonProps","ariaLabel","unstyled"],["data-p-icon","times",4,"ngIf"],["data-p-icon","times"]],template:function(n,i){n&1&&(q(),D(0,qt,4,13,"div",2)),n&2&&I(i.modalVisible?0:-1)},dependencies:[Pe,ze,$e,Re,Z,Ye,We,R,tt,et,it,nt],encapsulation:2,changeDetection:0})}return t})();var Wt=["trigger"],Gt=[[["","filterSearch",""]],"*"],Kt=["[filterSearch]","*"],Ut=t=>({"aria-haspopup":"dialog","aria-expanded":t}),Xt=t=>({root:t}),Jt=t=>({role:"dialog","aria-modal":"true","aria-labelledby":t}),Yt=t=>({id:t}),en=(t,r)=>({root:t,title:r}),ft=t=>({label:t}),tn=t=>({"aria-label":t}),nn=t=>({removeIcon:t}),rn=(t,r)=>r.key;function on(t,r){t&1&&O(0,"app-icon",9)}function an(t,r){if(t&1){let e=M();p(0,"p-chip",12),f(1,"translate"),w("onRemove",function(){_(e);let i=l().$implicit,o=l(2);return b(o.chipRemove.emit(i.key))}),d()}if(t&2){let e=l().$implicit;a("label",e.label)("removable",!0)("pt",y(10,nn,y(8,tn,ee(1,3,"filters.remove",y(6,ft,e.label)))))}}function sn(t,r){t&1&&O(0,"app-icon",14)}function ln(t,r){if(t&1){let e=M();p(0,"p-button",13),f(1,"translate"),w("onClick",function(){_(e);let i=l(3);return b(i.open.set(!0))}),m(2,sn,1,0,"ng-template",null,1,B),d()}if(t&2){let e=l().$implicit;a("rounded",!0)("label",e.label)("ariaLabel",ee(1,3,"filters.change",y(6,ft,e.label)))}}function pn(t,r){if(t&1&&(p(0,"li"),D(1,an,2,12,"p-chip",10)(2,ln,4,8,"p-button",11),d()),t&2){let e=r.$implicit;s(),I(e.removable?1:2)}}function dn(t,r){if(t&1&&(p(0,"ul",6),f(1,"translate"),Me(2,pn,3,1,"li",null,rn),d()),t&2){let e=l();u("aria-label",v(1,1,"filters.active")),s(2),Se(e.chips())}}function cn(t,r){if(t&1){let e=M();p(0,"div",3)(1,"p-button",15),f(2,"translate"),w("onClick",function(){_(e);let i=l();return b(i.resetFilters.emit())}),d(),p(3,"p-button",16),w("onClick",function(){_(e);let i=l();return b(i.open.set(!1))}),d()()}if(t&2){let e=l();s(),a("text",!0)("label",v(2,5,"filters.reset"))("disabled",e.activeCount()===0),s(2),a("fluid",!0)("label",e.resultLabel())}}var mn=0,ht=class t{translate=h(qe);langChange=ie(this.translate.onLangChange);chips=x([]);activeCount=x(0);resultLabel=x.required();chipRemove=te();resetFilters=te();open=ye(!1);titleId=`filter-bar-${mn++}-title`;wide=ie(h(pe).observe("(min-width: 640px)").pipe(F(r=>r.matches)),{initialValue:!1});trigger=ne.required("trigger",{read:U});drawer=ne.required(W);triggerLabel=S(()=>{this.langChange();let r=this.activeCount();return r>0?this.translate.instant("filters.title_active",{count:r}):this.translate.instant("filters.title")});focusSheet(){this.drawer().container?.querySelector('button, input, [tabindex="0"]')?.focus()}returnFocus(){this.trigger().nativeElement.querySelector("button")?.focus()}static \u0275fac=function(e){return new(e||t)};static \u0275cmp=E({type:t,selectors:[["app-filter-bar"]],viewQuery:function(e,n){e&1&&Be(n.trigger,Wt,5,U)(n.drawer,W,5),e&2&&Fe(2)},hostAttrs:[1,"block"],inputs:{chips:[1,"chips"],activeCount:[1,"activeCount"],resultLabel:[1,"resultLabel"]},outputs:{chipRemove:"chipRemove",resetFilters:"resetFilters"},ngContentSelectors:Kt,decls:16,vars:30,consts:[["trigger",""],["icon",""],["footer",""],[1,"flex","items-center","gap-2"],[1,"min-w-0","flex-1"],["severity","secondary",3,"onClick","outlined","label","badge","ariaLabel","pt"],[1,"m-0","mt-3","flex","list-none","flex-wrap","gap-2","p-0"],[3,"visibleChange","onShow","onHide","visible","position","header","blockScroll","ariaCloseLabel","styleClass","pt"],[1,"flex","flex-col","gap-4","pt-1"],["name","filter"],[3,"label","removable","pt"],["size","small","severity","secondary","iconPos","right",3,"rounded","label","ariaLabel"],[3,"onRemove","label","removable","pt"],["size","small","severity","secondary","iconPos","right",3,"onClick","rounded","label","ariaLabel"],["name","chevron-down"],["severity","secondary",3,"onClick","text","label","disabled"],[1,"flex-1",3,"onClick","fluid","label"]],template:function(e,n){e&1&&(q(Gt),p(0,"div",3)(1,"div",4),N(2),d(),p(3,"p-button",5,0),f(5,"translate"),w("onClick",function(){return n.open.set(!0)}),m(6,on,1,0,"ng-template",null,1,B),d()(),D(8,dn,4,3,"ul",6),p(9,"p-drawer",7),f(10,"translate"),f(11,"translate"),w("visibleChange",function(o){return n.open.set(o)})("onShow",function(){return n.focusSheet()})("onHide",function(){return n.returnFocus()}),p(12,"div",8),N(13,1),d(),m(14,cn,4,7,"ng-template",null,2,B),d()),e&2&&(s(3),a("outlined",!0)("label",v(5,13,"filters.title"))("badge",n.activeCount()>0?""+n.activeCount():void 0)("ariaLabel",n.triggerLabel())("pt",y(21,Xt,y(19,Ut,n.open()))),s(5),I(n.chips().length>0?8:-1),s(),a("visible",n.open())("position",n.wide()?"right":"bottom")("header",v(10,15,"filters.title"))("blockScroll",!0)("ariaCloseLabel",v(11,17,"actions.close"))("styleClass",n.wide()?"w-96 max-w-full":"h-auto max-h-[85dvh] rounded-t-2xl")("pt",Ve(27,en,y(23,Jt,n.titleId),y(25,Yt,n.titleId))))},dependencies:[Z,at,W,rt,H],encapsulation:2,changeDetection:0})};export{pe as a,ht as b,st as c};
