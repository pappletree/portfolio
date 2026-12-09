import{a as fe,b as we}from"./chunk-VNGUEC6J.js";import{b as he,d as _e,e as be,g as x}from"./chunk-CBASIXU6.js";import{Ed as le,Hd as de,Id as pe,Kd as ce,Lc as B,Ld as me,Mc as re,Od as C,Wc as O,Yd as ue,b as te,d as ne,f as ie,h as ae,md as z,td as oe,ud as se}from"./chunk-YC5IHTO5.js";import{Ab as v,Bb as S,Db as L,Dc as h,Eb as s,Ec as ee,Fb as q,Gb as G,Hb as H,Ib as K,Jb as c,Kb as m,La as d,O as V,R as $,Rb as W,Sb as A,T as k,Tb as U,Ub as J,Y as _,Z as b,Za as F,_ as N,bb as P,cb as Q,cc as X,db as p,ea as T,kb as u,lb as E,mb as I,mc as Y,na as D,pc as g,rb as r,sb as f,tb as w,tc as y,ub as R,yb as Z,zb as j}from"./chunk-3S4ISB5P.js";import{a as M}from"./chunk-C6Q5SG76.js";var ve=`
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
`;var Ce=["header"],xe=["footer"],ke=["content"],Te=["closeicon"],Me=["headless"],De=["container"],Ee=["closeButton"],Ie=["*"];function Se(t,o){t&1&&v(0)}function Le(t,o){if(t&1&&p(0,Se,1,0,"ng-container",4),t&2){let e=s(2);r("ngTemplateOutlet",e.headlessTemplate||e._headlessTemplate)}}function Ae(t,o){t&1&&v(0)}function Be(t,o){if(t&1&&(f(0,"div",9),U(1),w()),t&2){let e=s(3);A(e.cx("title")),r("pBind",e.ptm("title")),d(),J(e.header)}}function Oe(t,o){t&1&&(N(),R(0,"svg",12)),t&2&&u("data-pc-section","closeicon")}function ze(t,o){}function Ve(t,o){t&1&&p(0,ze,0,0,"ng-template")}function $e(t,o){if(t&1&&p(0,Oe,1,1,"svg",11)(1,Ve,1,0,null,4),t&2){let e=s(4);r("ngIf",!e.closeIconTemplate&&!e._closeIconTemplate),d(),r("ngTemplateOutlet",e.closeIconTemplate||e._closeIconTemplate)}}function Ne(t,o){if(t&1){let e=S();f(0,"p-button",10),L("onClick",function(n){_(e);let i=s(3);return b(i.close(n))})("keydown.enter",function(n){_(e);let i=s(3);return b(i.close(n))}),p(1,$e,2,2,"ng-template",null,1,Y),w()}if(t&2){let e=s(3);r("pt",e.ptm("pcCloseButton"))("ngClass",e.cx("pcCloseButton"))("buttonProps",e.closeButtonProps)("ariaLabel",e.ariaCloseLabel)("unstyled",e.unstyled()),u("data-pc-group-section","iconcontainer")}}function Fe(t,o){t&1&&v(0)}function Pe(t,o){t&1&&v(0)}function Qe(t,o){if(t&1&&(Z(0),f(1,"div",5),p(2,Pe,1,0,"ng-container",4),w(),j()),t&2){let e=s(3);d(),r("pBind",e.ptm("footer"))("ngClass",e.cx("footer")),u("data-pc-section","footer"),d(),r("ngTemplateOutlet",e.footerTemplate||e._footerTemplate)}}function Re(t,o){if(t&1&&(f(0,"div",5),p(1,Ae,1,0,"ng-container",4)(2,Be,2,4,"div",6)(3,Ne,3,6,"p-button",7),w(),f(4,"div",5),G(5),p(6,Fe,1,0,"ng-container",4),w(),p(7,Qe,3,4,"ng-container",8)),t&2){let e=s(2);r("pBind",e.ptm("header"))("ngClass",e.cx("header")),u("data-pc-section","header"),d(),r("ngTemplateOutlet",e.headerTemplate||e._headerTemplate),d(),r("ngIf",e.header),d(),r("ngIf",e.showCloseIcon&&e.closable),d(),r("pBind",e.ptm("content"))("ngClass",e.cx("content")),u("data-pc-section","content"),d(2),r("ngTemplateOutlet",e.contentTemplate||e._contentTemplate),d(),r("ngIf",e.footerTemplate||e._footerTemplate)}}function Ze(t,o){if(t&1){let e=S();f(0,"div",3,0),L("pMotionOnBeforeEnter",function(n){_(e);let i=s();return b(i.onBeforeEnter(n))})("pMotionOnAfterLeave",function(n){_(e);let i=s();return b(i.onAfterLeave(n))})("keydown",function(n){_(e);let i=s();return b(i.onKeyDown(n))}),E(2,Le,1,1,"ng-container")(3,Re,8,11),w()}if(t&2){let e=s();W(e.style),A(e.cn(e.cx("root"),e.styleClass)),r("pBind",e.ptm("root"))("pMotion",e.visible)("pMotionAppear",!0)("pMotionEnterActiveClass",e.$enterAnimation())("pMotionLeaveActiveClass",e.$leaveAnimation())("pMotionOptions",e.computedMotionOptions()),u("data-p",e.dataP)("data-p-open",e.visible),d(2),I(e.headlessTemplate||e._headlessTemplate?2:3)}}var je=`
${ve}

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
`,qe={mask:({instance:t})=>["p-drawer-mask",{"p-overlay-mask p-overlay-mask-enter-active":t.modal},{"p-drawer-full":t.fullScreen()}],root:({instance:t})=>["p-drawer p-component",{"p-drawer-full":t.fullScreen(),"p-drawer-open":t.visible},`p-drawer-${t.position()}`],header:"p-drawer-header",title:"p-drawer-title",pcCloseButton:"p-drawer-close-button",content:"p-drawer-content",footer:"p-drawer-footer"},ge=(()=>{class t extends le{name="drawer";style=je;classes=qe;static \u0275fac=(()=>{let e;return function(n){return(e||(e=D(t)))(n||t)}})();static \u0275prov=V({token:t,factory:t.\u0275fac})}return t})();var ye=new $("DRAWER_INSTANCE"),kt=(()=>{class t extends pe{componentName="Drawer";$pcDrawer=k(ye,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=k(C,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("host"))}appendTo=y(void 0);motionOptions=y(void 0);computedMotionOptions=g(()=>M(M({},this.ptm("motion")),this.motionOptions()));blockScroll=!1;style;styleClass;ariaCloseLabel;autoZIndex=!0;baseZIndex=0;modal=!0;closeButtonProps={severity:"secondary",text:!0,rounded:!0};dismissible=!0;showCloseIcon=!0;closeOnEscape=!0;transitionOptions="150ms cubic-bezier(0, 0, 0.2, 1)";get visible(){return this._visible??!1}set visible(e){this._visible=e,this._visible&&!this.modalVisible&&(this.modalVisible=!0)}position=y("left");fullScreen=y(!1);$enterAnimation=g(()=>this.fullScreen()?"p-drawer-enter-full":`p-drawer-enter-${this.position()}`);$leaveAnimation=g(()=>this.fullScreen()?"p-drawer-leave-full":`p-drawer-leave-${this.position()}`);header;maskStyle;closable=!0;onShow=new T;onHide=new T;visibleChange=new T;containerViewChild;closeButtonViewChild;initialized;_visible;_position="left";_fullScreen=!1;modalVisible=!1;container;mask;maskClickListener;documentEscapeListener;animationEndListener;_componentStyle=k(ge);onAfterViewInit(){this.initialized=!0}headerTemplate;footerTemplate;contentTemplate;closeIconTemplate;headlessTemplate;$appendTo=g(()=>this.appendTo()||this.config.overlayAppendTo());_headerTemplate;_footerTemplate;_contentTemplate;_closeIconTemplate;_headlessTemplate;templates;onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case"content":this._contentTemplate=e.template;break;case"header":this._headerTemplate=e.template;break;case"footer":this._footerTemplate=e.template;break;case"closeicon":this._closeIconTemplate=e.template;break;case"headless":this._headlessTemplate=e.template;break;default:this._contentTemplate=e.template;break}})}onKeyDown(e){e.code==="Escape"&&this.hide(!1)}show(){this.container?.setAttribute(this.$attrSelector,""),this.autoZIndex&&x.set("modal",this.container,this.baseZIndex||this.config.zIndex.modal),this.modal&&this.enableModality(),this.onShow.emit({}),this.visibleChange.emit(!0)}hide(e=!0){e&&this.onHide.emit({}),this.modal&&this.disableModality()}close(e){this.hide(),this.visibleChange.emit(!1),this.cd.markForCheck(),e.preventDefault()}enableModality(){let e=this.document.querySelectorAll('[data-p-open="true"]'),a=e.length,n=a==1?String(parseInt(this.container.style.zIndex)-1):String(parseInt(e[a-1].style.zIndex)-1);if(!this.mask){if(this.mask=this.renderer.createElement("div"),this.mask){let i=`z-index: ${n};${this.getMaskStyle()}`;z(this.mask,"style",i),z(this.mask,"data-p",this.dataP),B(this.mask,this.cx("mask"))}this.dismissible&&(this.maskClickListener=this.renderer.listen(this.mask,"click",i=>{this.dismissible&&this.close(i)})),this.renderer.appendChild(this.document.body,this.mask),this.blockScroll&&ce()}}getMaskStyle(){return this.maskStyle?Object.entries(this.maskStyle).map(([e,a])=>`${e}: ${a}`).join("; "):""}disableModality(){this.mask&&(!this.$unstyled()&&re(this.mask,"p-overlay-mask-enter-active"),!this.$unstyled()&&B(this.mask,"p-overlay-mask-leave-active"),this.animationEndListener=this.renderer.listen(this.mask,"animationend",this.destroyModal.bind(this)))}destroyModal(){this.unbindMaskClickListener(),this.mask&&this.renderer.removeChild(this.document.body,this.mask),this.blockScroll&&me(),this.unbindAnimationEndListener(),this.mask=null}onBeforeEnter(e){this.container=e.element,this.appendContainer(),this.show(),this.closeOnEscape&&this.bindDocumentEscapeListener()}onAfterLeave(){this.hide(!1),x.clear(this.container),this.unbindGlobalListeners(),this.modalVisible=!1,this.container=null}appendContainer(){this.$appendTo()&&this.$appendTo()!=="self"&&(this.$appendTo()==="body"?O(this.document.body,this.container):O(this.$appendTo(),this.container))}bindDocumentEscapeListener(){let e=this.el?this.el.nativeElement.ownerDocument:this.document;this.documentEscapeListener=this.renderer.listen(e,"keydown",a=>{a.which==27&&parseInt(this.container?.style.zIndex)===x.get(this.container)&&this.close(a)})}unbindDocumentEscapeListener(){this.documentEscapeListener&&(this.documentEscapeListener(),this.documentEscapeListener=null)}unbindMaskClickListener(){this.maskClickListener&&(this.maskClickListener(),this.maskClickListener=null)}unbindGlobalListeners(){this.unbindMaskClickListener(),this.unbindDocumentEscapeListener()}unbindAnimationEndListener(){this.animationEndListener&&this.mask&&(this.animationEndListener(),this.animationEndListener=null)}onDestroy(){this.initialized=!1,this.visible&&this.modal&&this.destroyModal(),this.$appendTo()&&this.container&&this.renderer.appendChild(this.el.nativeElement,this.container),this.container&&this.autoZIndex&&x.clear(this.container),this.container=null,this.unbindGlobalListeners(),this.unbindAnimationEndListener()}get dataP(){return this.cn({"full-screen":this.position()==="full",[this.position()]:this.position(),open:this.visible,modal:this.modal})}static \u0275fac=(()=>{let e;return function(n){return(e||(e=D(t)))(n||t)}})();static \u0275cmp=F({type:t,selectors:[["p-drawer"]],contentQueries:function(a,n,i){if(a&1&&H(i,Ce,4)(i,xe,4)(i,ke,4)(i,Te,4)(i,Me,4)(i,oe,4),a&2){let l;c(l=m())&&(n.headerTemplate=l.first),c(l=m())&&(n.footerTemplate=l.first),c(l=m())&&(n.contentTemplate=l.first),c(l=m())&&(n.closeIconTemplate=l.first),c(l=m())&&(n.headlessTemplate=l.first),c(l=m())&&(n.templates=l)}},viewQuery:function(a,n){if(a&1&&K(De,5)(Ee,5),a&2){let i;c(i=m())&&(n.containerViewChild=i.first),c(i=m())&&(n.closeButtonViewChild=i.first)}},inputs:{appendTo:[1,"appendTo"],motionOptions:[1,"motionOptions"],blockScroll:[2,"blockScroll","blockScroll",h],style:"style",styleClass:"styleClass",ariaCloseLabel:"ariaCloseLabel",autoZIndex:[2,"autoZIndex","autoZIndex",h],baseZIndex:[2,"baseZIndex","baseZIndex",ee],modal:[2,"modal","modal",h],closeButtonProps:"closeButtonProps",dismissible:[2,"dismissible","dismissible",h],showCloseIcon:[2,"showCloseIcon","showCloseIcon",h],closeOnEscape:[2,"closeOnEscape","closeOnEscape",h],transitionOptions:"transitionOptions",visible:"visible",position:[1,"position"],fullScreen:[1,"fullScreen"],header:"header",maskStyle:"maskStyle",closable:[2,"closable","closable",h]},outputs:{onShow:"onShow",onHide:"onHide",visibleChange:"visibleChange"},features:[X([ge,{provide:ye,useExisting:t},{provide:de,useExisting:t}]),P([C]),Q],ngContentSelectors:Ie,decls:1,vars:1,consts:[["container",""],["icon",""],["role","complementary","pFocusTrap","",3,"pBind","pMotion","pMotionAppear","pMotionEnterActiveClass","pMotionLeaveActiveClass","pMotionOptions","class","style"],["role","complementary","pFocusTrap","",3,"pMotionOnBeforeEnter","pMotionOnAfterLeave","keydown","pBind","pMotion","pMotionAppear","pMotionEnterActiveClass","pMotionLeaveActiveClass","pMotionOptions"],[4,"ngTemplateOutlet"],[3,"pBind","ngClass"],[3,"pBind","class",4,"ngIf"],[3,"pt","ngClass","buttonProps","ariaLabel","unstyled","onClick","keydown.enter",4,"ngIf"],[4,"ngIf"],[3,"pBind"],[3,"onClick","keydown.enter","pt","ngClass","buttonProps","ariaLabel","unstyled"],["data-p-icon","times",4,"ngIf"],["data-p-icon","times"]],template:function(a,n){a&1&&(q(),E(0,Ze,4,13,"div",2)),a&2&&I(n.modalVisible?0:-1)},dependencies:[ae,te,ne,ie,ue,he,se,C,we,fe,be,_e],encapsulation:2,changeDetection:0})}return t})();export{kt as a};
