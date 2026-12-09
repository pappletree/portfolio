import{$a as y,Aa as l,Ac as oe,Ba as p,Bc as ae,Be as le,C as M,Ca as s,Cb as B,E as j,G as c,Ga as b,Ha as h,Ih as fe,J as A,Ja as R,Jb as Y,K as V,Kh as ge,La as F,Lh as k,Na as f,Nb as Z,Nh as ye,Oa as O,Oh as ve,Pa as U,Qa as H,Qb as ee,Sa as I,Sb as te,Sh as _e,Ta as S,Th as Ce,Uh as be,V as x,Vb as ne,Wh as he,Yg as pe,Yh as Te,Zg as de,_h as xe,ab as T,ba as r,bb as K,bh as se,cb as W,di as Fe,eh as me,fh as ce,gh as v,ha as C,hb as J,kb as X,la as G,m as w,ma as z,mb as D,na as g,pc as ie,qa as q,qc as re,tb as d,ub as m,v as P,va as $,vb as N,w as E,xa as L,ya as Q,yh as ue,za as o}from"./chunk-D6AD6FLB.js";function Qe(e,n){return e.group({name:e.control(n.name,k.required),street:e.control(n.street),city:e.control(n.city),email:e.control(n.email,k.email),phone:e.control(n.phone),jobTitle:e.control(n.jobTitle),urls:e.array(n.urls.map(t=>e.control(t)))})}function Re(e){let n=e.getRawValue();return{name:n.name.trim(),street:n.street.trim(),city:n.city.trim(),email:n.email.trim(),phone:n.phone.trim(),jobTitle:n.jobTitle.trim(),urls:le(n.urls)}}var ke=e=>({n:e}),we=e=>({name:e});function Pe(e,n){if(e&1){let t=R();J(0),d(1,"translate"),l(2,"div",13)(3,"app-form-field",15),s(4,"input",16),p(),l(5,"p-button",17),d(6,"translate"),F("onClick",function(){let a=A(t).$index,u=f();return V(u.removeUrl(a))}),p()()}if(e&2){let t=n.$implicit,i=n.$index,a=f(),u=N(1,7,"master_data.form.url_n",D(13,ke,i+1));r(3),o("label",u)("inputId",a.idPrefix()+"-url-"+i),r(),o("id",a.idPrefix()+"-url-"+i)("formControl",t),r(),o("text",!0)("rounded",!0)("ariaLabel",N(6,10,"common.remove_named",D(15,we,u)))}}var Ie=class e{fb=c(he);confirm=c(fe);translate=c(ie);form=B.required();idPrefix=B("sender");urls=ae(oe(this.form).pipe(E(n=>n.controls.urls.valueChanges.pipe(P(null),w(()=>[...n.controls.urls.controls])))),{initialValue:[]});addUrl(){this.form().controls.urls.push(this.fb.control("")),this.form().markAsDirty()}async removeUrl(n){let t=this.form().controls.urls;await this.confirm.confirm({messageKey:"master_data.form.confirm_remove_url",headerKey:"master_data.form.confirm_remove_url_header",params:{name:t.at(n).value.trim()||this.translate.instant("master_data.form.url_n",{n:n+1})},danger:!0})&&(t.removeAt(n),this.form().markAsDirty())}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=C({type:e,selectors:[["app-sender-fields"]],hostAttrs:[1,"flex","flex-col","gap-4"],inputs:{form:[1,"form"],idPrefix:[1,"idPrefix"]},decls:30,vars:42,consts:[[3,"formGroup"],[1,"grid","gap-4","sm:grid-cols-2"],[3,"label","inputId","required"],["pInputText","","formControlName","name","autocomplete","name",1,"w-full",3,"id"],[3,"label","inputId","hint"],["pInputText","","formControlName","jobTitle","autocomplete","organization-title",1,"w-full",3,"id"],[3,"label","inputId"],["pInputText","","formControlName","street","autocomplete","street-address",1,"w-full",3,"id"],["pInputText","","formControlName","city","autocomplete","address-level2",1,"w-full",3,"id"],["pInputText","","type","email","formControlName","email","autocomplete","email",1,"w-full",3,"id"],["pInputText","","type","tel","formControlName","phone","autocomplete","tel",1,"w-full",3,"id"],[1,"m-0","flex","flex-col","gap-2","border-0","p-0"],[1,"mb-1","text-sm","font-semibold"],[1,"flex","items-start","gap-2"],["icon","pi pi-plus",3,"onClick","text","label"],[1,"flex-1",3,"label","inputId"],["pInputText","","type","url",1,"w-full",3,"id","formControl"],["icon","pi pi-minus-circle","severity","danger",1,"mt-3",3,"onClick","text","rounded","ariaLabel"]],template:function(t,i){t&1&&(b(0,0),l(1,"div",1)(2,"app-form-field",2),d(3,"translate"),s(4,"input",3),p(),l(5,"app-form-field",4),d(6,"translate"),d(7,"translate"),s(8,"input",5),p(),l(9,"app-form-field",6),d(10,"translate"),s(11,"input",7),p(),l(12,"app-form-field",6),d(13,"translate"),s(14,"input",8),p(),l(15,"app-form-field",6),d(16,"translate"),s(17,"input",9),p(),l(18,"app-form-field",6),d(19,"translate"),s(20,"input",10),p()(),l(21,"fieldset",11)(22,"legend",12),T(23),d(24,"translate"),p(),L(25,Pe,7,17,"div",13,$),l(27,"div")(28,"p-button",14),d(29,"translate"),F("onClick",function(){return i.addUrl()}),p()()(),h()),t&2&&(o("formGroup",i.form()),r(2),o("label",m(3,24,"master_data.form.name"))("inputId",i.idPrefix()+"-name")("required",!0),r(2),o("id",i.idPrefix()+"-name"),r(),o("label",m(6,26,"master_data.form.job_title"))("inputId",i.idPrefix()+"-job-title")("hint",m(7,28,"master_data.form.job_title_hint")),r(3),o("id",i.idPrefix()+"-job-title"),r(),o("label",m(10,30,"master_data.form.street"))("inputId",i.idPrefix()+"-street"),r(2),o("id",i.idPrefix()+"-street"),r(),o("label",m(13,32,"master_data.form.city"))("inputId",i.idPrefix()+"-city"),r(2),o("id",i.idPrefix()+"-city"),r(),o("label",m(16,34,"master_data.form.email"))("inputId",i.idPrefix()+"-email"),r(2),o("id",i.idPrefix()+"-email"),r(),o("label",m(19,36,"master_data.form.phone"))("inputId",i.idPrefix()+"-phone"),r(2),o("id",i.idPrefix()+"-phone"),r(3),W(" ",m(24,38,"master_data.form.urls")," "),r(2),Q(i.urls()),r(3),o("text",!0)("label",m(29,40,"master_data.form.add_url")))},dependencies:[Te,ge,ye,ve,_e,be,Ce,ue,xe,Fe,re],encapsulation:2,changeDetection:0})};var Se=`
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`;var Ee=["icon"],Me=["*"];function je(e,n){if(e&1&&s(0,"span",4),e&2){let t=f(2);y(t.cx("icon")),o("ngClass",t.icon)("pBind",t.ptm("icon"))}}function Ae(e,n){if(e&1&&(b(0),g(1,je,1,4,"span",3),h()),e&2){let t=f();r(),o("ngIf",t.icon)}}function Ve(e,n){}function Ge(e,n){e&1&&g(0,Ve,0,0,"ng-template")}function ze(e,n){if(e&1&&(l(0,"span",2),g(1,Ge,1,0,null,5),p()),e&2){let t=f();y(t.cx("icon")),o("pBind",t.ptm("icon")),r(),o("ngTemplateOutlet",t.iconTemplate||t._iconTemplate)}}var qe={root:({instance:e})=>["p-tag p-component",{"p-tag-info":e.severity==="info","p-tag-success":e.severity==="success","p-tag-warn":e.severity==="warn","p-tag-danger":e.severity==="danger","p-tag-secondary":e.severity==="secondary","p-tag-contrast":e.severity==="contrast","p-tag-rounded":e.rounded}],icon:"p-tag-icon",label:"p-tag-label"},De=(()=>{class e extends se{name="tag";style=Se;classes=qe;static \u0275fac=(()=>{let t;return function(a){return(t||(t=x(e)))(a||e)}})();static \u0275prov=M({token:e,factory:e.\u0275fac})}return e})();var Ne=new j("TAG_INSTANCE"),St=(()=>{class e extends ce{componentName="Tag";$pcTag=c(Ne,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=c(v,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass;severity;value;icon;rounded;iconTemplate;templates;_iconTemplate;_componentStyle=c(De);onAfterContentInit(){this.templates?.forEach(t=>{t.getType()==="icon"&&(this._iconTemplate=t.template)})}get dataP(){return this.cn({rounded:this.rounded,[this.severity]:this.severity})}static \u0275fac=(()=>{let t;return function(a){return(t||(t=x(e)))(a||e)}})();static \u0275cmp=C({type:e,selectors:[["p-tag"]],contentQueries:function(i,a,u){if(i&1&&H(u,Ee,4)(u,pe,4),i&2){let _;I(_=S())&&(a.iconTemplate=_.first),I(_=S())&&(a.templates=_)}},hostVars:3,hostBindings:function(i,a){i&2&&(q("data-p",a.dataP),y(a.cn(a.cx("root"),a.styleClass)))},inputs:{styleClass:"styleClass",severity:"severity",value:"value",icon:"icon",rounded:[2,"rounded","rounded",Y]},features:[X([De,{provide:Ne,useExisting:e},{provide:me,useExisting:e}]),G([v]),z],ngContentSelectors:Me,decls:5,vars:6,consts:[[4,"ngIf"],[3,"class","pBind",4,"ngIf"],[3,"pBind"],[3,"class","ngClass","pBind",4,"ngIf"],[3,"ngClass","pBind"],[4,"ngTemplateOutlet"]],template:function(i,a){i&1&&(O(),U(0),g(1,Ae,2,1,"ng-container",0)(2,ze,2,4,"span",1),l(3,"span",2),T(4),p()),i&2&&(r(),o("ngIf",!a.iconTemplate&&!a._iconTemplate),r(),o("ngIf",a.iconTemplate||a._iconTemplate),r(),y(a.cx("label")),o("pBind",a.ptm("label")),r(),K(a.value))},dependencies:[ne,Z,ee,te,de,v],encapsulation:2,changeDetection:0})}return e})();export{Qe as a,Re as b,Ie as c,St as d};
