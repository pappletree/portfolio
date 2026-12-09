import{$a as u,Aa as b,Ba as h,C as w,Ca as v,Cb as Z,Ch as fe,E as z,Ec as se,G as l,Gc as ie,Ia as C,J as S,Ja as V,Jb as I,K as B,L as A,La as H,Na as a,Nb as ee,Oa as Q,P as E,Pa as L,Pc as ae,Qa as q,Qb as ne,Qf as M,S as O,Sa as _,Sb as te,Ta as y,V as k,Vb as oe,Xa as G,Yg as ce,Z as P,Za as W,Zg as le,ab as $,ba as r,bb as J,bh as pe,cg as re,eh as de,fh as me,gh as x,ha as D,kb as K,la as N,ma as F,mb as U,na as f,oi as be,qa as c,ra as j,sa as R,sh as ge,ta as m,th as ue,ua as g,xb as X,za as i,zb as Y}from"./chunk-D6AD6FLB.js";import{a as T}from"./chunk-YF5SMAQB.js";var he=class n{api=l(ae);applications=l(se);cv=l(ie);applicationService=l(re);cvService=l(be);tokens(){return this.api.tokens()}createToken(t){return this.api.createToken(t)}revokeToken(t){return this.api.revokeToken(t)}async suggestions(){let t=await this.api.suggestions();return Promise.all(t.map(e=>this.view(e)))}async accept(t){t.entity==="cv"?await this.cvService.applySuggestion(t):await this.applicationService.applySuggestion(t),await this.api.resolve(t.id,"accepted")}reject(t){return this.api.resolve(t.id,"rejected")}async view(t){if(t.entity==="cv"){let s=await this.cv.get();return{suggestion:t,label:"",fields:s?M(t,s.data):[],missing:!s}}let e=await this.applications.get(t.entityId);return{suggestion:t,label:e?.title??"",fields:e?M(t,e):[],missing:!e}}static \u0275fac=function(e){return new(e||n)};static \u0275prov=w({token:n,factory:n.\u0275fac,providedIn:"root"})};var ve=`
    .p-message {
        display: grid;
        grid-template-rows: 1fr;
        border-radius: dt('message.border.radius');
        outline-width: dt('message.border.width');
        outline-style: solid;
    }

    .p-message-content-wrapper {
        min-height: 0;
    }

    .p-message-content {
        display: flex;
        align-items: center;
        padding: dt('message.content.padding');
        gap: dt('message.content.gap');
    }

    .p-message-icon {
        flex-shrink: 0;
    }

    .p-message-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-inline-start: auto;
        overflow: hidden;
        position: relative;
        width: dt('message.close.button.width');
        height: dt('message.close.button.height');
        border-radius: dt('message.close.button.border.radius');
        background: transparent;
        transition:
            background dt('message.transition.duration'),
            color dt('message.transition.duration'),
            outline-color dt('message.transition.duration'),
            box-shadow dt('message.transition.duration'),
            opacity 0.3s;
        outline-color: transparent;
        color: inherit;
        padding: 0;
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .p-message-close-icon {
        font-size: dt('message.close.icon.size');
        width: dt('message.close.icon.size');
        height: dt('message.close.icon.size');
    }

    .p-message-close-button:focus-visible {
        outline-width: dt('message.close.button.focus.ring.width');
        outline-style: dt('message.close.button.focus.ring.style');
        outline-offset: dt('message.close.button.focus.ring.offset');
    }

    .p-message-info {
        background: dt('message.info.background');
        outline-color: dt('message.info.border.color');
        color: dt('message.info.color');
        box-shadow: dt('message.info.shadow');
    }

    .p-message-info .p-message-close-button:focus-visible {
        outline-color: dt('message.info.close.button.focus.ring.color');
        box-shadow: dt('message.info.close.button.focus.ring.shadow');
    }

    .p-message-info .p-message-close-button:hover {
        background: dt('message.info.close.button.hover.background');
    }

    .p-message-info.p-message-outlined {
        color: dt('message.info.outlined.color');
        outline-color: dt('message.info.outlined.border.color');
    }

    .p-message-info.p-message-simple {
        color: dt('message.info.simple.color');
    }

    .p-message-success {
        background: dt('message.success.background');
        outline-color: dt('message.success.border.color');
        color: dt('message.success.color');
        box-shadow: dt('message.success.shadow');
    }

    .p-message-success .p-message-close-button:focus-visible {
        outline-color: dt('message.success.close.button.focus.ring.color');
        box-shadow: dt('message.success.close.button.focus.ring.shadow');
    }

    .p-message-success .p-message-close-button:hover {
        background: dt('message.success.close.button.hover.background');
    }

    .p-message-success.p-message-outlined {
        color: dt('message.success.outlined.color');
        outline-color: dt('message.success.outlined.border.color');
    }

    .p-message-success.p-message-simple {
        color: dt('message.success.simple.color');
    }

    .p-message-warn {
        background: dt('message.warn.background');
        outline-color: dt('message.warn.border.color');
        color: dt('message.warn.color');
        box-shadow: dt('message.warn.shadow');
    }

    .p-message-warn .p-message-close-button:focus-visible {
        outline-color: dt('message.warn.close.button.focus.ring.color');
        box-shadow: dt('message.warn.close.button.focus.ring.shadow');
    }

    .p-message-warn .p-message-close-button:hover {
        background: dt('message.warn.close.button.hover.background');
    }

    .p-message-warn.p-message-outlined {
        color: dt('message.warn.outlined.color');
        outline-color: dt('message.warn.outlined.border.color');
    }

    .p-message-warn.p-message-simple {
        color: dt('message.warn.simple.color');
    }

    .p-message-error {
        background: dt('message.error.background');
        outline-color: dt('message.error.border.color');
        color: dt('message.error.color');
        box-shadow: dt('message.error.shadow');
    }

    .p-message-error .p-message-close-button:focus-visible {
        outline-color: dt('message.error.close.button.focus.ring.color');
        box-shadow: dt('message.error.close.button.focus.ring.shadow');
    }

    .p-message-error .p-message-close-button:hover {
        background: dt('message.error.close.button.hover.background');
    }

    .p-message-error.p-message-outlined {
        color: dt('message.error.outlined.color');
        outline-color: dt('message.error.outlined.border.color');
    }

    .p-message-error.p-message-simple {
        color: dt('message.error.simple.color');
    }

    .p-message-secondary {
        background: dt('message.secondary.background');
        outline-color: dt('message.secondary.border.color');
        color: dt('message.secondary.color');
        box-shadow: dt('message.secondary.shadow');
    }

    .p-message-secondary .p-message-close-button:focus-visible {
        outline-color: dt('message.secondary.close.button.focus.ring.color');
        box-shadow: dt('message.secondary.close.button.focus.ring.shadow');
    }

    .p-message-secondary .p-message-close-button:hover {
        background: dt('message.secondary.close.button.hover.background');
    }

    .p-message-secondary.p-message-outlined {
        color: dt('message.secondary.outlined.color');
        outline-color: dt('message.secondary.outlined.border.color');
    }

    .p-message-secondary.p-message-simple {
        color: dt('message.secondary.simple.color');
    }

    .p-message-contrast {
        background: dt('message.contrast.background');
        outline-color: dt('message.contrast.border.color');
        color: dt('message.contrast.color');
        box-shadow: dt('message.contrast.shadow');
    }

    .p-message-contrast .p-message-close-button:focus-visible {
        outline-color: dt('message.contrast.close.button.focus.ring.color');
        box-shadow: dt('message.contrast.close.button.focus.ring.shadow');
    }

    .p-message-contrast .p-message-close-button:hover {
        background: dt('message.contrast.close.button.hover.background');
    }

    .p-message-contrast.p-message-outlined {
        color: dt('message.contrast.outlined.color');
        outline-color: dt('message.contrast.outlined.border.color');
    }

    .p-message-contrast.p-message-simple {
        color: dt('message.contrast.simple.color');
    }

    .p-message-text {
        font-size: dt('message.text.font.size');
        font-weight: dt('message.text.font.weight');
    }

    .p-message-icon {
        font-size: dt('message.icon.size');
        width: dt('message.icon.size');
        height: dt('message.icon.size');
    }

    .p-message-sm .p-message-content {
        padding: dt('message.content.sm.padding');
    }

    .p-message-sm .p-message-text {
        font-size: dt('message.text.sm.font.size');
    }

    .p-message-sm .p-message-icon {
        font-size: dt('message.icon.sm.size');
        width: dt('message.icon.sm.size');
        height: dt('message.icon.sm.size');
    }

    .p-message-sm .p-message-close-icon {
        font-size: dt('message.close.icon.sm.size');
        width: dt('message.close.icon.sm.size');
        height: dt('message.close.icon.sm.size');
    }

    .p-message-lg .p-message-content {
        padding: dt('message.content.lg.padding');
    }

    .p-message-lg .p-message-text {
        font-size: dt('message.text.lg.font.size');
    }

    .p-message-lg .p-message-icon {
        font-size: dt('message.icon.lg.size');
        width: dt('message.icon.lg.size');
        height: dt('message.icon.lg.size');
    }

    .p-message-lg .p-message-close-icon {
        font-size: dt('message.close.icon.lg.size');
        width: dt('message.close.icon.lg.size');
        height: dt('message.close.icon.lg.size');
    }

    .p-message-outlined {
        background: transparent;
        outline-width: dt('message.outlined.border.width');
    }

    .p-message-simple {
        background: transparent;
        outline-color: transparent;
        box-shadow: none;
    }

    .p-message-simple .p-message-content {
        padding: dt('message.simple.content.padding');
    }

    .p-message-outlined .p-message-close-button:hover,
    .p-message-simple .p-message-close-button:hover {
        background: transparent;
    }

    .p-message-enter-active {
        animation: p-animate-message-enter 0.3s ease-out forwards;
        overflow: hidden;
    }

    .p-message-leave-active {
        animation: p-animate-message-leave 0.15s ease-in forwards;
        overflow: hidden;
    }

    @keyframes p-animate-message-enter {
        from {
            opacity: 0;
            grid-template-rows: 0fr;
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-message-leave {
        from {
            opacity: 1;
            grid-template-rows: 1fr;
        }
        to {
            opacity: 0;
            margin: 0;
            grid-template-rows: 0fr;
        }
    }
`;var we=["container"],Ce=["icon"],Te=["closeicon"],ke=["*"],Ie=n=>({closeCallback:n});function Me(n,t){n&1&&C(0)}function ze(n,t){if(n&1&&f(0,Me,1,0,"ng-container",4),n&2){let e=a();i("ngTemplateOutlet",e.iconTemplate||e._iconTemplate)}}function Se(n,t){if(n&1&&v(0,"i",1),n&2){let e=a();u(e.cn(e.cx("icon"),e.icon)),i("pBind",e.ptm("icon")),c("data-p",e.dataP)}}function Be(n,t){n&1&&C(0)}function Ae(n,t){if(n&1&&f(0,Be,1,0,"ng-container",5),n&2){let e=a();i("ngTemplateOutlet",e.containerTemplate||e._containerTemplate)("ngTemplateOutletContext",U(2,Ie,e.closeCallback))}}function Ee(n,t){if(n&1&&v(0,"span",9),n&2){let e=a(3);i("pBind",e.ptm("text"))("ngClass",e.cx("text"))("innerHTML",e.text,P),c("data-p",e.dataP)}}function Oe(n,t){if(n&1&&(b(0,"div"),f(1,Ee,1,4,"span",8),h()),n&2){let e=a(2);r(),i("ngIf",!e.escape)}}function Pe(n,t){if(n&1&&(b(0,"span",7),$(1),h()),n&2){let e=a(3);i("pBind",e.ptm("text"))("ngClass",e.cx("text")),c("data-p",e.dataP),r(),J(e.text)}}function De(n,t){if(n&1&&f(0,Pe,2,4,"span",10),n&2){let e=a(2);i("ngIf",e.escape&&e.text)}}function Ne(n,t){if(n&1&&(f(0,Oe,2,1,"div",6)(1,De,1,1,"ng-template",null,0,X),b(3,"span",7),L(4),h()),n&2){let e=G(2),s=a();i("ngIf",!s.escape)("ngIfElse",e),r(3),i("pBind",s.ptm("text"))("ngClass",s.cx("text")),c("data-p",s.dataP)}}function Fe(n,t){if(n&1&&v(0,"i",7),n&2){let e=a(2);u(e.cn(e.cx("closeIcon"),e.closeIcon)),i("pBind",e.ptm("closeIcon"))("ngClass",e.closeIcon),c("data-p",e.dataP)}}function je(n,t){n&1&&C(0)}function Re(n,t){if(n&1&&f(0,je,1,0,"ng-container",4),n&2){let e=a(2);i("ngTemplateOutlet",e.closeIconTemplate||e._closeIconTemplate)}}function Ve(n,t){if(n&1&&(A(),v(0,"svg",14)),n&2){let e=a(2);u(e.cx("closeIcon")),i("pBind",e.ptm("closeIcon")),c("data-p",e.dataP)}}function He(n,t){if(n&1){let e=V();b(0,"button",11),H("click",function(o){S(e);let p=a();return B(p.close(o))}),m(1,Fe,1,5,"i",12),m(2,Re,1,1,"ng-container"),m(3,Ve,1,4,":svg:svg",13),h()}if(n&2){let e=a();u(e.cx("closeButton")),i("pBind",e.ptm("closeButton")),c("aria-label",e.closeAriaLabel)("data-p",e.dataP),r(),g(e.closeIcon?1:-1),r(),g(e.closeIconTemplate||e._closeIconTemplate?2:-1),r(),g(!e.closeIconTemplate&&!e._closeIconTemplate&&!e.closeIcon?3:-1)}}var Qe={root:({instance:n})=>["p-message p-component p-message-"+n.severity,n.variant&&"p-message-"+n.variant,{"p-message-sm":n.size==="small","p-message-lg":n.size==="large"}],contentWrapper:"p-message-content-wrapper",content:"p-message-content",icon:"p-message-icon",text:"p-message-text",closeButton:"p-message-close-button",closeIcon:"p-message-close-icon"},_e=(()=>{class n extends pe{name="message";style=ve;classes=Qe;static \u0275fac=(()=>{let e;return function(o){return(e||(e=k(n)))(o||n)}})();static \u0275prov=w({token:n,factory:n.\u0275fac})}return n})();var ye=new z("MESSAGE_INSTANCE"),xn=(()=>{class n extends me{componentName="Message";_componentStyle=l(_e);bindDirectiveInstance=l(x,{self:!0});$pcMessage=l(ye,{optional:!0,skipSelf:!0})??void 0;onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}severity="info";text;escape=!0;style;styleClass;closable=!1;icon;closeIcon;life;showTransitionOptions="300ms ease-out";hideTransitionOptions="200ms cubic-bezier(0.86, 0, 0.07, 1)";size;variant;motionOptions=Z(void 0);computedMotionOptions=Y(()=>T(T({},this.ptm("motion")),this.motionOptions()));onClose=new E;get closeAriaLabel(){return this.config.translation.aria?this.config.translation.aria.close:void 0}visible=O(!0);containerTemplate;iconTemplate;closeIconTemplate;templates;_containerTemplate;_iconTemplate;_closeIconTemplate;closeCallback=e=>{this.close(e)};onInit(){this.life&&setTimeout(()=>{this.visible.set(!1)},this.life)}onAfterContentInit(){this.templates?.forEach(e=>{switch(e.getType()){case"container":this._containerTemplate=e.template;break;case"icon":this._iconTemplate=e.template;break;case"closeicon":this._closeIconTemplate=e.template;break}})}close(e){this.visible.set(!1),this.onClose.emit({originalEvent:e})}get dataP(){return this.cn({outlined:this.variant==="outlined",simple:this.variant==="simple",[this.severity]:this.severity,[this.size]:this.size})}static \u0275fac=(()=>{let e;return function(o){return(e||(e=k(n)))(o||n)}})();static \u0275cmp=D({type:n,selectors:[["p-message"]],contentQueries:function(s,o,p){if(s&1&&q(p,we,4)(p,Ce,4)(p,Te,4)(p,ce,4),s&2){let d;_(d=y())&&(o.containerTemplate=d.first),_(d=y())&&(o.iconTemplate=d.first),_(d=y())&&(o.closeIconTemplate=d.first),_(d=y())&&(o.templates=d)}},hostAttrs:["role","alert","aria-live","polite"],hostVars:5,hostBindings:function(s,o){s&1&&(j(function(){return"p-message-enter-active"}),R(function(){return"p-message-leave-active"})),s&2&&(c("data-p",o.dataP),u(o.cn(o.cx("root"),o.styleClass)),W("p-message-leave-active",!o.visible()))},inputs:{severity:"severity",text:"text",escape:[2,"escape","escape",I],style:"style",styleClass:"styleClass",closable:[2,"closable","closable",I],icon:"icon",closeIcon:"closeIcon",life:"life",showTransitionOptions:"showTransitionOptions",hideTransitionOptions:"hideTransitionOptions",size:"size",variant:"variant",motionOptions:[1,"motionOptions"]},outputs:{onClose:"onClose"},features:[K([_e,{provide:ye,useExisting:n},{provide:de,useExisting:n}]),N([x]),F],ngContentSelectors:ke,decls:7,vars:12,consts:[["escapeOut",""],[3,"pBind"],[3,"pBind","class"],["pRipple","","type","button",3,"pBind","class"],[4,"ngTemplateOutlet"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],[4,"ngIf","ngIfElse"],[3,"pBind","ngClass"],[3,"pBind","ngClass","innerHTML",4,"ngIf"],[3,"pBind","ngClass","innerHTML"],[3,"pBind","ngClass",4,"ngIf"],["pRipple","","type","button",3,"click","pBind"],[3,"pBind","class","ngClass"],["data-p-icon","times",3,"pBind","class"],["data-p-icon","times",3,"pBind"]],template:function(s,o){s&1&&(Q(),b(0,"div",1)(1,"div",1),m(2,ze,1,1,"ng-container"),m(3,Se,1,4,"i",2),m(4,Ae,1,4,"ng-container")(5,Ne,5,5),m(6,He,4,8,"button",3),h()()),s&2&&(u(o.cx("contentWrapper")),i("pBind",o.ptm("contentWrapper")),c("data-p",o.dataP),r(),u(o.cx("content")),i("pBind",o.ptm("content")),c("data-p",o.dataP),r(),g(o.iconTemplate||o._iconTemplate?2:-1),r(),g(o.icon?3:-1),r(),g(o.containerTemplate||o._containerTemplate?4:5),r(2),g(o.closable?6:-1))},dependencies:[oe,ee,ne,te,ge,ue,le,x,fe],encapsulation:2,changeDetection:0})}return n})();export{he as a,xn as b};
