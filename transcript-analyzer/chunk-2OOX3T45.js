import{$ as j,$a as Pe,Aa as qt,Ab as De,B as y,Ba as rn,Bb as T,C as Q,Ca as sn,Cb as ti,D as $,Da as Yt,Ea as Ie,F as g,Fa as Oe,G as jn,Ga as Gn,Hb as ei,Ia as qn,Ib as ni,J as Te,Ja as Yn,Jb as ii,L as en,La as J,Lb as ft,M as it,Ma as at,Mb as _t,N as Hn,Na as lt,Nb as un,O as xe,Oa as Xn,P as Wn,Qa as Xt,R as x,Ra as Qt,S as A,Sa as Qn,T as Vn,U as w,Ua as Zn,V as wt,W as It,Wa as _e,Xa as Ne,Ya as Jn,Za as F,_a as ke,b as X,ba as Un,ca as Ae,d as zt,da as Gt,f as Ct,fa as H,ga as Z,h as Xe,ha as R,hb as W,ia as zn,j as Qe,ja as st,k as Ze,ka as N,kb as an,l as Bn,la as Et,ma as Le,oa as Kn,p as $n,qa as q,r as Kt,rb as Ot,sb as k,t as Je,vb as S,w as tn,xa as L,xb as ln,ya as nn,za as on}from"./chunk-HYPXVISI.js";import{a as p,b as B,c as Mn}from"./chunk-7CGTOI24.js";var te=class{},qo=(()=>{class e{handle(t){return t.key}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})(),Nt=class{},Yo=(()=>{class e extends Nt{compile(t,n){return t}compileTranslations(t,n){return t}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})(),kt=class{},Xo=(()=>{class e extends kt{getTranslation(t){return zt({})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})();function Re(e,i){if(e===i)return!0;if(e===null||i===null)return!1;if(e!==e&&i!==i)return!0;let t=typeof e,n=typeof i,o;if(t==n&&t=="object")if(Array.isArray(e)){if(!Array.isArray(i))return!1;if((o=e.length)==i.length){for(let r=0;r<o;r++)if(!Re(e[r],i[r]))return!1;return!0}}else{if(Array.isArray(i))return!1;if(ut(e)&&ut(i)){let r=Object.create(null);for(let s in e){if(!Re(e[s],i[s]))return!1;r[s]=!0}for(let s in i)if(!(s in r)&&typeof i[s]<"u")return!1;return!0}}return!1}function ht(e){return typeof e<"u"&&e!==null}function oi(e){return e!==void 0}function ut(e){return Jt(e)&&!Tt(e)&&e!==null}function Jt(e){return typeof e=="object"&&e!==null}function Tt(e){return Array.isArray(e)}function Fe(e){return typeof e=="string"}function Qo(e){return typeof e=="function"}function Me(e){if(Tt(e))return e.map(i=>Me(i));if(ut(e)){let i={};return Object.keys(e).forEach(t=>{i[t]=Me(e[t])}),i}else return e}function pn(e,i){if(!Jt(e))return Me(i);let t=Me(e);return Jt(t)&&Jt(i)&&Object.keys(i).forEach(n=>{ut(i[n])?n in e?t[n]=pn(e[n],i[n]):Object.assign(t,{[n]:i[n]}):Object.assign(t,{[n]:i[n]})}),t}function ri(e,i){let t=i.split(".");i="";do{i+=t.shift();let n=!t.length;if(ht(e)){if(ut(e)&&oi(e[i])&&(ut(e[i])||Tt(e[i])||n)){e=e[i],i="";continue}if(Tt(e)){let o=parseInt(i,10);if(oi(e[o])&&(ut(e[o])||Tt(e[o])||n)){e=e[o],i="";continue}}}if(n){e=void 0;continue}i+="."}while(t.length);return e}function Zo(e,i,t){return pn(e,Jo(i,t))}function Jo(e,i){return e.split(".").reduceRight((t,n)=>({[n]:t}),i)}var Pt=class{},tr=(()=>{class e extends Pt{templateMatcher=/{{\s?([^{}\s]*)\s?}}/g;interpolate(t,n){if(Fe(t))return this.interpolateString(t,n);if(Qo(t))return this.interpolateFunction(t,n)}interpolateFunction(t,n){return t(n)}interpolateString(t,n){return n?t.replace(this.templateMatcher,(o,r)=>{let s=this.getInterpolationReplacement(n,r);return s!==void 0?s:o}):t}getInterpolationReplacement(t,n){return this.formatValue(ri(t,n))}formatValue(t){if(Fe(t))return t;if(typeof t=="number"||typeof t=="boolean")return t.toString();if(t===null)return"null";if(Tt(t))return t.join(", ");if(Jt(t))return typeof t.toString=="function"&&t.toString!==Object.prototype.toString?t.toString():JSON.stringify(t)}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})(),dn=(()=>{class e{_onTranslationChange=new X;_onLangChange=new X;_onFallbackLangChange=new X;fallbackLang=null;currentLang;translations={};languages=[];getTranslations(t){return this.translations[t]}setTranslations(t,n,o){this.translations[t]=o&&this.hasTranslationFor(t)?pn(this.translations[t],n):n,this.addLanguages([t]),this._onTranslationChange.next({lang:t,translations:this.getTranslations(t)})}getLanguages(){return this.languages}getCurrentLang(){return this.currentLang}getFallbackLang(){return this.fallbackLang}setFallbackLang(t,n=!0){this.fallbackLang=t,n&&this._onFallbackLangChange.next({lang:t,translations:this.translations[t]})}setCurrentLang(t,n=!0){this.currentLang=t,n&&this._onLangChange.next({lang:t,translations:this.translations[t]})}get onTranslationChange(){return this._onTranslationChange.asObservable()}get onLangChange(){return this._onLangChange.asObservable()}get onFallbackLangChange(){return this._onFallbackLangChange.asObservable()}addLanguages(t){this.languages=Array.from(new Set([...this.languages,...t]))}hasTranslationFor(t){return typeof this.translations[t]<"u"}deleteTranslations(t){delete this.translations[t]}getTranslation(t){let n=this.getValue(this.currentLang,t);return n===void 0&&this.fallbackLang!=null&&this.fallbackLang!==this.currentLang&&(n=this.getValue(this.fallbackLang,t)),n}getValue(t,n){return ri(this.getTranslations(t),n)}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})(),cn=new $("TRANSLATE_CONFIG"),Zt=e=>Ct(e)?e:zt(e);var xt=(()=>{class e{loadingTranslations;pending=!1;_translationRequests={};lastUseLanguage=null;currentLoader=g(kt);compiler=g(Nt);parser=g(Pt);missingTranslationHandler=g(te);store=g(dn);extend=!1;get onTranslationChange(){return this.store.onTranslationChange}get onLangChange(){return this.store.onLangChange}get onFallbackLangChange(){return this.store.onFallbackLangChange}get onDefaultLangChange(){return this.store.onFallbackLangChange}constructor(){let t=p({extend:!1,fallbackLang:null},g(cn,{optional:!0}));t.lang&&this.use(t.lang),t.fallbackLang&&this.setFallbackLang(t.fallbackLang),t.extend&&(this.extend=!0)}setFallbackLang(t){this.getFallbackLang()||this.store.setFallbackLang(t,!1);let n=this.loadOrExtendLanguage(t);return Ct(n)?(n.pipe(Kt(1)).subscribe({next:()=>{this.store.setFallbackLang(t)},error:()=>{}}),n):(this.store.setFallbackLang(t),zt(this.store.getTranslations(t)))}use(t){this.lastUseLanguage=t,this.getCurrentLang()||this.store.setCurrentLang(t,!1);let n=this.loadOrExtendLanguage(t);return Ct(n)?(n.pipe(Kt(1)).subscribe({next:()=>{this.changeLang(t)},error:()=>{}}),n):(this.changeLang(t),zt(this.store.getTranslations(t)))}loadOrExtendLanguage(t){if(!this.store.hasTranslationFor(t)||this.extend)return this._translationRequests[t]=this._translationRequests[t]||this.loadAndCompileTranslations(t),this._translationRequests[t]}changeLang(t){t===this.lastUseLanguage&&this.store.setCurrentLang(t)}getCurrentLang(){return this.store.getCurrentLang()}loadAndCompileTranslations(t){this.pending=!0;let n=this.currentLoader.getTranslation(t).pipe(Je(1),Kt(1));return this.loadingTranslations=n.pipe(Xe(o=>this.compiler.compileTranslations(o,t)),Je(1),Kt(1)),this.loadingTranslations.subscribe({next:o=>{this.store.setTranslations(t,o,this.extend),this.pending=!1},error:o=>{this.pending=!1}}),n}setTranslation(t,n,o=!1){let r=this.compiler.compileTranslations(n,t);this.store.setTranslations(t,r,o||this.extend)}getLangs(){return this.store.getLanguages()}addLangs(t){this.store.addLanguages(t)}getParsedResultForKey(t,n){let o=this.getTextToInterpolate(t);if(ht(o))return this.runInterpolation(o,n);let r=this.missingTranslationHandler.handle(p({key:t,translateService:this},n!==void 0&&{interpolateParams:n}));return r!==void 0?r:t}getFallbackLang(){return this.store.getFallbackLang()}getTextToInterpolate(t){return this.store.getTranslation(t)}runInterpolation(t,n){if(ht(t))return Tt(t)?this.runInterpolationOnArray(t,n):ut(t)?this.runInterpolationOnDict(t,n):this.parser.interpolate(t,n)}runInterpolationOnArray(t,n){return t.map(o=>this.runInterpolation(o,n))}runInterpolationOnDict(t,n){let o={};for(let r in t){let s=this.runInterpolation(t[r],n);s!==void 0&&(o[r]=s)}return o}getParsedResult(t,n){return t instanceof Array?this.getParsedResultForArray(t,n):this.getParsedResultForKey(t,n)}getParsedResultForArray(t,n){let o={},r=!1;for(let a of t)o[a]=this.getParsedResultForKey(a,n),r=r||Ct(o[a]);if(!r)return o;let s=t.map(a=>Zt(o[a]));return Bn(s).pipe(Xe(a=>{let l={};return a.forEach((d,u)=>{l[t[u]]=d}),l}))}get(t,n){if(!ht(t)||!t.length)throw new Error('Parameter "key" is required and cannot be empty');return this.pending?this.loadingTranslations.pipe($n(()=>Zt(this.getParsedResult(t,n)))):Zt(this.getParsedResult(t,n))}getStreamOnTranslationChange(t,n){if(!ht(t)||!t.length)throw new Error('Parameter "key" is required and cannot be empty');return Qe(Ze(()=>this.get(t,n)),this.onTranslationChange.pipe(tn(()=>{let o=this.getParsedResult(t,n);return Zt(o)})))}stream(t,n){if(!ht(t)||!t.length)throw new Error('Parameter "key" required');return Qe(Ze(()=>this.get(t,n)),this.onLangChange.pipe(tn(()=>{let o=this.getParsedResult(t,n);return Zt(o)})))}instant(t,n){if(!ht(t)||t.length===0)throw new Error('Parameter "key" is required and cannot be empty');let o=this.getParsedResult(t,n);return Ct(o)?Array.isArray(t)?t.reduce((r,s)=>(r[s]=s,r),{}):t:o}set(t,n,o=this.getCurrentLang()){this.store.setTranslations(o,Zo(this.store.getTranslations(o),t,Fe(n)?this.compiler.compile(n,o):this.compiler.compileTranslations(n,o)),!1)}reloadLang(t){return this.resetLang(t),this.loadAndCompileTranslations(t)}resetLang(t){delete this._translationRequests[t],this.store.deleteTranslations(t)}static getBrowserLang(){if(typeof window>"u"||!window.navigator)return;let t=this.getBrowserCultureLang();return t?t.split(/[-_]/)[0]:void 0}static getBrowserCultureLang(){if(!(typeof window>"u"||typeof window.navigator>"u"))return window.navigator.languages?window.navigator.languages[0]:window.navigator.language||window.navigator.browserLanguage||window.navigator.userLanguage}getBrowserLang(){return e.getBrowserLang()}getBrowserCultureLang(){return e.getBrowserCultureLang()}get defaultLang(){return this.getFallbackLang()}get currentLang(){return this.store.getCurrentLang()}get langs(){return this.store.getLanguages()}setDefaultLang(t){return this.setFallbackLang(t)}getDefaultLang(){return this.getFallbackLang()}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})();var Qs=(()=>{class e{translate=g(xt);_ref=g(De);value="";lastKey=null;lastParams=[];onTranslationChange;onLangChange;onFallbackLangChange;updateValue(t,n,o){let r=s=>{this.value=s!==void 0?s:t,this.lastKey=t,this._ref.markForCheck()};if(o){let s=this.translate.getParsedResult(t,n);Ct(s)?s.subscribe(r):r(s)}this.translate.get(t,n).subscribe(r)}transform(t,...n){if(!t||!t.length)return t;if(Re(t,this.lastKey)&&Re(n,this.lastParams))return this.value;let o;if(ht(n[0])&&n.length)if(Fe(n[0])&&n[0].length){let r=n[0].replace(/(')?([a-zA-Z0-9_]+)(')?(\s)?:/g,'"$2":').replace(/:(\s)?(')(.*?)(')/g,':"$3"');try{o=JSON.parse(r)}catch(s){throw new SyntaxError(`Wrong parameter in TranslatePipe. Expected a valid Object, received: ${n[0]}`)}}else ut(n[0])&&(o=n[0]);return this.lastKey=t,this.lastParams=n,this.updateValue(t,o),this._dispose(),this.onTranslationChange||(this.onTranslationChange=this.translate.onTranslationChange.subscribe(r=>{(this.lastKey&&r.lang===this.translate.getCurrentLang()||r.lang===this.translate.getFallbackLang())&&(this.lastKey=null,this.updateValue(t,o,r.translations))})),this.onLangChange||(this.onLangChange=this.translate.onLangChange.subscribe(r=>{this.lastKey&&(this.lastKey=null,this.updateValue(t,o,r.translations))})),this.onFallbackLangChange||(this.onFallbackLangChange=this.translate.onFallbackLangChange.subscribe(()=>{this.lastKey&&(this.lastKey=null,this.updateValue(t,o))})),this.value}_dispose(){typeof this.onTranslationChange<"u"&&(this.onTranslationChange.unsubscribe(),this.onTranslationChange=void 0),typeof this.onLangChange<"u"&&(this.onLangChange.unsubscribe(),this.onLangChange=void 0),typeof this.onFallbackLangChange<"u"&&(this.onFallbackLangChange.unsubscribe(),this.onFallbackLangChange=void 0)}ngOnDestroy(){this._dispose()}static \u0275fac=function(n){return new(n||e)};static \u0275pipe=zn({name:"translate",type:e,pure:!1});static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})();function er(e){return{provide:kt,useClass:e}}function nr(e){return{provide:Nt,useClass:e}}function ir(e){return{provide:Pt,useClass:e}}function or(e){return{provide:te,useClass:e}}function Zs(e={}){return rr(p({compiler:nr(Yo),parser:ir(tr),loader:er(Xo),missingTranslationHandler:or(qo)},e),!0)}function rr(e={},i){let t=[];e.loader&&t.push(e.loader),e.compiler&&t.push(e.compiler),e.parser&&t.push(e.parser),e.missingTranslationHandler&&t.push(e.missingTranslationHandler),i&&t.push(dn),(e.useDefaultLang||e.defaultLanguage)&&(console.warn("The `useDefaultLang` and `defaultLanguage` options are deprecated. Please use `fallbackLang` instead."),e.useDefaultLang===!0&&e.defaultLanguage&&(e.fallbackLang=e.defaultLanguage));let n={fallbackLang:e.fallbackLang??null,lang:e.lang,extend:e.extend??!1};return t.push({provide:cn,useValue:n}),t.push({provide:xt,useClass:xt,deps:[dn,kt,Nt,Pt,te,cn]}),t}var sr=["de","en"],si="app.language",ar={de:"de-DE",en:"en-US"};function ai(e){return sr.includes(e)}var Be=class e{translate=g(xt);document=g(it);languageState=x(this.readInitialLanguage());language=this.languageState.asReadonly();locale=k(()=>ar[this.languageState()]);init(){this.apply(this.languageState())}setLanguage(i){this.languageState.set(i);try{localStorage.setItem(si,i)}catch{}this.apply(i)}apply(i){this.document.documentElement.lang=i,this.translate.use(i)}readInitialLanguage(){try{let t=localStorage.getItem(si);if(ai(t))return t}catch{}let i=typeof navigator<"u"?navigator.language?.slice(0,2):void 0;return ai(i)?i:"de"}static \u0275fac=function(t){return new(t||e)};static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})};function dt(e){return e.normalize("NFD").replace(new RegExp("\\p{Diacritic}","gu"),"").toLowerCase().replace(/\s+/g," ").trim()}function ee(e){return[...e].sort((i,t)=>Date.parse(t.processedAt)-Date.parse(i.processedAt)||i.title.localeCompare(t.title))}var sa={query:"",tags:[],playlists:[],from:null,to:null};function di(e){let i=new Date(e),t=n=>String(n).padStart(2,"0");return`${i.getFullYear()}-${t(i.getMonth()+1)}-${t(i.getDate())}`}var aa={week:7,month:30,year:365};function la(e,i){let t=new Date(i);return t.setDate(t.getDate()-(e-1)),di(t.toISOString())}function ua(e,i,t=[]){return lr(e,i.query,t).filter(n=>{if(!i.tags.every(r=>n.tags.includes(r))||i.playlists.length&&!i.playlists.includes(n.playlistUrl))return!1;let o=di(n.processedAt);return(!i.from||o>=i.from)&&(!i.to||o<=i.to)})}function da(e){return e.tags.length>0||e.playlists.length>0||!!e.from||!!e.to}function ca(e){return[...new Set(e.flatMap(i=>i.tags))].sort((i,t)=>i.localeCompare(t,void 0,{sensitivity:"base"}))}function lr(e,i,t=[]){let n=dt(i),o=ee(e);if(!n)return o;let r=new Set(t);return o.filter(s=>dt(s.title).includes(n)||s.id.toLowerCase().includes(n)||r.has(s.id))}var ur=3;function pa(e){return dt(e).length>=ur}function fa(e,i){let t=ee(e);return i==="oldest"?t.reverse():i==="title"?t.sort((n,o)=>n.title.localeCompare(o.title,void 0,{sensitivity:"base"})):t}function ha(e,i){return ee(e).slice(0,i)}function ga(e){return ee(e.filter(i=>!i.hasSummary))}function ma(e,i){let t=ee(e),n=t.findIndex(o=>o.id===i);return n<0?{newer:null,older:null}:{newer:t[n-1]??null,older:t[n+1]??null}}var dr=["newest","oldest","title"],cr=/^\d{4}-\d{2}-\d{2}$/;function ba(e,i){return{q:e.query||void 0,tag:e.tags.length?[...e.tags]:void 0,playlist:e.playlists.length?[...e.playlists]:void 0,from:e.from??void 0,to:e.to??void 0,order:i==="newest"?void 0:i}}function li(e){return(Array.isArray(e)?e:[e]).filter(t=>typeof t=="string"&&!!t)}function ui(e){return typeof e=="string"&&cr.test(e)?e:null}function ya(e){let i=dr.find(t=>t===e.order)??"newest";return{filter:{query:typeof e.q=="string"?e.q:"",tags:li(e.tag),playlists:li(e.playlist),from:ui(e.from),to:ui(e.to)},order:i}}function Sa(e,i){return`${e.replace(/\.md$/i,"")} (${i}).md`}function Ca(e,i){return e?`${e}/${i}`:i}function pr(e,i){let t=`${i}/`;return e?.startsWith(t)&&e.slice(t.length)||null}function wa(e,i){let t=Date.parse(i);return Number.isNaN(t)?[]:e.filter(n=>!n.exportedFile&&n.hasSummary&&Date.parse(n.processedAt)>=t).sort((n,o)=>Date.parse(n.processedAt)-Date.parse(o.processedAt))}function Ea(e,i){let t=`${i}/`;return e.flatMap(n=>{let o=n.exportedFile;return!o?.startsWith(t)||fr(n.tags,n.exportedTags??[])?[]:[{video:n,fileName:o.slice(t.length)}]})}function Ta(e,i){return e.flatMap(t=>{let n=t.exportOutdated?pr(t.exportedFile,i):null;return n?[{video:t,fileName:n}]:[]})}function fr(e,i){return e.length===i.length&&e.every((t,n)=>t===i[n])}function Aa(e){return typeof e=="string"&&e.startsWith("/")&&!e.startsWith("//")&&!e.includes("\\")?e:null}function hr(e){return e.replace(/^#[ \t][^\n]*\n+\*Video-ID:[^\n]*\*[ \t]*(?:\n+|$)/,"")}var gr=/^(?:hier ist|hier sind|here is|here are|here's)\b[^\n]{0,160}:[ \t]*(?:\n+|$)/i,ci=/^ {0,3}(?:`{3,}|~{3,})/,pi=/^(#{1,6})([ \t]|$)/;function Ia(e){let i=hr(e).replace(gr,""),t=i.split(`
`),n=!1,o=[];for(let s of t)if(ci.test(s))n=!n;else if(!n){let a=pi.exec(s);a&&o.push(a[1].length)}if(!o.length)return i;let r=2-Math.min(...o);return r===0?i:(n=!1,t.map(s=>{if(ci.test(s))return n=!n,s;let a=n?null:pi.exec(s);if(!a)return s;let l=Math.min(6,Math.max(1,a[1].length+r));return"#".repeat(l)+s.slice(a[1].length)}).join(`
`))}function Oa(e,{minSentences:i=4,minLength:t=320,maxLength:n=900}={}){let o=[];for(let r of e.split(/\n[ \t]*\n/)){let s=r.replace(/\s+/g," ").trim().split(/(?<=[.!?…]["'“”»)\]]?)\s+/).filter(Boolean),a=[],l=0;for(let d of s)a.push(d),l+=d.length+1,(a.length>=i&&l>=t||l>=n)&&(o.push(a.join(" ")),a=[],l=0);a.length&&o.push(a.join(" "))}return o}var fi=["download","transcribe","summarize"];function Na(e){return{step:fi.indexOf(e)+1,total:fi.length}}function fn(e){return e.phase!=="idle"}function ka(e,i){return e.phase!=="processing"?!1:i.phase!=="processing"||i.videoId!==e.videoId}var mr=["youtube.com","youtu.be"];function Da(e){let i;try{i=new URL(e.trim())}catch{return!1}let t=i.hostname.toLowerCase(),n=mr.some(o=>t===o||t.endsWith(`.${o}`));return(i.protocol==="https:"||i.protocol==="http:")&&n&&!!i.searchParams.get("list")}function Ra(e){return`https://www.youtube.com/watch?v=${encodeURIComponent(e)}`}function Ma(e,i){let t=i.trim(),n=t===""||t===e.originalName?"":t;return n===(e.customName??"")?null:n}var br=6;function Ba(e){let i=[...e].sort((t,n)=>Date.parse(t.addedAt)-Date.parse(n.addedAt));return Object.fromEntries(i.map((t,n)=>[t.url,{name:t.name,ink:n%br+1}]))}function ja(e,i,t,n){return Object.fromEntries(e.map(o=>{let r=i.filter(u=>u.playlistUrl===o.url),s=t.filter(u=>u.playlistUrl===o.url),a=s.filter(u=>u.state==="failed").length,l=r.reduce((u,c)=>!u||Date.parse(c.processedAt)>Date.parse(u)?c.processedAt:u,null),d=s.some(u=>u.state==="processing")?"processing":a?"failed":s.some(u=>u.state==="pending")?"waiting":r.length?"done":yr(o.addedAt,n)?"new":"empty";return[o.url,{state:d,videoCount:r.length,latestAt:l,failed:a}]}))}function yr(e,i){return i===void 0?!1:i===null||Date.parse(e)>Date.parse(i)}var Wa=["brief","standard","detailed"],hi=[15,30,60,120,240,360,720,1440];function za(e){return[...new Set([...hi,e])].sort((i,t)=>i-t)}function Ka(e){return{hours:Math.floor(e/60),minutes:e%60}}var hn=[{preset:"fast",value:1},{preset:"balanced",value:3},{preset:"accurate",value:5}];function qa(e){return hn.some(i=>i.value===e)?[...hn]:[...hn,{preset:"custom",value:e}].sort((i,t)=>i.value-t.value)}function Qa(e,i){let t=dt(i);return t?e.filter(n=>dt(n.title).includes(t)||n.id.toLowerCase().includes(t)):[...e]}function Za(e){let i={pending:0,processing:0,done:0,no_summary:0,failed:0};for(let t of e)i[t.state]++;return i}var vr=10*6e4;function Sr(e,i,t){return!e||fn(i)?!1:t.getTime()-new Date(e).getTime()>vr}function gi(e,i){return!!e?.startedAt&&!e.finishedAt&&!fn(i)}function el(e,i){let t=e?.videos??[];return gi(e,i)?t.map(n=>n.state==="processing"?B(p({},n),{state:"pending"}):n):[...t]}function nl(e){return[...e.filter(i=>i.state==="failed"),...e.filter(i=>i.state!=="failed")]}function il(e){let i=(r,s,a=0)=>({health:r,reason:s,count:a}),{activity:t}=e;if(e.offline)return i("unknown","offline");if(e.unreachable)return i("broken","unreachable");if(t.phase==="processing")return i("working","processing");if(t.phase==="checking")return i("working","checking");if(t.phase==="busy")return i("working","other_user");let n=Number(e.apiKeyMissing)+ +!e.hasPlaylists;if(e.detailsKnown&&e.archiveEmpty&&n)return i("setup",e.apiKeyMissing?"api_key":"no_playlists",n);if(e.apiKeyMissing)return i("attention","api_key");if(e.detailsKnown&&!e.hasPlaylists)return i("attention","no_playlists");if(e.paused)return i("paused","paused");if(!e.outsideWindow&&Sr(e.nextCheckAt,t,e.now))return i("broken","overdue");if(gi(e.lastCheck,t))return i("broken","interrupted");if(!e.detailsKnown)return i("unknown","details_unknown");let o=(e.lastCheck?.videos??[]).filter(r=>r.state==="failed"&&e.openFailureIds.has(r.id));return o.length?i("attention","failed",o.length):e.quotaExhausted?i("waiting","quota",e.withoutSummary):e.withoutSummary?i("attention","no_summary",e.withoutSummary):e.outsideWindow?i("ok","outside_window"):i("ok",e.nextCheckAt?"scheduled":"ready")}var Cr=/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/,wr=/^[^\s#-][^:]*:/;function mi(e,i){let t=i.length?["tags:",...i.map(l=>`  - ${l}`)]:[],n=Cr.exec(e);if(!n)return t.length?`---
${t.join(`
`)}
---
${e}`:e;let o=n[1].split(/\r?\n/),r=o.findIndex(l=>/^tags\s*:/.test(l)),s;if(r===-1)s=[...o,...t];else{let l=r+1;for(;l<o.length&&!wr.test(o[l]);)l++;s=[...o.slice(0,r),...t,...o.slice(l)]}let a=e.slice(n[0].length);return s.every(l=>!l.trim())?a:`---
${s.join(`
`)}
---
${a}`}function ll(e,i,t){let n=dt(t),o=(r,s)=>r.localeCompare(s,void 0,{sensitivity:"base"});return i.filter(r=>dt(r).includes(n)).map(r=>{let s=e.filter(l=>l.tags.includes(r)).length,a=s===0?"none":s===e.length?"all":"some";return{tag:r,count:s,state:a}}).sort((r,s)=>s.count-r.count||o(r.tag,s.tag))}function ul(e){return e==="all"?"remove":"add"}function Er(e){return e.trim().replace(/^#+/,"").replace(/\s+/g,"-").replace(/[^\p{L}\p{N}_/-]/gu,"")}function dl(e,i){let t=Er(e);return t?i.some(n=>n.toLowerCase()===t.toLowerCase())?null:t:null}var bi="<!-- Transcript Analyzer: end of the summary. Notes below this line stay when it is saved again. -->",yi=/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/;function fl(e,i,t){let n=i.replace(yi,""),o=e.replace(yi,""),r=e.slice(0,e.length-o.length),s=o.indexOf(bi),a=s===-1?o:o.slice(s+bi.length).replace(/^(\r?\n)+/,""),l=a.trim()?`${n.replace(/\n*$/,`
`)}
${a}`:n;return mi(r+l,t)}var gn=class extends Error{constructor(t,n=t,o){super(n,o);this.code=t;this.name="DomainError"}};function $e(e,i){return e instanceof gn&&(i===void 0||e.code===i)}function vi(e,i,t,n,o={}){let r=new Intl.PluralRules(i).select(n)==="one"?"one":"other";return e.instant(`${t}.${r}`,B(p({},o),{count:n}))}var je=class{success(i,t){this.show("success",i,t)}info(i,t){this.show("info",i,t)}warning(i,t){this.show("warning",i,t)}error(i,t){this.show("error",i,t)}};function Tr(e,i){return $e(e)?`errors.${e.code}`:i}var Si=class e{notifications=g(je);translate=g(xt);language=g(Be);success(i,t,n){this.notifications.success(this.translate.instant(i,t),n)}successCount(i,t,n){this.notifications.success(vi(this.translate,this.language.locale(),i,t,n))}info(i,t,n){this.notifications.info(this.translate.instant(i,t),n)}warning(i,t,n){this.notifications.warning(this.translate.instant(i,t),n)}error(i,t="errors.SERVER_FAILURE"){$e(i,"UNAUTHENTICATED")||($e(i)||console.error(i),this.notifications.error(this.translate.instant(Tr(i,t))))}static \u0275fac=function(t){return new(t||e)};static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})};var Ci=Symbol("");function wi(e){return new Proxy(e,{has(i,t){return!!this.get(i,t,void 0)},get(i,t){let n=Ot(i);return!Ar(n)||!(t in n)?(Le(i[t])&&i[t][Ci]&&delete i[t],i[t]):(Le(i[t])||(Object.defineProperty(i,t,{value:k(()=>i()[t]),configurable:!0}),i[t][Ci]=!0),wi(i[t]))}})}var xr=[WeakSet,WeakMap,Promise,Date,Error,RegExp,ArrayBuffer,DataView,Function];function Ar(e){if(e===null||typeof e!="object"||Lr(e))return!1;let i=Object.getPrototypeOf(e);if(i===Object.prototype)return!0;for(;i&&i!==Object.prototype;){if(xr.includes(i.constructor))return!1;i=Object.getPrototypeOf(i)}return i===Object.prototype}function Lr(e){return typeof e?.[Symbol.iterator]=="function"}var Ir=new WeakMap,V=Symbol("");function Yl(e,...i){let t=Ot(()=>Ei(e)),n=i.reduce((s,a)=>p(p({},s),typeof a=="function"?a(s):a),t),o=e[V],r=Reflect.ownKeys(e[V]);for(let s of Reflect.ownKeys(n))if(r.includes(s)){let a=s;t[a]!==n[a]&&o[a].set(n[a])}_r(e)}function Ei(e){let i=e[V];return Reflect.ownKeys(e[V]).reduce((t,n)=>{let o=i[n]();return B(p({},t),{[n]:o})},{})}function Or(e){return Ir.get(e[V])||[]}function _r(e){let i=Or(e);for(let t of i){let n=Ot(()=>Ei(e));t(n)}}function Xl(...e){let i=[...e],t=typeof i[0]=="function"?{}:i.shift(),n=i;return(()=>{class r{constructor(){let a=n.reduce((b,v)=>v(b),Nr()),{stateSignals:l,props:d,methods:u,hooks:c}=a,f=p(p(p({},l),d),u);this[V]=a[V];for(let b of Reflect.ownKeys(f))this[b]=f[b];let{onInit:h,onDestroy:m}=c;h&&h(),m&&g(Hn).onDestroy(m)}static \u0275fac=function(l){return new(l||r)};static \u0275prov=y({token:r,factory:r.\u0275fac,providedIn:t.providedIn||null})}return r})()}function Nr(){return{[V]:{},stateSignals:{},props:{},methods:{},hooks:{}}}function kr(e){return i=>{let t=e(p(p(p({[V]:i[V]},i.stateSignals),i.props),i.methods));return B(p({},i),{props:p(p({},i.props),t)})}}function Ql(e){return kr(i=>{let t=e(i);return Reflect.ownKeys(t).reduce((o,r)=>{let s=t[r];return B(p({},o),{[r]:Le(s)?s:k(s)})},{})})}function Zl(e){return i=>{let t=p(p(p({[V]:i[V]},i.stateSignals),i.props),i.methods),n=typeof e=="function"?e(t):e,o=(r,s)=>s?()=>{r&&r(),s(t)}:r;return B(p({},i),{hooks:{onInit:o(i.hooks.onInit,n.onInit),onDestroy:o(i.hooks.onDestroy,n.onDestroy)}})}}function Jl(e){return i=>{let t=e(p(p(p({[V]:i[V]},i.stateSignals),i.props),i.methods));return B(p({},i),{methods:p(p({},i.methods),t)})}}function tu(e){return i=>{let t=typeof e=="function"?e():e,n=Reflect.ownKeys(t),o=i[V],r={};for(let s of n)o[s]=x(t[s]),r[s]=wi(o[s]);return B(p({},i),{stateSignals:p(p({},i.stateSignals),r)})}}function gt(...e){if(e){let i=[];for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let o=typeof n;if(o==="string"||o==="number")i.push(n);else if(o==="object"){let r=Array.isArray(n)?[gt(...n)]:Object.entries(n).map(([s,a])=>a?s:void 0);i=r.length?i.concat(r.filter(s=>!!s)):i}}return i.join(" ").trim()}}function Dt(e){return e==null||e===""||Array.isArray(e)&&e.length===0||!(e instanceof Date)&&typeof e=="object"&&Object.keys(e).length===0}function mn(e,i,t=new WeakSet){if(e===i)return!0;if(!e||!i||typeof e!="object"||typeof i!="object"||t.has(e)||t.has(i))return!1;t.add(e).add(i);let n=Array.isArray(e),o=Array.isArray(i),r,s,a;if(n&&o){if(s=e.length,s!=i.length)return!1;for(r=s;r--!==0;)if(!mn(e[r],i[r],t))return!1;return!0}if(n!=o)return!1;let l=e instanceof Date,d=i instanceof Date;if(l!=d)return!1;if(l&&d)return e.getTime()==i.getTime();let u=e instanceof RegExp,c=i instanceof RegExp;if(u!=c)return!1;if(u&&c)return e.toString()==i.toString();let f=Object.keys(e);if(s=f.length,s!==Object.keys(i).length)return!1;for(r=s;r--!==0;)if(!Object.prototype.hasOwnProperty.call(i,f[r]))return!1;for(r=s;r--!==0;)if(a=f[r],!mn(e[a],i[a],t))return!1;return!0}function Pr(e,i){return mn(e,i)}function We(e){return typeof e=="function"&&"call"in e&&"apply"in e}function bt(e){return!Dt(e)}function He(e,i){if(!e||!i)return null;try{let t=e[i];if(bt(t))return t}catch{}if(Object.keys(e).length){if(We(i))return i(e);if(i.indexOf(".")===-1)return e[i];{let t=i.split("."),n=e;for(let o=0,r=t.length;o<r;++o){if(n==null)return null;n=n[t[o]]}return n}}return null}function ne(e,i,t){return t?He(e,t)===He(i,t):Pr(e,i)}function ou(e,i){if(e!=null&&i&&i.length){for(let t of i)if(ne(e,t))return!0}return!1}function Dr(e,i=!0){return e instanceof Object&&e.constructor===Object&&(i||Object.keys(e).length!==0)}function ru(e,i){let t=-1;if(bt(e))try{t=e.findLastIndex(i)}catch{t=e.lastIndexOf([...e].reverse().find(i))}return t}function Y(e,...i){return We(e)?e(...i):e}function ie(e,i=!0){return typeof e=="string"&&(i||e!=="")}function mt(e){return ie(e)?e.replace(/(-|_)/g,"").toLowerCase():e}function bn(e,i="",t={}){let n=mt(i).split("."),o=n.shift();if(o){if(Dr(e)){let r=Object.keys(e).find(s=>mt(s)===o)||"";return bn(Y(e[r],t),n.join("."),t)}return}return Y(e,t)}function Ti(e,i=!0){return Array.isArray(e)&&(i||e.length!==0)}function su(e=""){return bt(e)&&e.length===1&&!!e.match(/\S| /)}function Ve(e){return e&&e.replace(/\/\*(?:(?!\*\/)[\s\S])*\*\/|[\r\n\t]+/g,"").replace(/ {2,}/g," ").replace(/ ([{:}]) /g,"$1").replace(/([;,]) /g,"$1").replace(/ !/g,"!").replace(/: /g,":").trim()}function K(e){if(e&&/[\xC0-\xFF\u0100-\u017E]/.test(e)){let i={A:/[\xC0-\xC5\u0100\u0102\u0104]/g,AE:/[\xC6]/g,C:/[\xC7\u0106\u0108\u010A\u010C]/g,D:/[\xD0\u010E\u0110]/g,E:/[\xC8-\xCB\u0112\u0114\u0116\u0118\u011A]/g,G:/[\u011C\u011E\u0120\u0122]/g,H:/[\u0124\u0126]/g,I:/[\xCC-\xCF\u0128\u012A\u012C\u012E\u0130]/g,IJ:/[\u0132]/g,J:/[\u0134]/g,K:/[\u0136]/g,L:/[\u0139\u013B\u013D\u013F\u0141]/g,N:/[\xD1\u0143\u0145\u0147\u014A]/g,O:/[\xD2-\xD6\xD8\u014C\u014E\u0150]/g,OE:/[\u0152]/g,R:/[\u0154\u0156\u0158]/g,S:/[\u015A\u015C\u015E\u0160]/g,T:/[\u0162\u0164\u0166]/g,U:/[\xD9-\xDC\u0168\u016A\u016C\u016E\u0170\u0172]/g,W:/[\u0174]/g,Y:/[\xDD\u0176\u0178]/g,Z:/[\u0179\u017B\u017D]/g,a:/[\xE0-\xE5\u0101\u0103\u0105]/g,ae:/[\xE6]/g,c:/[\xE7\u0107\u0109\u010B\u010D]/g,d:/[\u010F\u0111]/g,e:/[\xE8-\xEB\u0113\u0115\u0117\u0119\u011B]/g,g:/[\u011D\u011F\u0121\u0123]/g,i:/[\xEC-\xEF\u0129\u012B\u012D\u012F\u0131]/g,ij:/[\u0133]/g,j:/[\u0135]/g,k:/[\u0137,\u0138]/g,l:/[\u013A\u013C\u013E\u0140\u0142]/g,n:/[\xF1\u0144\u0146\u0148\u014B]/g,p:/[\xFE]/g,o:/[\xF2-\xF6\xF8\u014D\u014F\u0151]/g,oe:/[\u0153]/g,r:/[\u0155\u0157\u0159]/g,s:/[\u015B\u015D\u015F\u0161]/g,t:/[\u0163\u0165\u0167]/g,u:/[\xF9-\xFC\u0169\u016B\u016D\u016F\u0171\u0173]/g,w:/[\u0175]/g,y:/[\xFD\xFF\u0177]/g,z:/[\u017A\u017C\u017E]/g};for(let t in i)e=e.replace(i[t],t)}return e}function xi(e,i){return e?e.classList?e.classList.contains(i):new RegExp("(^| )"+i+"( |$)","gi").test(e.className):!1}function At(e,i){if(e&&i){let t=n=>{xi(e,n)||(e.classList?e.classList.add(n):e.className+=" "+n)};[i].flat().filter(Boolean).forEach(n=>n.split(" ").forEach(t))}}function Rr(){return window.innerWidth-document.documentElement.offsetWidth}function Ai(e){typeof e=="string"?At(document.body,e||"p-overflow-hidden"):(e!=null&&e.variableName&&document.body.style.setProperty(e.variableName,Rr()+"px"),At(document.body,e?.className||"p-overflow-hidden"))}function yt(e,i){if(e&&i){let t=n=>{e.classList?e.classList.remove(n):e.className=e.className.replace(new RegExp("(^|\\b)"+n.split(" ").join("|")+"(\\b|$)","gi")," ")};[i].flat().filter(Boolean).forEach(n=>n.split(" ").forEach(t))}}function Li(e){typeof e=="string"?yt(document.body,e||"p-overflow-hidden"):(e!=null&&e.variableName&&document.body.style.removeProperty(e.variableName),yt(document.body,e?.className||"p-overflow-hidden"))}function oe(e){for(let i of document?.styleSheets)try{for(let t of i?.cssRules)for(let n of t?.style)if(e.test(n))return{name:n,value:t.style.getPropertyValue(n).trim()}}catch{}return null}function Ii(e){let i={width:0,height:0};if(e){let[t,n]=[e.style.visibility,e.style.display],o=e.getBoundingClientRect();e.style.visibility="hidden",e.style.display="block",i.width=o.width||e.offsetWidth,i.height=o.height||e.offsetHeight,e.style.display=n,e.style.visibility=t}return i}function Oi(){let e=window,i=document,t=i.documentElement,n=i.getElementsByTagName("body")[0],o=e.innerWidth||t.clientWidth||n.clientWidth,r=e.innerHeight||t.clientHeight||n.clientHeight;return{width:o,height:r}}function yn(e){return e?Math.abs(e.scrollLeft):0}function Fr(){let e=document.documentElement;return(window.pageXOffset||yn(e))-(e.clientLeft||0)}function Mr(){let e=document.documentElement;return(window.pageYOffset||e.scrollTop)-(e.clientTop||0)}function Br(e){return e?getComputedStyle(e).direction==="rtl":!1}function lu(e,i,t=!0){var n,o,r,s;if(e){let a=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:Ii(e),l=a.height,d=a.width,u=i.offsetHeight,c=i.offsetWidth,f=i.getBoundingClientRect(),h=Mr(),m=Fr(),b=Oi(),v,E,O="top";f.top+u+l>b.height?(v=f.top+h-l,O="bottom",v<0&&(v=h)):v=u+f.top+h,f.left+d>b.width?E=Math.max(0,f.left+m+c-d):E=f.left+m,Br(e)?e.style.insetInlineEnd=E+"px":e.style.insetInlineStart=E+"px",e.style.top=v+"px",e.style.transformOrigin=O,t&&(e.style.marginTop=O==="bottom"?`calc(${(o=(n=oe(/-anchor-gutter$/))==null?void 0:n.value)!=null?o:"2px"} * -1)`:(s=(r=oe(/-anchor-gutter$/))==null?void 0:r.value)!=null?s:"")}}function uu(e,i){e&&(typeof i=="string"?e.style.cssText=i:Object.entries(i||{}).forEach(([t,n])=>e.style[t]=n))}function _i(e,i){if(e instanceof HTMLElement){let t=e.offsetWidth;if(i){let n=getComputedStyle(e);t+=parseFloat(n.marginLeft)+parseFloat(n.marginRight)}return t}return 0}function du(e,i,t=!0,n=void 0){var o;if(e){let r=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:Ii(e),s=i.offsetHeight,a=i.getBoundingClientRect(),l=Oi(),d,u,c=n??"top";if(!n&&a.top+s+r.height>l.height?(d=-1*r.height,c="bottom",a.top+d<0&&(d=-1*a.top)):d=s,r.width>l.width?u=a.left*-1:a.left+r.width>l.width?u=(a.left+r.width-l.width)*-1:u=0,e.style.top=d+"px",e.style.insetInlineStart=u+"px",e.style.transformOrigin=c,t){let f=(o=oe(/-anchor-gutter$/))==null?void 0:o.value;e.style.marginTop=c==="bottom"?`calc(${f??"2px"} * -1)`:f??""}}}function $r(e){if(e){let i=e.parentNode;return i&&i instanceof ShadowRoot&&i.host&&(i=i.host),i}return null}function jr(e){return!!(e!==null&&typeof e<"u"&&e.nodeName&&$r(e))}function Rt(e){return typeof Element<"u"?e instanceof Element:e!==null&&typeof e=="object"&&e.nodeType===1&&typeof e.nodeName=="string"}function Ue(e){var i;if(Rt(e))return e;if(!e||typeof e!="object")return;let t=e;if("current"in e)t=e.current,t=(i=Ue(t?.elementRef))!=null?i:t;else if("value"in e)t=e.value;else if("nativeElement"in e)t=e.nativeElement;else if("el"in e){let n=e.el;n&&typeof n=="object"&&"nativeElement"in n?t=n.nativeElement:t=n}else if("elementRef"in e)return Ue(e.elementRef);return t=Y(t),Rt(t)?t:void 0}function Hr(e,i){var t,n,o;if(e)switch(e){case"document":return document;case"window":return window;case"body":return document.body;case"@next":return i?.nextElementSibling;case"@prev":return i?.previousElementSibling;case"@first":return i?.firstElementChild;case"@last":return i?.lastElementChild;case"@child":return(t=i?.children)==null?void 0:t[0];case"@parent":return i?.parentElement;case"@grandparent":return(n=i?.parentElement)==null?void 0:n.parentElement;default:{if(typeof e=="string"){let a=e.match(/^@child\[(\d+)]/);return a?((o=i?.children)==null?void 0:o[parseInt(a[1],10)])||null:document.querySelector(e)||null}let r=(a=>typeof a=="function"&&"call"in a&&"apply"in a)(e)?e():e,s=Ue(r);return jr(s)?s:r?.nodeType===9?r:void 0}}}function pu(e,i){let t=Hr(e,i);if(t)t.appendChild(i);else throw new Error("Cannot append "+i+" to "+e)}function ze(e,i={}){if(Rt(e)){let t=(o,r)=>{var s,a;let l=(s=e?.$attrs)!=null&&s[o]?[(a=e?.$attrs)==null?void 0:a[o]]:[];return[r].flat().reduce((d,u)=>{if(u!=null){let c=typeof u;if(c==="string"||c==="number")d.push(u);else if(c==="object"){let f=Array.isArray(u)?t(o,u):Object.entries(u).map(([h,m])=>o==="style"&&(m||m===0)?`${h.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}:${m}`:m?h:void 0);d=f.length?d.concat(f.filter(h=>!!h)):d}}return d},l)},n=o=>{t("style",o).forEach(r=>{let s=r.indexOf(":");if(s<0)return;let a=r.slice(0,s).trim(),l=r.slice(s+1).trim();a&&e.style.setProperty(a,l)})};Object.entries(i).forEach(([o,r])=>{if(r!=null){let s=o.match(/^on(.+)/);s?e.addEventListener(s[1].toLowerCase(),r):o==="p-bind"||o==="pBind"?ze(e,r):o==="style"?(n(r),(e.$attrs=e.$attrs||{})&&(e.$attrs[o]=e.style.cssText)):(r=o==="class"?[...new Set(t("class",r))].join(" ").trim():r,(e.$attrs=e.$attrs||{})&&(e.$attrs[o]=r),e.setAttribute(o,r))}})}}function Ke(e,i={},...t){if(e){let n=document.createElement(e);return ze(n,i),n.append(...t),n}}function fu(e,i){if(e){e.style.opacity="0";let t=+new Date,n="0",o=function(){n=`${+e.style.opacity+(new Date().getTime()-t)/i}`,e.style.opacity=n,t=+new Date,+n<1&&("requestAnimationFrame"in window?requestAnimationFrame(o):setTimeout(o,16))};o()}}function Wr(e,i){return Rt(e)?Array.from(e.querySelectorAll(i)):[]}function Ft(e,i){return Rt(e)?e.matches(i)?e:e.querySelector(i):null}function hu(e,i){e&&document.activeElement!==e&&e.focus(i)}function Ni(e,i=""){let t=Wr(e,`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            [href]:not([tabindex = "-1"]):not([style*="display:none"]):not([hidden])${i},
            input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i}`),n=[];for(let o of t)getComputedStyle(o).display!="none"&&getComputedStyle(o).visibility!="hidden"&&n.push(o);return n}function gu(e,i){let t=Ni(e,i);return t.length>0?t[0]:null}function vn(e){if(e){let i=e.offsetHeight,t=getComputedStyle(e);return i-=parseFloat(t.paddingTop)+parseFloat(t.paddingBottom)+parseFloat(t.borderTopWidth)+parseFloat(t.borderBottomWidth),i}return 0}function mu(e,i){let t=Ni(e,i);return t.length>0?t[t.length-1]:null}function ki(e){if(e){let i=e.getBoundingClientRect();return{top:i.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:i.left+(window.pageXOffset||yn(document.documentElement)||yn(document.body)||0)}}return{top:"auto",left:"auto"}}function Sn(e,i){if(e){let t=e.offsetHeight;if(i){let n=getComputedStyle(e);t+=parseFloat(n.marginTop)+parseFloat(n.marginBottom)}return t}return 0}function bu(){if(window.getSelection)return window.getSelection().toString();if(document.getSelection)return document.getSelection().toString()}function Cn(e){if(e){let i=e.offsetWidth,t=getComputedStyle(e);return i-=parseFloat(t.paddingLeft)+parseFloat(t.paddingRight)+parseFloat(t.borderLeftWidth)+parseFloat(t.borderRightWidth),i}return 0}function yu(e){return!!(e&&e.offsetParent!=null)}function vu(){return"ontouchstart"in window||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0}function Su(){return new Promise(e=>{requestAnimationFrame(()=>{requestAnimationFrame(e)})})}function Pi(e){var i;e&&("remove"in Element.prototype?e.remove():(i=e.parentNode)==null||i.removeChild(e))}function Cu(e,i){let t=Ue(e);if(t)t.removeChild(i);else throw new Error("Cannot remove "+i+" from "+e)}function wu(e,i){let t=getComputedStyle(e).getPropertyValue("borderTopWidth"),n=t?parseFloat(t):0,o=getComputedStyle(e).getPropertyValue("paddingTop"),r=o?parseFloat(o):0,s=e.getBoundingClientRect(),a=i.getBoundingClientRect().top+document.body.scrollTop-(s.top+document.body.scrollTop)-n-r,l=e.scrollTop,d=e.clientHeight,u=Sn(i);a<0?e.scrollTop=l+a:a+u>d&&(e.scrollTop=l+a-d+u)}function Di(e,i="",t){if(Rt(e)&&t!==null&&t!==void 0){if(i==="style"){typeof t=="string"?e.style.cssText=t:typeof t=="object"&&Object.entries(t).forEach(([n,o])=>{if(o==null)return;let r=n.startsWith("--")?n:n.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase();e.style.setProperty(r,String(o))});return}e.setAttribute(i,t)}}var Vr=Object.defineProperty,Ri=Object.getOwnPropertySymbols,Ur=Object.prototype.hasOwnProperty,zr=Object.prototype.propertyIsEnumerable,Fi=(e,i,t)=>i in e?Vr(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t,Mi=(e,i)=>{for(var t in i||(i={}))Ur.call(i,t)&&Fi(e,t,i[t]);if(Ri)for(var t of Ri(i))zr.call(i,t)&&Fi(e,t,i[t]);return e};function Bi(...e){if(e){let i=[];for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let o=typeof n;if(o==="string"||o==="number")i.push(n);else if(o==="object"){let r=Array.isArray(n)?[Bi(...n)]:Object.entries(n).map(([s,a])=>a?s:void 0);i=r.length?i.concat(r.filter(s=>!!s)):i}}return i.join(" ").trim()}}function Kr(e){return typeof e=="function"&&"call"in e&&"apply"in e}function Gr({skipUndefined:e=!1},...i){return i?.reduce((t,n={})=>{for(let o in n){let r=n[o];if(!(e&&r===void 0))if(o==="style")t.style=Mi(Mi({},t.style),n.style);else if(o==="class"||o==="className")t[o]=Bi(t[o],n[o]);else if(Kr(r)){let s=t[o];t[o]=s?(...a)=>{s(...a),r(...a)}:r}else t[o]=r}return t},{})}function wn(...e){return Gr({skipUndefined:!1},...e)}var Ge={};function re(e="pui_id_"){return Object.hasOwn(Ge,e)||(Ge[e]=0),Ge[e]++,`${e}${Ge[e]}`}var $i=["*"];var D=(()=>{class e{static STARTS_WITH="startsWith";static CONTAINS="contains";static NOT_CONTAINS="notContains";static ENDS_WITH="endsWith";static EQUALS="equals";static NOT_EQUALS="notEquals";static IN="in";static LESS_THAN="lt";static LESS_THAN_OR_EQUAL_TO="lte";static GREATER_THAN="gt";static GREATER_THAN_OR_EQUAL_TO="gte";static BETWEEN="between";static IS="is";static IS_NOT="isNot";static BEFORE="before";static AFTER="after";static DATE_IS="dateIs";static DATE_IS_NOT="dateIsNot";static DATE_BEFORE="dateBefore";static DATE_AFTER="dateAfter"}return e})();var Ou=(()=>{class e{filter(t,n,o,r,s){let a=[];if(t)for(let l of t)for(let d of n){let u=He(l,d);if(this.filters[r](u,o,s)){a.push(l);break}}return a}filters={startsWith:(t,n,o)=>{if(n==null||n.trim()==="")return!0;if(t==null)return!1;let r=K(n.toString()).toLocaleLowerCase(o);return K(t.toString()).toLocaleLowerCase(o).slice(0,r.length)===r},contains:(t,n,o)=>{if(n==null||typeof n=="string"&&n.trim()==="")return!0;if(t==null)return!1;let r=K(n.toString()).toLocaleLowerCase(o);return K(t.toString()).toLocaleLowerCase(o).indexOf(r)!==-1},notContains:(t,n,o)=>{if(n==null||typeof n=="string"&&n.trim()==="")return!0;if(t==null)return!1;let r=K(n.toString()).toLocaleLowerCase(o);return K(t.toString()).toLocaleLowerCase(o).indexOf(r)===-1},endsWith:(t,n,o)=>{if(n==null||n.trim()==="")return!0;if(t==null)return!1;let r=K(n.toString()).toLocaleLowerCase(o),s=K(t.toString()).toLocaleLowerCase(o);return s.indexOf(r,s.length-r.length)!==-1},equals:(t,n,o)=>n==null||typeof n=="string"&&n.trim()===""?!0:t==null?!1:t.getTime&&n.getTime?t.getTime()===n.getTime():t==n?!0:K(t.toString()).toLocaleLowerCase(o)==K(n.toString()).toLocaleLowerCase(o),notEquals:(t,n,o)=>n==null||typeof n=="string"&&n.trim()===""?!1:t==null?!0:t.getTime&&n.getTime?t.getTime()!==n.getTime():t==n?!1:K(t.toString()).toLocaleLowerCase(o)!=K(n.toString()).toLocaleLowerCase(o),in:(t,n)=>{if(n==null||n.length===0)return!0;for(let o=0;o<n.length;o++)if(ne(t,n[o]))return!0;return!1},between:(t,n)=>n==null||n[0]==null||n[1]==null?!0:t==null?!1:t.getTime?n[0].getTime()<=t.getTime()&&t.getTime()<=n[1].getTime():n[0]<=t&&t<=n[1],lt:(t,n,o)=>n==null?!0:t==null?!1:t.getTime&&n.getTime?t.getTime()<n.getTime():t<n,lte:(t,n,o)=>n==null?!0:t==null?!1:t.getTime&&n.getTime?t.getTime()<=n.getTime():t<=n,gt:(t,n,o)=>n==null?!0:t==null?!1:t.getTime&&n.getTime?t.getTime()>n.getTime():t>n,gte:(t,n,o)=>n==null?!0:t==null?!1:t.getTime&&n.getTime?t.getTime()>=n.getTime():t>=n,is:(t,n,o)=>this.filters.equals(t,n,o),isNot:(t,n,o)=>this.filters.notEquals(t,n,o),before:(t,n,o)=>this.filters.lt(t,n,o),after:(t,n,o)=>this.filters.gt(t,n,o),dateIs:(t,n)=>n==null?!0:t==null?!1:t.toDateString()===n.toDateString(),dateIsNot:(t,n)=>n==null?!0:t==null?!1:t.toDateString()!==n.toDateString(),dateBefore:(t,n)=>n==null?!0:t==null?!1:t.getTime()<n.getTime(),dateAfter:(t,n)=>n==null?!0:t==null?!1:(t.setHours(0,0,0,0),t.getTime()>n.getTime())};register(t,n){this.filters[t]=n}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),_u=(()=>{class e{messageSource=new X;clearSource=new X;messageObserver=this.messageSource.asObservable();clearObserver=this.clearSource.asObservable();add(t){t&&this.messageSource.next(t)}addAll(t){t&&t.length&&this.messageSource.next(t)}clear(t){this.clearSource.next(t||null)}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})(),Nu=(()=>{class e{clickSource=new X;parentDragSource=new X;clickObservable=this.clickSource.asObservable();parentDragObservable=this.parentDragSource.asObservable();add(t){t&&this.clickSource.next(t)}emitParentDrag(t){this.parentDragSource.next(t)}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var ku=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275cmp=H({type:e,selectors:[["p-header"]],standalone:!1,ngContentSelectors:$i,decls:1,vars:0,template:function(n,o){n&1&&(at(),lt(0))},encapsulation:2})}return e})(),Pu=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275cmp=H({type:e,selectors:[["p-footer"]],standalone:!1,ngContentSelectors:$i,decls:1,vars:0,template:function(n,o){n&1&&(at(),lt(0))},encapsulation:2})}return e})(),ji=(()=>{class e{template;type;name;constructor(t){this.template=t}getType(){return this.name}static \u0275fac=function(n){return new(n||e)(Gt(Un))};static \u0275dir=R({type:e,selectors:[["","pTemplate",""]],inputs:{type:"type",name:[0,"pTemplate","name"]}})}return e})(),Mt=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=Z({type:e});static \u0275inj=Q({imports:[ft]})}return e})(),Du=(()=>{class e{static STARTS_WITH="startsWith";static CONTAINS="contains";static NOT_CONTAINS="notContains";static ENDS_WITH="endsWith";static EQUALS="equals";static NOT_EQUALS="notEquals";static NO_FILTER="noFilter";static LT="lt";static LTE="lte";static GT="gt";static GTE="gte";static IS="is";static IS_NOT="isNot";static BEFORE="before";static AFTER="after";static CLEAR="clear";static APPLY="apply";static MATCH_ALL="matchAll";static MATCH_ANY="matchAny";static ADD_RULE="addRule";static REMOVE_RULE="removeRule";static ACCEPT="accept";static REJECT="reject";static CHOOSE="choose";static UPLOAD="upload";static CANCEL="cancel";static PENDING="pending";static FILE_SIZE_TYPES="fileSizeTypes";static DAY_NAMES="dayNames";static DAY_NAMES_SHORT="dayNamesShort";static DAY_NAMES_MIN="dayNamesMin";static MONTH_NAMES="monthNames";static MONTH_NAMES_SHORT="monthNamesShort";static FIRST_DAY_OF_WEEK="firstDayOfWeek";static TODAY="today";static WEEK_HEADER="weekHeader";static WEAK="weak";static MEDIUM="medium";static STRONG="strong";static PASSWORD_PROMPT="passwordPrompt";static EMPTY_MESSAGE="emptyMessage";static EMPTY_FILTER_MESSAGE="emptyFilterMessage";static SHOW_FILTER_MENU="showFilterMenu";static HIDE_FILTER_MENU="hideFilterMenu";static SELECTION_MESSAGE="selectionMessage";static ARIA="aria";static SELECT_COLOR="selectColor";static BROWSE_FILES="browseFiles"}return e})();var qr=Object.defineProperty,Hi=Object.getOwnPropertySymbols,Yr=Object.prototype.hasOwnProperty,Xr=Object.prototype.propertyIsEnumerable,Wi=(e,i,t)=>i in e?qr(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t,Qr=(e,i)=>{for(var t in i||(i={}))Yr.call(i,t)&&Wi(e,t,i[t]);if(Hi)for(var t of Hi(i))Xr.call(i,t)&&Wi(e,t,i[t]);return e};function se(e){return e==null||e===""||Array.isArray(e)&&e.length===0||!(e instanceof Date)&&typeof e=="object"&&Object.keys(e).length===0}function Zr(e){return typeof e=="function"&&"call"in e&&"apply"in e}function I(e){return!se(e)}function ot(e,i=!0){return e instanceof Object&&e.constructor===Object&&(i||Object.keys(e).length!==0)}function Vi(e={},i={}){let t=Qr({},e);return Object.keys(i).forEach(n=>{let o=n;ot(i[o])&&o in e&&ot(e[o])?t[o]=Vi(e[o],i[o]):t[o]=i[o]}),t}function Ui(...e){return e.reduce((i,t,n)=>n===0?t:Vi(i,t),{})}function vt(e,...i){return Zr(e)?e(...i):e}function Lt(e,i=!0){return typeof e=="string"&&(i||e!=="")}function zi(e){return I(e)&&!isNaN(e)}function tt(e,i){if(i){let t=i.test(e);return i.lastIndex=0,t}return!1}function En(e){return e&&e.replace(/\/\*(?:(?!\*\/)[\s\S])*\*\/|[\r\n\t]+/g,"").replace(/ {2,}/g," ").replace(/ ([{:}]) /g,"$1").replace(/([;,]) /g,"$1").replace(/ !/g,"!").replace(/: /g,":").trim()}function qe(e){return Lt(e)?e.replace(/(_)/g,"-").replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase():e}function Fu(e){return e==="auto"?0:typeof e=="number"?e:Number(e.replace(/[^\d.]/g,"").replace(",","."))*1e3}function Ki(){let e=new Map;return{on(i,t){let n=e.get(i);return n?n.push(t):n=[t],e.set(i,n),this},off(i,t){let n=e.get(i);return n&&n.splice(n.indexOf(t)>>>0,1),this},emit(i,t){let n=e.get(i);n&&n.forEach(o=>{o(t)})},clear(){e.clear()}}}function Jr(e,i){return e?e.classList?e.classList.contains(i):new RegExp("(^| )"+i+"( |$)","gi").test(e.className):!1}function $u(e,i){if(e&&i){let t=n=>{Jr(e,n)||(e.classList?e.classList.add(n):e.className+=" "+n)};[i].flat().filter(Boolean).forEach(n=>n.split(" ").forEach(t))}}function ju(e,i){if(e&&i){let t=n=>{e.classList?e.classList.remove(n):e.className=e.className.replace(new RegExp("(^|\\b)"+n.split(" ").join("|")+"(\\b|$)","gi")," ")};[i].flat().filter(Boolean).forEach(n=>n.split(" ").forEach(t))}}function Hu(e){let i={width:0,height:0};if(e){let[t,n]=[e.style.visibility,e.style.display],o=e.getBoundingClientRect();e.style.visibility="hidden",e.style.display="block",i.width=o.width||e.offsetWidth,i.height=o.height||e.offsetHeight,e.style.display=n,e.style.visibility=t}return i}function Wu(){return typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Vu(e,i,t=null,n){var o;i&&((o=e?.style)==null||o.setProperty(i,t,n))}var ts=Object.defineProperty,es=Object.defineProperties,ns=Object.getOwnPropertyDescriptors,Ye=Object.getOwnPropertySymbols,Yi=Object.prototype.hasOwnProperty,Xi=Object.prototype.propertyIsEnumerable,Gi=(e,i,t)=>i in e?ts(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t,nt=(e,i)=>{for(var t in i||(i={}))Yi.call(i,t)&&Gi(e,t,i[t]);if(Ye)for(var t of Ye(i))Xi.call(i,t)&&Gi(e,t,i[t]);return e},Tn=(e,i)=>es(e,ns(i)),ct=(e,i)=>{var t={};for(var n in e)Yi.call(e,n)&&i.indexOf(n)<0&&(t[n]=e[n]);if(e!=null&&Ye)for(var n of Ye(e))i.indexOf(n)<0&&Xi.call(e,n)&&(t[n]=e[n]);return t};function qu(...e){return Ui(...e)}var is=Ki(),G=is,ae=/{([^}]*)}/g,Qi=/(\d+\s+[\+\-\*\/]\s+\d+)/g,Zi=/var\([^)]+\)/g;function qi(e){return Lt(e)?e.replace(/[A-Z]/g,(i,t)=>t===0?i:"."+i.toLowerCase()).toLowerCase():e}function os(e){return ot(e)&&e.hasOwnProperty("$value")&&e.hasOwnProperty("$type")?e.$value:e}function rs(e){return e.replaceAll(/ /g,"").replace(/[^\w]/g,"-")}function xn(e="",i=""){return rs(`${Lt(e,!1)&&Lt(i,!1)?`${e}-`:e}${i}`)}function Ji(e="",i=""){return`--${xn(e,i)}`}function ss(e=""){let i=(e.match(/{/g)||[]).length,t=(e.match(/}/g)||[]).length;return(i+t)%2!==0}function to(e,i="",t="",n=[],o){if(Lt(e)){let r=e.trim();if(ss(r))return;if(tt(r,ae)){let s=r.replaceAll(ae,a=>{let l=a.replace(/{|}/g,"").split(".").filter(d=>!n.some(u=>tt(d,u)));return`var(${Ji(t,qe(l.join("-")))}${I(o)?`, ${o}`:""})`});return tt(s.replace(Zi,"0"),Qi)?`calc(${s})`:s}return r}else if(zi(e))return e}function as(e,i,t){Lt(i,!1)&&e.push(`${i}:${t};`)}function Bt(e,i){return e?`${e}{${i}}`:""}function eo(e,i){if(e.indexOf("dt(")===-1)return e;function t(s,a){let l=[],d=0,u="",c=null,f=0;for(;d<=s.length;){let h=s[d];if((h==='"'||h==="'"||h==="`")&&s[d-1]!=="\\"&&(c=c===h?null:h),!c&&(h==="("&&f++,h===")"&&f--,(h===","||d===s.length)&&f===0)){let m=u.trim();m.startsWith("dt(")?l.push(eo(m,a)):l.push(n(m)),u="",d++;continue}h!==void 0&&(u+=h),d++}return l}function n(s){let a=s[0];if((a==='"'||a==="'"||a==="`")&&s[s.length-1]===a)return s.slice(1,-1);let l=Number(s);return isNaN(l)?s:l}let o=[],r=[];for(let s=0;s<e.length;s++)if(e[s]==="d"&&e.slice(s,s+3)==="dt(")r.push(s),s+=2;else if(e[s]===")"&&r.length>0){let a=r.pop();r.length===0&&o.push([a,s])}if(!o.length)return e;for(let s=o.length-1;s>=0;s--){let[a,l]=o[s],d=e.slice(a+3,l),u=t(d,i),c=i(...u);e=e.slice(0,a)+c+e.slice(l+1)}return e}var Ln=e=>{var i;let t=C.getTheme(),n=An(t,e,void 0,"variable"),o=(i=n?.match(/--[\w-]+/g))==null?void 0:i[0],r=An(t,e,void 0,"value");return{name:o,variable:n,value:r}},pt=(...e)=>An(C.getTheme(),...e),An=(e={},i,t,n)=>{if(i){let{variable:o,options:r}=C.defaults||{},{prefix:s,transform:a}=e?.options||r||{},l=tt(i,ae)?i:`{${i}}`;return n==="value"||se(n)&&a==="strict"?C.getTokenValue(i):to(l,void 0,s,[o.excludedKeyRegex],t)}return""};function $t(e,...i){if(e instanceof Array){let t=e.reduce((n,o,r)=>{var s;return n+o+((s=vt(i[r],{dt:pt}))!=null?s:"")},"");return eo(t,pt)}return vt(e,{dt:pt})}function ls(e,i={}){let t=C.defaults.variable,{prefix:n=t.prefix,selector:o=t.selector,excludedKeyRegex:r=t.excludedKeyRegex}=i,s=[],a=[],l=[{node:e,path:n}];for(;l.length;){let{node:u,path:c}=l.pop();for(let f in u){let h=u[f],m=os(h),b=tt(f,r)?xn(c):xn(c,qe(f));if(ot(m))l.push({node:m,path:b});else{let v=Ji(b),E=to(m,b,n,[r]);as(a,v,E);let O=b;n&&O.startsWith(n+"-")&&(O=O.slice(n.length+1)),s.push(O.replace(/-/g,"."))}}}let d=a.join("");return{value:a,tokens:s,declarations:d,css:Bt(o,d)}}var et={regex:{rules:{class:{pattern:/^\.([a-zA-Z][\w-]*)$/,resolve(e){return{type:"class",selector:e,matched:this.pattern.test(e.trim())}}},attr:{pattern:/^\[(.*)\]$/,resolve(e){return{type:"attr",selector:`:root${e},:host${e}`,matched:this.pattern.test(e.trim())}}},media:{pattern:/^@media (.*)$/,resolve(e){return{type:"media",selector:e,matched:this.pattern.test(e.trim())}}},system:{pattern:/^system$/,resolve(e){return{type:"system",selector:"@media (prefers-color-scheme: dark)",matched:this.pattern.test(e.trim())}}},custom:{resolve(e){return{type:"custom",selector:e,matched:!0}}}},resolve(e){let i=Object.keys(this.rules).filter(t=>t!=="custom").map(t=>this.rules[t]);return[e].flat().map(t=>{var n;return(n=i.map(o=>o.resolve(t)).find(o=>o.matched))!=null?n:this.rules.custom.resolve(t)})}},_toVariables(e,i){return ls(e,{prefix:i?.prefix})},getCommon({name:e="",theme:i={},params:t,set:n,defaults:o}){var r,s,a,l,d,u,c;let{preset:f,options:h}=i,m,b,v,E,O,z,le;if(I(f)&&h.transform!=="strict"){let{primitive:ue,semantic:de,extend:ce}=f,Wt=de||{},{colorScheme:pe}=Wt,fe=ct(Wt,["colorScheme"]),he=ce||{},{colorScheme:ge}=he,Vt=ct(he,["colorScheme"]),Ut=pe||{},{dark:me}=Ut,be=ct(Ut,["dark"]),ye=ge||{},{dark:ve}=ye,Se=ct(ye,["dark"]),Ce=I(ue)?this._toVariables({primitive:ue},h):{},we=I(fe)?this._toVariables({semantic:fe},h):{},Ee=I(be)?this._toVariables({light:be},h):{},Pn=I(me)?this._toVariables({dark:me},h):{},Dn=I(Vt)?this._toVariables({semantic:Vt},h):{},Rn=I(Se)?this._toVariables({light:Se},h):{},Fn=I(ve)?this._toVariables({dark:ve},h):{},[_o,No]=[(r=Ce.declarations)!=null?r:"",Ce.tokens],[ko,Po]=[(s=we.declarations)!=null?s:"",we.tokens||[]],[Do,Ro]=[(a=Ee.declarations)!=null?a:"",Ee.tokens||[]],[Fo,Mo]=[(l=Pn.declarations)!=null?l:"",Pn.tokens||[]],[Bo,$o]=[(d=Dn.declarations)!=null?d:"",Dn.tokens||[]],[jo,Ho]=[(u=Rn.declarations)!=null?u:"",Rn.tokens||[]],[Wo,Vo]=[(c=Fn.declarations)!=null?c:"",Fn.tokens||[]];m=this.transformCSS(e,_o,"light","variable",h,n,o),b=No;let Uo=this.transformCSS(e,`${ko}${Do}`,"light","variable",h,n,o),zo=this.transformCSS(e,`${Fo}`,"dark","variable",h,n,o);v=`${Uo}${zo}`,E=[...new Set([...Po,...Ro,...Mo])];let Ko=this.transformCSS(e,`${Bo}${jo}color-scheme:light`,"light","variable",h,n,o),Go=this.transformCSS(e,`${Wo}color-scheme:dark`,"dark","variable",h,n,o);O=`${Ko}${Go}`,z=[...new Set([...$o,...Ho,...Vo])],le=vt(f.css,{dt:pt})}return{primitive:{css:m,tokens:b},semantic:{css:v,tokens:E},global:{css:O,tokens:z},style:le}},getPreset({name:e="",preset:i={},options:t,params:n,set:o,defaults:r,selector:s}){var a,l,d;let u,c,f;if(I(i)&&t.transform!=="strict"){let h=e.replace("-directive",""),m=i,{colorScheme:b,extend:v,css:E}=m,O=ct(m,["colorScheme","extend","css"]),z=v||{},{colorScheme:le}=z,ue=ct(z,["colorScheme"]),de=b||{},{dark:ce}=de,Wt=ct(de,["dark"]),pe=le||{},{dark:fe}=pe,he=ct(pe,["dark"]),ge=I(O)?this._toVariables({[h]:nt(nt({},O),ue)},t):{},Vt=I(Wt)?this._toVariables({[h]:nt(nt({},Wt),he)},t):{},Ut=I(ce)?this._toVariables({[h]:nt(nt({},ce),fe)},t):{},[me,be]=[(a=ge.declarations)!=null?a:"",ge.tokens||[]],[ye,ve]=[(l=Vt.declarations)!=null?l:"",Vt.tokens||[]],[Se,Ce]=[(d=Ut.declarations)!=null?d:"",Ut.tokens||[]],we=this.transformCSS(h,`${me}${ye}`,"light","variable",t,o,r,s),Ee=this.transformCSS(h,Se,"dark","variable",t,o,r,s);u=`${we}${Ee}`,c=[...new Set([...be,...ve,...Ce])],f=vt(E,{dt:pt})}return{css:u,tokens:c,style:f}},getPresetC({name:e="",theme:i={},params:t,set:n,defaults:o}){var r;let{preset:s,options:a}=i,l=(r=s?.components)==null?void 0:r[e];return this.getPreset({name:e,preset:l,options:a,params:t,set:n,defaults:o})},getPresetD({name:e="",theme:i={},params:t,set:n,defaults:o}){var r,s;let a=e.replace("-directive",""),{preset:l,options:d}=i,u=((r=l?.components)==null?void 0:r[a])||((s=l?.directives)==null?void 0:s[a]);return this.getPreset({name:a,preset:u,options:d,params:t,set:n,defaults:o})},applyDarkColorScheme(e){return!(e.darkModeSelector==="none"||e.darkModeSelector===!1)},getColorSchemeOption(e,i){var t;return this.applyDarkColorScheme(e)?this.regex.resolve(e.darkModeSelector===!0?i.options.darkModeSelector:(t=e.darkModeSelector)!=null?t:i.options.darkModeSelector):[]},getLayerOrder(e,i={},t,n){let{cssLayer:o}=i;return o?`@layer ${vt(o.order||o.name||"primeui",t)}`:""},getCommonStyleSheet({name:e="",theme:i={},params:t,props:n={},set:o,defaults:r}){let s=this.getCommon({name:e,theme:i,params:t,set:o,defaults:r}),a=Object.entries(n).reduce((l,[d,u])=>l.push(`${d}="${u}"`)&&l,[]).join(" ");return Object.entries(s||{}).reduce((l,[d,u])=>{if(ot(u)&&Object.hasOwn(u,"css")){let c=En(u.css),f=`${d}-variables`;l.push(`<style type="text/css" data-primevue-style-id="${f}" ${a}>${c}</style>`)}return l},[]).join("")},getStyleSheet({name:e="",theme:i={},params:t,props:n={},set:o,defaults:r}){var s;let a={name:e,theme:i,params:t,set:o,defaults:r},l=(s=e.includes("-directive")?this.getPresetD(a):this.getPresetC(a))==null?void 0:s.css,d=Object.entries(n).reduce((u,[c,f])=>u.push(`${c}="${f}"`)&&u,[]).join(" ");return l?`<style type="text/css" data-primevue-style-id="${e}-variables" ${d}>${En(l)}</style>`:""},createTokens(e={},i,t="",n="",o={}){let r=function(a,l={},d=[]){if(d.includes(this.path))return console.warn(`Circular reference detected at ${this.path}`),{colorScheme:a,path:this.path,paths:l,value:void 0};d.push(this.path),l.name=this.path,l.binding||(l.binding={});let u=this.value;if(typeof this.value=="string"&&ae.test(this.value)){let c=this.value.trim().replace(ae,f=>{var h;let m=f.slice(1,-1),b=this.tokens[m];if(!b)return console.warn(`Token not found for path: ${m}`),"__UNRESOLVED__";let v=b.computed(a,l,d);return Array.isArray(v)&&v.length===2?`light-dark(${v[0].value},${v[1].value})`:(h=v?.value)!=null?h:"__UNRESOLVED__"});u=Qi.test(c.replace(Zi,"0"))?`calc(${c})`:c}return se(l.binding)&&delete l.binding,d.pop(),{colorScheme:a,path:this.path,paths:l,value:u.includes("__UNRESOLVED__")?void 0:u}},s=(a,l,d)=>{Object.entries(a).forEach(([u,c])=>{let f=tt(u,i.variable.excludedKeyRegex)?l:l?`${l}.${qi(u)}`:qi(u),h=d?`${d}.${u}`:u;ot(c)?s(c,f,h):(o[f]||(o[f]={paths:[],computed:(m,b={},v=[])=>{if(o[f].paths.length===1)return o[f].paths[0].computed(o[f].paths[0].scheme,b.binding,v);if(m&&m!=="none")for(let E=0;E<o[f].paths.length;E++){let O=o[f].paths[E];if(O.scheme===m)return O.computed(m,b.binding,v)}return o[f].paths.map(E=>E.computed(E.scheme,b[E.scheme],v))}}),o[f].paths.push({path:h,value:c,scheme:h.includes("colorScheme.light")?"light":h.includes("colorScheme.dark")?"dark":"none",computed:r,tokens:o}))})};return s(e,t,n),o},getTokenValue(e,i,t){var n;let o=(a=>a.split(".").filter(l=>!tt(l.toLowerCase(),t.variable.excludedKeyRegex)).join("."))(i),r=i.includes("colorScheme.light")?"light":i.includes("colorScheme.dark")?"dark":void 0,s=[(n=e[o])==null?void 0:n.computed(r)].flat().filter(a=>a);return s.length===1?s[0].value:s.reduce((a={},l)=>{let d=l,{colorScheme:u}=d,c=ct(d,["colorScheme"]);return a[u]=c,a},void 0)},getSelectorRule(e,i,t,n){return t==="class"||t==="attr"?Bt(I(i)?`${e}${i},${e} ${i}`:e,n):Bt(e,Bt(i??":root,:host",n))},transformCSS(e,i,t,n,o={},r,s,a){if(I(i)){let{cssLayer:l}=o;if(n!=="style"){let d=this.getColorSchemeOption(o,s);i=t==="dark"?d.reduce((u,{type:c,selector:f})=>(I(f)&&(u+=f.includes("[CSS]")?f.replace("[CSS]",i):this.getSelectorRule(f,a,c,i)),u),""):Bt(a??":root,:host",i)}if(l){let d={name:"primeui",order:"primeui"};ot(l)&&(d.name=vt(l.name,{name:e,type:n})),I(d.name)&&(i=Bt(`@layer ${d.name}`,i),r?.layerNames(d.name))}return i}return""}},C={defaults:{variable:{prefix:"p",selector:":root,:host",excludedKeyRegex:/^(primitive|semantic|components|directives|variables|colorscheme|light|dark|common|root|states|extend|css)$/gi},options:{prefix:"p",darkModeSelector:"system",cssLayer:!1}},_theme:void 0,_layerNames:new Set,_loadedStyleNames:new Set,_loadingStyles:new Set,_tokens:{},update(e={}){let{theme:i}=e;i&&(this._theme=Tn(nt({},i),{options:nt(nt({},this.defaults.options),i.options)}),this._tokens=et.createTokens(this.preset,this.defaults),this.clearLoadedStyleNames())},get theme(){return this._theme},get preset(){var e;return((e=this.theme)==null?void 0:e.preset)||{}},get options(){var e;return((e=this.theme)==null?void 0:e.options)||{}},get tokens(){return this._tokens},getTheme(){return this.theme},setTheme(e){this.update({theme:e}),G.emit("theme:change",e)},getPreset(){return this.preset},setPreset(e){this._theme=Tn(nt({},this.theme),{preset:e}),this._tokens=et.createTokens(e,this.defaults),this.clearLoadedStyleNames(),G.emit("preset:change",e),G.emit("theme:change",this.theme)},getOptions(){return this.options},setOptions(e){this._theme=Tn(nt({},this.theme),{options:e}),this.clearLoadedStyleNames(),G.emit("options:change",e),G.emit("theme:change",this.theme)},getLayerNames(){return[...this._layerNames]},setLayerNames(e){this._layerNames.add(e)},getLoadedStyleNames(){return this._loadedStyleNames},isStyleNameLoaded(e){return this._loadedStyleNames.has(e)},setLoadedStyleName(e){this._loadedStyleNames.add(e)},deleteLoadedStyleName(e){this._loadedStyleNames.delete(e)},clearLoadedStyleNames(){this._loadedStyleNames.clear()},getTokenValue(e){return et.getTokenValue(this.tokens,e,this.defaults)},getCommon(e="",i){return et.getCommon({name:e,theme:this.theme,params:i,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},getComponent(e="",i){let t={name:e,theme:this.theme,params:i,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return et.getPresetC(t)},getDirective(e="",i){let t={name:e,theme:this.theme,params:i,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return et.getPresetD(t)},getCustomPreset(e="",i,t,n){let o={name:e,preset:i,options:this.options,selector:t,params:n,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return et.getPreset(o)},getLayerOrderCSS(e=""){return et.getLayerOrder(e,this.options,{names:this.getLayerNames()},this.defaults)},transformCSS(e="",i,t="style",n){return et.transformCSS(e,i,n,t,this.options,{layerNames:this.setLayerNames.bind(this)},this.defaults)},getCommonStyleSheet(e="",i,t={}){return et.getCommonStyleSheet({name:e,theme:this.theme,params:i,props:t,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},getStyleSheet(e,i,t={}){return et.getStyleSheet({name:e,theme:this.theme,params:i,props:t,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},onStyleMounted(e){this._loadingStyles.add(e)},onStyleUpdated(e){this._loadingStyles.add(e)},onStyleLoaded(e,{name:i}){this._loadingStyles.size&&(this._loadingStyles.delete(i),G.emit(`theme:${i}:load`,e),!this._loadingStyles.size&&G.emit("theme:load"))}};var no=`
    *,
    ::before,
    ::after {
        box-sizing: border-box;
    }

    .p-collapsible-enter-active {
        animation: p-animate-collapsible-expand 0.2s ease-out;
        overflow: hidden;
    }

    .p-collapsible-leave-active {
        animation: p-animate-collapsible-collapse 0.2s ease-out;
        overflow: hidden;
    }

    @keyframes p-animate-collapsible-expand {
        from {
            grid-template-rows: 0fr;
        }
        to {
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-collapsible-collapse {
        from {
            grid-template-rows: 1fr;
        }
        to {
            grid-template-rows: 0fr;
        }
    }

    .p-disabled,
    .p-disabled * {
        cursor: default;
        pointer-events: none;
        user-select: none;
    }

    .p-disabled,
    .p-component:disabled {
        opacity: dt('disabled.opacity');
    }

    .pi {
        font-size: dt('icon.size');
    }

    .p-icon {
        width: dt('icon.size');
        height: dt('icon.size');
    }

    .p-overlay-mask {
        background: var(--px-mask-background, dt('mask.background'));
        color: dt('mask.color');
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }

    .p-overlay-mask-enter-active {
        animation: p-animate-overlay-mask-enter dt('mask.transition.duration') forwards;
    }

    .p-overlay-mask-leave-active {
        animation: p-animate-overlay-mask-leave dt('mask.transition.duration') forwards;
    }

    @keyframes p-animate-overlay-mask-enter {
        from {
            background: transparent;
        }
        to {
            background: var(--px-mask-background, dt('mask.background'));
        }
    }
    @keyframes p-animate-overlay-mask-leave {
        from {
            background: var(--px-mask-background, dt('mask.background'));
        }
        to {
            background: transparent;
        }
    }

    .p-anchored-overlay-enter-active {
        animation: p-animate-anchored-overlay-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-anchored-overlay-leave-active {
        animation: p-animate-anchored-overlay-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes p-animate-anchored-overlay-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-anchored-overlay-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;var us=0,io=(()=>{class e{document=g(it);use(t,n={}){let o=!1,r=t,s=null,{immediate:a=!0,manual:l=!1,name:d=`style_${++us}`,id:u=void 0,media:c=void 0,nonce:f=void 0,first:h=!1,props:m={}}=n;if(this.document){if(s=this.document.querySelector(`style[data-primeng-style-id="${d}"]`)||u&&this.document.getElementById(u)||this.document.createElement("style"),s){if(!s.isConnected){r=t;let b=this.document.head;Di(s,"nonce",f),h&&b.firstChild?b.insertBefore(s,b.firstChild):b.appendChild(s),ze(s,{type:"text/css",media:c,nonce:f,"data-primeng-style-id":d})}s.textContent!==r&&(s.textContent=r)}return{id:u,name:d,el:s,css:r}}}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var jt={_loadedStyleNames:new Set,getLoadedStyleNames(){return this._loadedStyleNames},isStyleNameLoaded(e){return this._loadedStyleNames.has(e)},setLoadedStyleName(e){this._loadedStyleNames.add(e)},deleteLoadedStyleName(e){this._loadedStyleNames.delete(e)},clearLoadedStyleNames(){this._loadedStyleNames.clear()}},ds=`
.p-hidden-accessible {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
}

.p-hidden-accessible input,
.p-hidden-accessible select {
    transform: scale(0);
}

.p-overflow-hidden {
    overflow: hidden;
    padding-right: dt('scrollbar.width');
}
`,M=(()=>{class e{name="base";useStyle=g(io);css=void 0;style=void 0;classes={};inlineStyles={};load=(t,n={},o=r=>r)=>{let r=o($t`${Y(t,{dt:pt})}`);return r?this.useStyle.use(Ve(r),p({name:this.name},n)):{}};loadCSS=(t={})=>this.load(this.css,t);loadStyle=(t={},n="")=>this.load(this.style,t,(o="")=>C.transformCSS(t.name||this.name,`${o}${$t`${n}`}`));loadBaseCSS=(t={})=>this.load(ds,t);loadBaseStyle=(t={},n="")=>this.load(no,t,(o="")=>C.transformCSS(t.name||this.name,`${o}${$t`${n}`}`));getCommonTheme=t=>C.getCommon(this.name,t);getComponentTheme=t=>C.getComponent(this.name,t);getPresetTheme=(t,n,o)=>C.getCustomPreset(this.name,t,n,o);getLayerOrderThemeCSS=()=>C.getLayerOrderCSS(this.name);getStyleSheet=(t="",n={})=>{if(this.css){let o=Y(this.css,{dt:pt}),r=Ve($t`${o}${t}`),s=Object.entries(n).reduce((a,[l,d])=>a.push(`${l}="${d}"`)&&a,[]).join(" ");return`<style type="text/css" data-primeng-style-id="${this.name}" ${s}>${r}</style>`}return""};getCommonThemeStyleSheet=(t,n={})=>C.getCommonStyleSheet(this.name,t,n);getThemeStyleSheet=(t,n={})=>{let o=[C.getStyleSheet(this.name,t,n)];if(this.style){let r=this.name==="base"?"global-style":`${this.name}-style`,s=$t`${Y(this.style,{dt:pt})}`,a=Ve(C.transformCSS(r,s)),l=Object.entries(n).reduce((d,[u,c])=>d.push(`${u}="${c}"`)&&d,[]).join(" ");o.push(`<style type="text/css" data-primeng-style-id="${r}" ${l}>${a}</style>`)}return o.join("")};static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var cs=(()=>{class e{theme=x(void 0);csp=x({nonce:void 0});isThemeChanged=!1;document=g(it);baseStyle=g(M);constructor(){A(()=>{G.on("theme:change",t=>{Ot(()=>{this.isThemeChanged=!0,this.theme.set(t)})})}),A(()=>{let t=this.theme();this.document&&t&&(this.isThemeChanged||this.onThemeChange(t),this.isThemeChanged=!1)})}ngOnDestroy(){C.clearLoadedStyleNames(),G.clear()}onThemeChange(t){C.setTheme(t),this.document&&this.loadCommonTheme()}loadCommonTheme(){if(this.theme()!=="none"&&!C.isStyleNameLoaded("common")){let{primitive:t,semantic:n,global:o,style:r}=this.baseStyle.getCommonTheme?.()||{},s={nonce:this.csp?.()?.nonce};this.baseStyle.load(t?.css,p({name:"primitive-variables"},s)),this.baseStyle.load(n?.css,p({name:"semantic-variables"},s)),this.baseStyle.load(o?.css,p({name:"global-variables"},s)),this.baseStyle.loadBaseStyle(p({name:"global-style"},s),r),C.setLoadedStyleName("common")}}setThemeConfig(t){let{theme:n,csp:o}=t||{};n&&this.theme.set(n),o&&this.csp.set(o)}static \u0275fac=function(n){return new(n||e)};static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),In=(()=>{class e extends cs{ripple=x(!1);platformId=g(It);inputStyle=x(null);inputVariant=x(null);overlayAppendTo=x("self");overlayOptions={};csp=x({nonce:void 0});unstyled=x(void 0);pt=x(void 0);ptOptions=x(void 0);filterMatchModeOptions={text:[D.STARTS_WITH,D.CONTAINS,D.NOT_CONTAINS,D.ENDS_WITH,D.EQUALS,D.NOT_EQUALS],numeric:[D.EQUALS,D.NOT_EQUALS,D.LESS_THAN,D.LESS_THAN_OR_EQUAL_TO,D.GREATER_THAN,D.GREATER_THAN_OR_EQUAL_TO],date:[D.DATE_IS,D.DATE_IS_NOT,D.DATE_BEFORE,D.DATE_AFTER]};translation={startsWith:"Starts with",contains:"Contains",notContains:"Not contains",endsWith:"Ends with",equals:"Equals",notEquals:"Not equals",noFilter:"No Filter",lt:"Less than",lte:"Less than or equal to",gt:"Greater than",gte:"Greater than or equal to",is:"Is",isNot:"Is not",before:"Before",after:"After",dateIs:"Date is",dateIsNot:"Date is not",dateBefore:"Date is before",dateAfter:"Date is after",clear:"Clear",apply:"Apply",matchAll:"Match All",matchAny:"Match Any",addRule:"Add Rule",removeRule:"Remove Rule",accept:"Yes",reject:"No",choose:"Choose",completed:"Completed",upload:"Upload",cancel:"Cancel",pending:"Pending",fileSizeTypes:["B","KB","MB","GB","TB","PB","EB","ZB","YB"],dayNames:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],dayNamesShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],dayNamesMin:["Su","Mo","Tu","We","Th","Fr","Sa"],monthNames:["January","February","March","April","May","June","July","August","September","October","November","December"],monthNamesShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],chooseYear:"Choose Year",chooseMonth:"Choose Month",chooseDate:"Choose Date",prevDecade:"Previous Decade",nextDecade:"Next Decade",prevYear:"Previous Year",nextYear:"Next Year",prevMonth:"Previous Month",nextMonth:"Next Month",prevHour:"Previous Hour",nextHour:"Next Hour",prevMinute:"Previous Minute",nextMinute:"Next Minute",prevSecond:"Previous Second",nextSecond:"Next Second",am:"am",pm:"pm",dateFormat:"mm/dd/yy",firstDayOfWeek:0,today:"Today",weekHeader:"Wk",weak:"Weak",medium:"Medium",strong:"Strong",passwordPrompt:"Enter a password",emptyMessage:"No results found",searchMessage:"Search results are available",selectionMessage:"{0} items selected",emptySelectionMessage:"No selected item",emptySearchMessage:"No results found",emptyFilterMessage:"No results found",fileChosenMessage:"Files",noFileChosenMessage:"No file chosen",aria:{trueLabel:"True",falseLabel:"False",nullLabel:"Not Selected",star:"1 star",stars:"{star} stars",selectAll:"All items selected",unselectAll:"All items unselected",close:"Close",previous:"Previous",next:"Next",navigation:"Navigation",scrollTop:"Scroll Top",moveTop:"Move Top",moveUp:"Move Up",moveDown:"Move Down",moveBottom:"Move Bottom",moveToTarget:"Move to Target",moveToSource:"Move to Source",moveAllToTarget:"Move All to Target",moveAllToSource:"Move All to Source",pageLabel:"{page}",firstPageLabel:"First Page",lastPageLabel:"Last Page",nextPageLabel:"Next Page",prevPageLabel:"Previous Page",rowsPerPageLabel:"Rows per page",previousPageLabel:"Previous Page",jumpToPageDropdownLabel:"Jump to Page Dropdown",jumpToPageInputLabel:"Jump to Page Input",selectRow:"Row Selected",unselectRow:"Row Unselected",expandRow:"Row Expanded",collapseRow:"Row Collapsed",showFilterMenu:"Show Filter Menu",hideFilterMenu:"Hide Filter Menu",filterOperator:"Filter Operator",filterConstraint:"Filter Constraint",editRow:"Row Edit",saveEdit:"Save Edit",cancelEdit:"Cancel Edit",listView:"List View",gridView:"Grid View",slide:"Slide",slideNumber:"{slideNumber}",zoomImage:"Zoom Image",zoomIn:"Zoom In",zoomOut:"Zoom Out",rotateRight:"Rotate Right",rotateLeft:"Rotate Left",listLabel:"Option List",selectColor:"Select a color",removeLabel:"Remove",browseFiles:"Browse Files",maximizeLabel:"Maximize",minimizeLabel:"Minimize"}};zIndex={modal:1100,overlay:1e3,menu:1e3,tooltip:1100};translationSource=new X;translationObserver=this.translationSource.asObservable();getTranslation(t){return this.translation[t]}setTranslation(t){this.translation=p(p({},this.translation),t),this.translationSource.next(this.translation)}setConfig(t){let{csp:n,ripple:o,inputStyle:r,inputVariant:s,theme:a,overlayOptions:l,translation:d,filterMatchModeOptions:u,overlayAppendTo:c,zIndex:f,ptOptions:h,pt:m,unstyled:b}=t||{};n&&this.csp.set(n),c&&this.overlayAppendTo.set(c),o&&this.ripple.set(o),r&&this.inputStyle.set(r),s&&this.inputVariant.set(s),l&&(this.overlayOptions=l),d&&this.setTranslation(d),u&&(this.filterMatchModeOptions=u),f&&(this.zIndex=f),m&&this.pt.set(m),h&&this.ptOptions.set(h),b&&this.unstyled.set(b),a&&this.setThemeConfig({theme:a,csp:n})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),ps=new $("PRIME_NG_CONFIG");function Ed(...e){let i=e?.map(n=>({provide:ps,useValue:n,multi:!1})),t=Kn(()=>{let n=g(In);e?.forEach(o=>n.setConfig(o))});return jn([...i,t])}var oo=(()=>{class e extends M{name="common";static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),rt=new $("PARENT_INSTANCE"),U=(()=>{class e{document=g(it);platformId=g(It);el=g(wt);injector=g(en);cd=g(De);renderer=g(Ae);config=g(In);$parentInstance=g(rt,{optional:!0,skipSelf:!0})??void 0;baseComponentStyle=g(oo);baseStyle=g(M);scopedStyleEl;parent=this.$params.parent;cn=gt;_themeScopedListener;themeChangeListenerMap=new Map;dt=S();unstyled=S();pt=S();ptOptions=S();$attrSelector=re("pc");get $name(){return this.componentName||"UnknownComponent"}get $hostName(){return this.hostName}get $el(){return this.el?.nativeElement}directivePT=x(void 0);directiveUnstyled=x(void 0);$unstyled=k(()=>this.unstyled()??this.directiveUnstyled()??this.config?.unstyled()??!1);$pt=k(()=>Y(this.pt()||this.directivePT(),this.$params));get $globalPT(){return this._getPT(this.config?.pt(),void 0,t=>Y(t,this.$params))}get $defaultPT(){return this._getPT(this.config?.pt(),void 0,t=>this._getOptionValue(t,this.$hostName||this.$name,this.$params)||Y(t,this.$params))}get $style(){return p(p({theme:void 0,css:void 0,classes:void 0,inlineStyles:void 0},(this._getHostInstance(this)||{}).$style),this._componentStyle)}get $styleOptions(){return{nonce:this.config?.csp().nonce}}get $params(){let t=this._getHostInstance(this)||this.$parentInstance;return{instance:this,parent:{instance:t}}}onInit(){}onChanges(t){}onDoCheck(){}onAfterContentInit(){}onAfterContentChecked(){}onAfterViewInit(){}onAfterViewChecked(){}onDestroy(){}constructor(){A(t=>{this.document&&!un(this.platformId)&&(this.dt()?(this._loadScopedThemeStyles(this.dt()),this._themeScopedListener=()=>this._loadScopedThemeStyles(this.dt()),this._themeChangeListener("_themeScopedListener",this._themeScopedListener)):this._unloadScopedThemeStyles()),t(()=>{this._offThemeChangeListener("_themeScopedListener")})}),A(t=>{this.document&&!un(this.platformId)&&(this.$unstyled()||(this._loadCoreStyles(),this._themeChangeListener("_loadCoreStyles",this._loadCoreStyles))),t(()=>{this._offThemeChangeListener("_loadCoreStyles")})}),this._hook("onBeforeInit")}ngOnInit(){this._loadCoreStyles(),this._loadStyles(),this.onInit(),this._hook("onInit")}ngOnChanges(t){this.onChanges(t),this._hook("onChanges",t)}ngDoCheck(){this.onDoCheck(),this._hook("onDoCheck")}ngAfterContentInit(){this.onAfterContentInit(),this._hook("onAfterContentInit")}ngAfterContentChecked(){this.onAfterContentChecked(),this._hook("onAfterContentChecked")}ngAfterViewInit(){this.$el?.setAttribute(this.$attrSelector,""),this.onAfterViewInit(),this._hook("onAfterViewInit")}ngAfterViewChecked(){this.onAfterViewChecked(),this._hook("onAfterViewChecked")}ngOnDestroy(){this._removeThemeListeners(),this._unloadScopedThemeStyles(),this.onDestroy(),this._hook("onDestroy")}_mergeProps(t,...n){return We(t)?t(...n):wn(...n)}_getHostInstance(t){return t?this.$hostName?this.$name===this.$hostName?t:this._getHostInstance(t.$parentInstance):t.$parentInstance:void 0}_getPropValue(t){return this[t]||this._getHostInstance(this)?.[t]}_getOptionValue(t,n="",o={}){return bn(t,n,o)}_hook(t,...n){if(!this.$hostName){let o=this._usePT(this._getPT(this.$pt(),this.$name),this._getOptionValue,`hooks.${t}`),r=this._useDefaultPT(this._getOptionValue,`hooks.${t}`);o?.(...n),r?.(...n)}}_load(){jt.isStyleNameLoaded("base")||(this.baseStyle.loadBaseCSS(this.$styleOptions),this._loadGlobalStyles(),jt.setLoadedStyleName("base")),this._loadThemeStyles()}_loadStyles(){this._load(),this._themeChangeListener("_load",()=>this._load())}_loadGlobalStyles(){let t=this._useGlobalPT(this._getOptionValue,"global.css",this.$params);bt(t)&&this.baseStyle.load(t,p({name:"global"},this.$styleOptions))}_loadCoreStyles(){!jt.isStyleNameLoaded(this.$style?.name)&&this.$style?.name&&(this.baseComponentStyle.loadCSS(this.$styleOptions),this.$style.loadCSS(this.$styleOptions),jt.setLoadedStyleName(this.$style.name))}_loadThemeStyles(){if(!(this.$unstyled()||this.config?.theme()==="none")){if(!C.isStyleNameLoaded("common")){let{primitive:t,semantic:n,global:o,style:r}=this.$style?.getCommonTheme?.()||{};this.baseStyle.load(t?.css,p({name:"primitive-variables"},this.$styleOptions)),this.baseStyle.load(n?.css,p({name:"semantic-variables"},this.$styleOptions)),this.baseStyle.load(o?.css,p({name:"global-variables"},this.$styleOptions)),this.baseStyle.loadBaseStyle(p({name:"global-style"},this.$styleOptions),r),C.setLoadedStyleName("common")}if(!C.isStyleNameLoaded(this.$style?.name)&&this.$style?.name){let{css:t,style:n}=this.$style?.getComponentTheme?.()||{};this.$style?.load(t,p({name:`${this.$style?.name}-variables`},this.$styleOptions)),this.$style?.loadStyle(p({name:`${this.$style?.name}-style`},this.$styleOptions),n),C.setLoadedStyleName(this.$style?.name)}if(!C.isStyleNameLoaded("layer-order")){let t=this.$style?.getLayerOrderThemeCSS?.();this.baseStyle.load(t,p({name:"layer-order",first:!0},this.$styleOptions)),C.setLoadedStyleName("layer-order")}}}_loadScopedThemeStyles(t){let{css:n}=this.$style?.getPresetTheme?.(t,`[${this.$attrSelector}]`)||{},o=this.$style?.load(n,p({name:`${this.$attrSelector}-${this.$style?.name}`},this.$styleOptions));this.scopedStyleEl=o?.el}_unloadScopedThemeStyles(){this.scopedStyleEl?.remove()}_themeChangeListener(t,n=()=>{}){this._offThemeChangeListener(t),jt.clearLoadedStyleNames();let o=n.bind(this);this.themeChangeListenerMap.set(t,o),G.on("theme:change",o)}_removeThemeListeners(){this._offThemeChangeListener("_themeScopedListener"),this._offThemeChangeListener("_loadCoreStyles"),this._offThemeChangeListener("_load")}_offThemeChangeListener(t){this.themeChangeListenerMap.has(t)&&(G.off("theme:change",this.themeChangeListenerMap.get(t)),this.themeChangeListenerMap.delete(t))}_getPTValue(t={},n="",o={},r=!0){let s=/./g.test(n)&&!!o[n.split(".")[0]],{mergeSections:a=!0,mergeProps:l=!1}=this._getPropValue("ptOptions")?.()||this.config?.ptOptions?.()||{},d=r?s?this._useGlobalPT(this._getPTClassValue,n,o):this._useDefaultPT(this._getPTClassValue,n,o):void 0,u=s?void 0:this._usePT(this._getPT(t,this.$hostName||this.$name),this._getPTClassValue,n,B(p({},o),{global:d||{}})),c=this._getPTDatasets(n);return a||!a&&u?l?this._mergeProps(l,d,u,c):p(p(p({},d),u),c):p(p({},u),c)}_getPTDatasets(t=""){let n="data-pc-",o=t==="root"&&bt(this.$pt()?.["data-pc-section"]);return t!=="transition"&&B(p({},t==="root"&&B(p({[`${n}name`]:mt(o?this.$pt()?.["data-pc-section"]:this.$name)},o&&{[`${n}extend`]:mt(this.$name)}),{[`${this.$attrSelector}`]:""})),{[`${n}section`]:mt(t.includes(".")?t.split(".").at(-1)??"":t)})}_getPTClassValue(t,n,o){let r=this._getOptionValue(t,n,o);return ie(r)||Ti(r)?{class:r}:r}_getPT(t,n="",o){let r=(s,a=!1)=>{let l=o?o(s):s,d=mt(n),u=mt(this.$hostName||this.$name);return(a?d!==u?l?.[d]:void 0:l?.[d])??l};return t?.hasOwnProperty("_usept")?{_usept:t._usept,originalValue:r(t.originalValue),value:r(t.value)}:r(t,!0)}_usePT(t,n,o,r){let s=a=>n?.call(this,a,o,r);if(t?.hasOwnProperty("_usept")){let{mergeSections:a=!0,mergeProps:l=!1}=t._usept||this.config?.ptOptions()||{},d=s(t.originalValue),u=s(t.value);return d===void 0&&u===void 0?void 0:ie(u)?u:ie(d)?d:a||!a&&u?l?this._mergeProps(l,d,u):p(p({},d),u):u}return s(t)}_useGlobalPT(t,n,o){return this._usePT(this.$globalPT,t,n,o)}_useDefaultPT(t,n,o){return this._usePT(this.$defaultPT,t,n,o)}ptm(t="",n={}){return this._getPTValue(this.$pt(),t,p(p({},this.$params),n))}ptms(t,n={}){return t.reduce((o,r)=>(o=wn(o,this.ptm(r,n))||{},o),{})}ptmo(t={},n="",o={}){return this._getPTValue(t,n,p({instance:this},o),!1)}cx(t,n={}){return this.$unstyled()?void 0:gt(this._getOptionValue(this.$style.classes,t,p(p({},this.$params),n)))}sx(t="",n=!0,o={}){if(n){let r=this._getOptionValue(this.$style.inlineStyles,t,p(p({},this.$params),o)),s=this._getOptionValue(this.baseComponentStyle.inlineStyles,t,p(p({},this.$params),o));return p(p({},s),r)}}static \u0275fac=function(n){return new(n||e)};static \u0275dir=R({type:e,inputs:{dt:[1,"dt"],unstyled:[1,"unstyled"],pt:[1,"pt"],ptOptions:[1,"ptOptions"]},features:[W([oo,M]),Vn]})}return e})();var On=(()=>{class e{static zindex=1e3;static calculatedScrollbarWidth=null;static calculatedScrollbarHeight=null;static browser;static addClass(t,n){t&&n&&(t.classList?t.classList.add(n):t.className+=" "+n)}static addMultipleClasses(t,n){if(t&&n)if(t.classList){let o=n.trim().split(" ");for(let r=0;r<o.length;r++)t.classList.add(o[r])}else{let o=n.split(" ");for(let r=0;r<o.length;r++)t.className+=" "+o[r]}}static removeClass(t,n){t&&n&&(t.classList?t.classList.remove(n):t.className=t.className.replace(new RegExp("(^|\\b)"+n.split(" ").join("|")+"(\\b|$)","gi")," "))}static removeMultipleClasses(t,n){t&&n&&[n].flat().filter(Boolean).forEach(o=>o.split(" ").forEach(r=>this.removeClass(t,r)))}static hasClass(t,n){return t&&n?t.classList?t.classList.contains(n):new RegExp("(^| )"+n+"( |$)","gi").test(t.className):!1}static siblings(t){return Array.prototype.filter.call(t.parentNode.children,function(n){return n!==t})}static find(t,n){return Array.from(t.querySelectorAll(n))}static findSingle(t,n){return this.isElement(t)?t.querySelector(n):null}static index(t){let n=t.parentNode.childNodes,o=0;for(var r=0;r<n.length;r++){if(n[r]==t)return o;n[r].nodeType==1&&o++}return-1}static indexWithinGroup(t,n){let o=t.parentNode?t.parentNode.childNodes:[],r=0;for(var s=0;s<o.length;s++){if(o[s]==t)return r;o[s].attributes&&o[s].attributes[n]&&o[s].nodeType==1&&r++}return-1}static appendOverlay(t,n,o="self"){o!=="self"&&t&&n&&this.appendChild(t,n)}static alignOverlay(t,n,o="self",r=!0){t&&n&&(r&&(t.style.minWidth=`${e.getOuterWidth(n)}px`),o==="self"?this.relativePosition(t,n):this.absolutePosition(t,n))}static relativePosition(t,n,o=!0){let r=z=>{if(z)return getComputedStyle(z).getPropertyValue("position")==="relative"?z:r(z.parentElement)},s=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t),a=n.offsetHeight,l=n.getBoundingClientRect(),d=this.getWindowScrollTop(),u=this.getWindowScrollLeft(),c=this.getViewport(),h=r(t)?.getBoundingClientRect()||{top:-1*d,left:-1*u},m,b,v="top";l.top+a+s.height>c.height?(m=l.top-h.top-s.height,v="bottom",l.top+m<0&&(m=-1*l.top)):(m=a+l.top-h.top,v="top");let E=l.left+s.width-c.width,O=l.left-h.left;if(s.width>c.width?b=(l.left-h.left)*-1:E>0?b=O-E:b=l.left-h.left,t.style.top=m+"px",t.style.left=b+"px",t.style.transformOrigin=v,o){let z=oe(/-anchor-gutter$/)?.value;t.style.marginTop=v==="bottom"?`calc(${z??"2px"} * -1)`:z??""}}static absolutePosition(t,n,o=!0){let r=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t),s=r.height,a=r.width,l=n.offsetHeight,d=n.offsetWidth,u=n.getBoundingClientRect(),c=this.getWindowScrollTop(),f=this.getWindowScrollLeft(),h=this.getViewport(),m,b;u.top+l+s>h.height?(m=u.top+c-s,t.style.transformOrigin="bottom",m<0&&(m=c)):(m=l+u.top+c,t.style.transformOrigin="top"),u.left+a>h.width?b=Math.max(0,u.left+f+d-a):b=u.left+f,t.style.top=m+"px",t.style.left=b+"px",o&&(t.style.marginTop=origin==="bottom"?"calc(var(--p-anchor-gutter) * -1)":"calc(var(--p-anchor-gutter))")}static getParents(t,n=[]){return t.parentNode===null?n:this.getParents(t.parentNode,n.concat([t.parentNode]))}static getScrollableParents(t){let n=[];if(t){let o=this.getParents(t),r=/(auto|scroll)/,s=a=>{let l=window.getComputedStyle(a,null);return r.test(l.getPropertyValue("overflow"))||r.test(l.getPropertyValue("overflowX"))||r.test(l.getPropertyValue("overflowY"))};for(let a of o){let l=a.nodeType===1&&a.dataset.scrollselectors;if(l){let d=l.split(",");for(let u of d){let c=this.findSingle(a,u);c&&s(c)&&n.push(c)}}a.nodeType!==9&&s(a)&&n.push(a)}}return n}static getHiddenElementOuterHeight(t){t.style.visibility="hidden",t.style.display="block";let n=t.offsetHeight;return t.style.display="none",t.style.visibility="visible",n}static getHiddenElementOuterWidth(t){t.style.visibility="hidden",t.style.display="block";let n=t.offsetWidth;return t.style.display="none",t.style.visibility="visible",n}static getHiddenElementDimensions(t){let n={};return t.style.visibility="hidden",t.style.display="block",n.width=t.offsetWidth,n.height=t.offsetHeight,t.style.display="none",t.style.visibility="visible",n}static scrollInView(t,n){let o=getComputedStyle(t).getPropertyValue("borderTopWidth"),r=o?parseFloat(o):0,s=getComputedStyle(t).getPropertyValue("paddingTop"),a=s?parseFloat(s):0,l=t.getBoundingClientRect(),u=n.getBoundingClientRect().top+document.body.scrollTop-(l.top+document.body.scrollTop)-r-a,c=t.scrollTop,f=t.clientHeight,h=this.getOuterHeight(n);u<0?t.scrollTop=c+u:u+h>f&&(t.scrollTop=c+u-f+h)}static fadeIn(t,n){t.style.opacity=0;let o=+new Date,r=0,s=function(){r=+t.style.opacity.replace(",",".")+(new Date().getTime()-o)/n,t.style.opacity=r,o=+new Date,+r<1&&(window.requestAnimationFrame?window.requestAnimationFrame(s):setTimeout(s,16))};s()}static fadeOut(t,n){var o=1,r=50,s=n,a=r/s;let l=setInterval(()=>{o=o-a,o<=0&&(o=0,clearInterval(l)),t.style.opacity=o},r)}static getWindowScrollTop(){let t=document.documentElement;return(window.pageYOffset||t.scrollTop)-(t.clientTop||0)}static getWindowScrollLeft(){let t=document.documentElement;return(window.pageXOffset||t.scrollLeft)-(t.clientLeft||0)}static matches(t,n){var o=Element.prototype,r=o.matches||o.webkitMatchesSelector||o.mozMatchesSelector||o.msMatchesSelector||function(s){return[].indexOf.call(document.querySelectorAll(s),this)!==-1};return r.call(t,n)}static getOuterWidth(t,n){let o=t.offsetWidth;if(n){let r=getComputedStyle(t);o+=parseFloat(r.marginLeft)+parseFloat(r.marginRight)}return o}static getHorizontalPadding(t){let n=getComputedStyle(t);return parseFloat(n.paddingLeft)+parseFloat(n.paddingRight)}static getHorizontalMargin(t){let n=getComputedStyle(t);return parseFloat(n.marginLeft)+parseFloat(n.marginRight)}static innerWidth(t){let n=t.offsetWidth,o=getComputedStyle(t);return n+=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),n}static width(t){let n=t.offsetWidth,o=getComputedStyle(t);return n-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),n}static getInnerHeight(t){let n=t.offsetHeight,o=getComputedStyle(t);return n+=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom),n}static getOuterHeight(t,n){let o=t.offsetHeight;if(n){let r=getComputedStyle(t);o+=parseFloat(r.marginTop)+parseFloat(r.marginBottom)}return o}static getHeight(t){let n=t.offsetHeight,o=getComputedStyle(t);return n-=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom)+parseFloat(o.borderTopWidth)+parseFloat(o.borderBottomWidth),n}static getWidth(t){let n=t.offsetWidth,o=getComputedStyle(t);return n-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight)+parseFloat(o.borderLeftWidth)+parseFloat(o.borderRightWidth),n}static getViewport(){let t=window,n=document,o=n.documentElement,r=n.getElementsByTagName("body")[0],s=t.innerWidth||o.clientWidth||r.clientWidth,a=t.innerHeight||o.clientHeight||r.clientHeight;return{width:s,height:a}}static getOffset(t){var n=t.getBoundingClientRect();return{top:n.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:n.left+(window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0)}}static replaceElementWith(t,n){let o=t.parentNode;if(!o)throw"Can't replace element";return o.replaceChild(n,t)}static getUserAgent(){if(navigator&&this.isClient())return navigator.userAgent}static isIE(){var t=window.navigator.userAgent,n=t.indexOf("MSIE ");if(n>0)return!0;var o=t.indexOf("Trident/");if(o>0){var r=t.indexOf("rv:");return!0}var s=t.indexOf("Edge/");return s>0}static isIOS(){return/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream}static isAndroid(){return/(android)/i.test(navigator.userAgent)}static isTouchDevice(){return"ontouchstart"in window||navigator.maxTouchPoints>0}static appendChild(t,n){if(this.isElement(n))n.appendChild(t);else if(n&&n.el&&n.el.nativeElement)n.el.nativeElement.appendChild(t);else throw"Cannot append "+n+" to "+t}static removeChild(t,n){if(this.isElement(n))n.removeChild(t);else if(n.el&&n.el.nativeElement)n.el.nativeElement.removeChild(t);else throw"Cannot remove "+t+" from "+n}static removeElement(t){"remove"in Element.prototype?t.remove():t.parentNode?.removeChild(t)}static isElement(t){return typeof HTMLElement=="object"?t instanceof HTMLElement:t&&typeof t=="object"&&t!==null&&t.nodeType===1&&typeof t.nodeName=="string"}static calculateScrollbarWidth(t){if(t){let n=getComputedStyle(t);return t.offsetWidth-t.clientWidth-parseFloat(n.borderLeftWidth)-parseFloat(n.borderRightWidth)}else{if(this.calculatedScrollbarWidth!==null)return this.calculatedScrollbarWidth;let n=document.createElement("div");n.className="p-scrollbar-measure",document.body.appendChild(n);let o=n.offsetWidth-n.clientWidth;return document.body.removeChild(n),this.calculatedScrollbarWidth=o,o}}static calculateScrollbarHeight(){if(this.calculatedScrollbarHeight!==null)return this.calculatedScrollbarHeight;let t=document.createElement("div");t.className="p-scrollbar-measure",document.body.appendChild(t);let n=t.offsetHeight-t.clientHeight;return document.body.removeChild(t),this.calculatedScrollbarWidth=n,n}static invokeElementMethod(t,n,o){t[n].apply(t,o)}static clearSelection(){if(window.getSelection&&window.getSelection())window.getSelection()?.empty?window.getSelection()?.empty():window.getSelection()?.removeAllRanges&&(window.getSelection()?.rangeCount||0)>0&&(window.getSelection()?.getRangeAt(0)?.getClientRects()?.length||0)>0&&window.getSelection()?.removeAllRanges();else if(document.selection&&document.selection.empty)try{document.selection.empty()}catch{}}static getBrowser(){if(!this.browser){let t=this.resolveUserAgent();this.browser={},t.browser&&(this.browser[t.browser]=!0,this.browser.version=t.version),this.browser.chrome?this.browser.webkit=!0:this.browser.webkit&&(this.browser.safari=!0)}return this.browser}static resolveUserAgent(){let t=navigator.userAgent.toLowerCase(),n=/(chrome)[ \/]([\w.]+)/.exec(t)||/(webkit)[ \/]([\w.]+)/.exec(t)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(t)||/(msie) ([\w.]+)/.exec(t)||t.indexOf("compatible")<0&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(t)||[];return{browser:n[1]||"",version:n[2]||"0"}}static isInteger(t){return Number.isInteger?Number.isInteger(t):typeof t=="number"&&isFinite(t)&&Math.floor(t)===t}static isHidden(t){return!t||t.offsetParent===null}static isVisible(t){return t&&t.offsetParent!=null}static isExist(t){return t!==null&&typeof t<"u"&&t.nodeName&&t.parentNode}static focus(t,n){t&&document.activeElement!==t&&t.focus(n)}static getFocusableSelectorString(t=""){return`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        .p-inputtext:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        .p-button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t}`}static getFocusableElements(t,n=""){let o=this.find(t,this.getFocusableSelectorString(n)),r=[];for(let s of o){let a=getComputedStyle(s);this.isVisible(s)&&a.display!="none"&&a.visibility!="hidden"&&r.push(s)}return r}static getFocusableElement(t,n=""){let o=this.findSingle(t,this.getFocusableSelectorString(n));if(o){let r=getComputedStyle(o);if(this.isVisible(o)&&r.display!="none"&&r.visibility!="hidden")return o}return null}static getFirstFocusableElement(t,n=""){let o=this.getFocusableElements(t,n);return o.length>0?o[0]:null}static getLastFocusableElement(t,n){let o=this.getFocusableElements(t,n);return o.length>0?o[o.length-1]:null}static getNextFocusableElement(t,n=!1){let o=e.getFocusableElements(t),r=0;if(o&&o.length>0){let s=o.indexOf(o[0].ownerDocument.activeElement);n?s==-1||s===0?r=o.length-1:r=s-1:s!=-1&&s!==o.length-1&&(r=s+1)}return o[r]}static generateZIndex(){return this.zindex=this.zindex||999,++this.zindex}static getSelection(){return window.getSelection?window.getSelection()?.toString():document.getSelection?document.getSelection()?.toString():document.selection?document.selection.createRange().text:null}static getTargetElement(t,n){if(!t)return null;switch(t){case"document":return document;case"window":return window;case"@next":return n?.nextElementSibling;case"@prev":return n?.previousElementSibling;case"@parent":return n?.parentElement;case"@grandparent":return n?.parentElement?.parentElement;default:let o=typeof t;if(o==="string")return document.querySelector(t);if(o==="object"&&t.hasOwnProperty("nativeElement"))return this.isExist(t.nativeElement)?t.nativeElement:void 0;let s=(a=>!!(a&&a.constructor&&a.call&&a.apply))(t)?t():t;return s&&s.nodeType===9||this.isExist(s)?s:null}}static isClient(){return!!(typeof window<"u"&&window.document&&window.document.createElement)}static getAttribute(t,n){if(t){let o=t.getAttribute(n);return isNaN(o)?o==="true"||o==="false"?o==="true":o:+o}}static calculateBodyScrollbarWidth(){return window.innerWidth-document.documentElement.offsetWidth}static blockBodyScroll(t="p-overflow-hidden"){document.body.style.setProperty("--scrollbar-width",this.calculateBodyScrollbarWidth()+"px"),this.addClass(document.body,t)}static unblockBodyScroll(t="p-overflow-hidden"){document.body.style.removeProperty("--scrollbar-width"),this.removeClass(document.body,t)}static createElement(t,n={},...o){if(t){let r=document.createElement(t);return this.setAttributes(r,n),r.append(...o),r}}static setAttribute(t,n="",o){this.isElement(t)&&o!==null&&o!==void 0&&t.setAttribute(n,o)}static setAttributes(t,n={}){if(this.isElement(t)){let o=(r,s)=>{let a=t?.$attrs?.[r]?[t?.$attrs?.[r]]:[];return[s].flat().reduce((l,d)=>{if(d!=null){let u=typeof d;if(u==="string"||u==="number")l.push(d);else if(u==="object"){let c=Array.isArray(d)?o(r,d):Object.entries(d).map(([f,h])=>r==="style"&&(h||h===0)?`${f.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}:${h}`:h?f:void 0);l=c.length?l.concat(c.filter(f=>!!f)):l}}return l},a)};Object.entries(n).forEach(([r,s])=>{if(s!=null){let a=r.match(/^on(.+)/);a?t.addEventListener(a[1].toLowerCase(),s):r==="pBind"?this.setAttributes(t,s):(s=r==="class"?[...new Set(o("class",s))].join(" ").trim():r==="style"?o("style",s).join(";").trim():s,(t.$attrs=t.$attrs||{})&&(t.$attrs[r]=s),t.setAttribute(r,s))}})}}static isFocusableElement(t,n=""){return this.isElement(t)?t.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n}`):!1}}return e})();function $d(){Ai({variableName:Ln("scrollbar.width").name})}function jd(){Li({variableName:Ln("scrollbar.width").name})}var ro=class{element;listener;scrollableParents;constructor(i,t=()=>{}){this.element=i,this.listener=t}bindScrollListener(){this.scrollableParents=On.getScrollableParents(this.element);for(let i=0;i<this.scrollableParents.length;i++)this.scrollableParents[i].addEventListener("scroll",this.listener)}unbindScrollListener(){if(this.scrollableParents)for(let i=0;i<this.scrollableParents.length;i++)this.scrollableParents[i].removeEventListener("scroll",this.listener)}destroy(){this.unbindScrollListener(),this.element=null,this.listener=null,this.scrollableParents=null}};var so=(()=>{class e extends U{autofocus=!1;focused=!1;platformId=g(It);document=g(it);host=g(wt);onAfterContentChecked(){this.autofocus===!1?this.host.nativeElement.removeAttribute("autofocus"):this.host.nativeElement.setAttribute("autofocus",!0),this.focused||this.autoFocus()}onAfterViewChecked(){this.focused||this.autoFocus()}autoFocus(){_t(this.platformId)&&this.autofocus&&setTimeout(()=>{let t=On.getFocusableElements(this.host?.nativeElement);t.length===0&&this.host.nativeElement.focus(),t.length>0&&t[0].focus(),this.focused=!0})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275dir=R({type:e,selectors:[["","pAutoFocus",""]],inputs:{autofocus:[0,"pAutoFocus","autofocus"]},features:[N]})}return e})();var _=(()=>{class e{el;renderer;pBind=S(void 0);_attrs=x(void 0);attrs=k(()=>this._attrs()||this.pBind());styles=k(()=>this.attrs()?.style);classes=k(()=>gt(this.attrs()?.class));listeners=[];constructor(t,n){this.el=t,this.renderer=n,A(()=>{let a=this.attrs()||{},{style:o,class:r}=a,s=Mn(a,["style","class"]);for(let[l,d]of Object.entries(s))if(l.startsWith("on")&&typeof d=="function"){let u=l.slice(2).toLowerCase();if(!this.listeners.some(c=>c.eventName===u)){let c=this.renderer.listen(this.el.nativeElement,u,d);this.listeners.push({eventName:u,unlisten:c})}}else d==null?this.renderer.removeAttribute(this.el.nativeElement,l):(this.renderer.setAttribute(this.el.nativeElement,l,d.toString()),l in this.el.nativeElement&&(this.el.nativeElement[l]=d))})}ngOnDestroy(){this.clearListeners()}setAttrs(t){ne(this._attrs(),t)||this._attrs.set(t)}clearListeners(){this.listeners.forEach(({unlisten:t})=>t()),this.listeners=[]}static \u0275fac=function(n){return new(n||e)(Gt(wt),Gt(Ae))};static \u0275dir=R({type:e,selectors:[["","pBind",""]],hostVars:4,hostBindings:function(n,o){n&2&&(Jn(o.styles()),F(o.classes()))},inputs:{pBind:[1,"pBind"]}})}return e})(),ao=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=Z({type:e});static \u0275inj=Q({})}return e})();var lo=`
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`;var fs=`
    ${lo}

    /* For PrimeNG (directive)*/
    .p-overlay-badge {
        position: relative;
    }

    .p-overlay-badge > .p-badge {
        position: absolute;
        top: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
    }
`,hs={root:({instance:e})=>{let i=typeof e.value=="function"?e.value():e.value,t=typeof e.size=="function"?e.size():e.size,n=typeof e.badgeSize=="function"?e.badgeSize():e.badgeSize,o=typeof e.severity=="function"?e.severity():e.severity;return["p-badge p-component",{"p-badge-circle":bt(i)&&String(i).length===1,"p-badge-dot":Dt(i),"p-badge-sm":t==="small"||n==="small","p-badge-lg":t==="large"||n==="large","p-badge-xl":t==="xlarge"||n==="xlarge","p-badge-info":o==="info","p-badge-success":o==="success","p-badge-warn":o==="warn","p-badge-danger":o==="danger","p-badge-secondary":o==="secondary","p-badge-contrast":o==="contrast"}]}},uo=(()=>{class e extends M{name="badge";style=fs;classes=hs;static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})();var co=new $("BADGE_INSTANCE");var Nn=(()=>{class e extends U{componentName="Badge";$pcBadge=g(co,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(_,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass=S();badgeSize=S();size=S();severity=S();value=S();badgeDisabled=S(!1,{transform:T});_componentStyle=g(uo);get dataP(){return this.cn({circle:this.value()!=null&&String(this.value()).length===1,empty:this.value()==null,disabled:this.badgeDisabled(),[this.severity()]:this.severity(),[this.size()]:this.size()})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275cmp=H({type:e,selectors:[["p-badge"]],hostVars:5,hostBindings:function(n,o){n&2&&(q("data-p",o.dataP),F(o.cn(o.cx("root"),o.styleClass())),_e("display",o.badgeDisabled()?"none":null))},inputs:{styleClass:[1,"styleClass"],badgeSize:[1,"badgeSize"],size:[1,"size"],severity:[1,"severity"],value:[1,"value"],badgeDisabled:[1,"badgeDisabled"]},features:[W([uo,{provide:co,useExisting:e},{provide:rt,useExisting:e}]),st([_]),N],decls:1,vars:1,template:function(n,o){n&1&&ke(0),n&2&&Pe(o.value())},dependencies:[ft,Mt,ao],encapsulation:2,changeDetection:0})}return e})(),po=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=Z({type:e});static \u0275inj=Q({imports:[Nn,Mt,Mt]})}return e})();var ms=["*"],bs={root:"p-fluid"},fo=(()=>{class e extends M{name="fluid";classes=bs;static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})();var ho=new $("FLUID_INSTANCE"),kn=(()=>{class e extends U{componentName="Fluid";$pcFluid=g(ho,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(_,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}_componentStyle=g(fo);static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275cmp=H({type:e,selectors:[["p-fluid"]],hostVars:2,hostBindings:function(n,o){n&2&&F(o.cx("root"))},features:[W([fo,{provide:ho,useExisting:e},{provide:rt,useExisting:e}]),st([_]),N],ngContentSelectors:ms,decls:1,vars:0,template:function(n,o){n&1&&(at(),lt(0))},dependencies:[ft],encapsulation:2,changeDetection:0})}return e})();var ys=["*"],vs=`
.p-icon {
    display: inline-block;
    vertical-align: baseline;
    flex-shrink: 0;
}

.p-icon-spin {
    -webkit-animation: p-icon-spin 2s infinite linear;
    animation: p-icon-spin 2s infinite linear;
}

@-webkit-keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`,go=(()=>{class e extends M{name="baseicon";css=vs;static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var mo=(()=>{class e extends U{spin=!1;_componentStyle=g(go);getClassNames(){return gt("p-icon",{"p-icon-spin":this.spin})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275cmp=H({type:e,selectors:[["ng-component"]],hostAttrs:["width","14","height","14","viewBox","0 0 14 14","fill","none","xmlns","http://www.w3.org/2000/svg"],hostVars:2,hostBindings:function(n,o){n&2&&F(o.getClassNames())},inputs:{spin:[2,"spin","spin",T]},features:[W([go]),N],ngContentSelectors:ys,decls:1,vars:0,template:function(n,o){n&1&&(at(),lt(0))},encapsulation:2,changeDetection:0})}return e})();var Ss=["data-p-icon","spinner"],bo=(()=>{class e extends mo{pathId;onInit(){this.pathId="url(#"+re()+")"}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275cmp=H({type:e,selectors:[["","data-p-icon","spinner"]],features:[N],attrs:Ss,decls:5,vars:2,consts:[["d","M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z","fill","currentColor"],[3,"id"],["width","14","height","14","fill","white"]],template:function(n,o){n&1&&(Te(),rn(0,"g"),Yt(1,"path",0),sn(),rn(2,"defs")(3,"clipPath",1),Yt(4,"rect",2),sn()()),n&2&&(q("clip-path",o.pathId),j(3),qn("id",o.pathId))},encapsulation:2})}return e})();var yo=`
    .p-ink {
        display: block;
        position: absolute;
        background: dt('ripple.background');
        border-radius: 100%;
        transform: scale(0);
        pointer-events: none;
    }

    .p-ink-active {
        animation: ripple 0.4s linear;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`;var Cs=`
    ${yo}

    /* For PrimeNG */
    .p-ripple {
        overflow: hidden;
        position: relative;
    }

    .p-ripple-disabled .p-ink {
        display: none !important;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`,ws={root:"p-ink"},vo=(()=>{class e extends M{name="ripple";style=Cs;classes=ws;static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})();var So=(()=>{class e extends U{componentName="Ripple";zone=g(Wn);_componentStyle=g(vo);animationListener;mouseDownListener;timeout;constructor(){super(),A(()=>{_t(this.platformId)&&(this.config.ripple()?this.zone.runOutsideAngular(()=>{this.create(),this.mouseDownListener=this.renderer.listen(this.el.nativeElement,"mousedown",this.onMouseDown.bind(this))}):this.remove())})}onAfterViewInit(){}onMouseDown(t){let n=this.getInk();if(!n||this.document.defaultView?.getComputedStyle(n,null).display==="none")return;if(!this.$unstyled()&&yt(n,"p-ink-active"),n.setAttribute("data-p-ink-active","false"),!vn(n)&&!Cn(n)){let a=Math.max(_i(this.el.nativeElement),Sn(this.el.nativeElement));n.style.height=a+"px",n.style.width=a+"px"}let o=ki(this.el.nativeElement),r=t.pageX-o.left+this.document.body.scrollTop-Cn(n)/2,s=t.pageY-o.top+this.document.body.scrollLeft-vn(n)/2;this.renderer.setStyle(n,"top",s+"px"),this.renderer.setStyle(n,"left",r+"px"),!this.$unstyled()&&At(n,"p-ink-active"),n.setAttribute("data-p-ink-active","true"),this.timeout=setTimeout(()=>{let a=this.getInk();a&&(!this.$unstyled()&&yt(a,"p-ink-active"),a.setAttribute("data-p-ink-active","false"))},401)}getInk(){let t=this.el.nativeElement.children;for(let n=0;n<t.length;n++)if(typeof t[n].className=="string"&&t[n].className.indexOf("p-ink")!==-1)return t[n];return null}resetInk(){let t=this.getInk();t&&(!this.$unstyled()&&yt(t,"p-ink-active"),t.setAttribute("data-p-ink-active","false"))}onAnimationEnd(t){this.timeout&&clearTimeout(this.timeout),!this.$unstyled()&&yt(t.currentTarget,"p-ink-active"),t.currentTarget.setAttribute("data-p-ink-active","false")}create(){let t=this.renderer.createElement("span");this.renderer.addClass(t,"p-ink"),this.renderer.appendChild(this.el.nativeElement,t),this.renderer.setAttribute(t,"data-p-ink","true"),this.renderer.setAttribute(t,"data-p-ink-active","false"),this.renderer.setAttribute(t,"aria-hidden","true"),this.renderer.setAttribute(t,"role","presentation"),this.animationListener||(this.animationListener=this.renderer.listen(t,"animationend",this.onAnimationEnd.bind(this)))}remove(){let t=this.getInk();t&&(this.mouseDownListener&&this.mouseDownListener(),this.animationListener&&this.animationListener(),this.mouseDownListener=null,this.animationListener=null,Pi(t))}onDestroy(){this.config&&this.config.ripple()&&this.remove()}static \u0275fac=function(n){return new(n||e)};static \u0275dir=R({type:e,selectors:[["","pRipple",""]],hostAttrs:[1,"p-ripple"],features:[W([vo]),N]})}return e})();var Co=`
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: "\xA0";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;var Es=["content"],Ts=["loadingicon"],xs=["icon"],As=["*"],Io=(e,i)=>({class:e,pt:i});function Ls(e,i){e&1&&Gn(0)}function Is(e,i){if(e&1&&qt(0,"span",7),e&2){let t=J(3);F(t.cn(t.cx("loadingIcon"),"pi-spin",t.loadingIcon||(t.buttonProps==null?null:t.buttonProps.loadingIcon))),L("pBind",t.ptm("loadingIcon")),q("aria-hidden",!0)}}function Os(e,i){if(e&1&&(Te(),qt(0,"svg",8)),e&2){let t=J(3);F(t.cn(t.cx("loadingIcon"),t.cx("spinnerIcon"))),L("pBind",t.ptm("loadingIcon"))("spin",!0),q("aria-hidden",!0)}}function _s(e,i){if(e&1&&(Ie(0),Et(1,Is,1,4,"span",3)(2,Os,1,5,"svg",6),Oe()),e&2){let t=J(2);j(),L("ngIf",t.loadingIcon||(t.buttonProps==null?null:t.buttonProps.loadingIcon)),j(),L("ngIf",!(t.loadingIcon||t.buttonProps!=null&&t.buttonProps.loadingIcon))}}function Ns(e,i){}function ks(e,i){if(e&1&&Et(0,Ns,0,0,"ng-template",9),e&2){let t=J(2);L("ngIf",t.loadingIconTemplate||t._loadingIconTemplate)}}function Ps(e,i){if(e&1&&(Ie(0),Et(1,_s,3,2,"ng-container",2)(2,ks,1,1,null,5),Oe()),e&2){let t=J();j(),L("ngIf",!t.loadingIconTemplate&&!t._loadingIconTemplate),j(),L("ngTemplateOutlet",t.loadingIconTemplate||t._loadingIconTemplate)("ngTemplateOutletContext",an(3,Io,t.cx("loadingIcon"),t.ptm("loadingIcon")))}}function Ds(e,i){if(e&1&&qt(0,"span",7),e&2){let t=J(2);F(t.cn(t.cx("icon"),t.icon||(t.buttonProps==null?null:t.buttonProps.icon))),L("pBind",t.ptm("icon")),q("data-p",t.dataIconP)}}function Rs(e,i){}function Fs(e,i){if(e&1&&Et(0,Rs,0,0,"ng-template",9),e&2){let t=J(2);L("ngIf",!t.icon&&(t.iconTemplate||t._iconTemplate))}}function Ms(e,i){if(e&1&&(Ie(0),Et(1,Ds,1,4,"span",3)(2,Fs,1,1,null,5),Oe()),e&2){let t=J();j(),L("ngIf",(t.icon||(t.buttonProps==null?null:t.buttonProps.icon))&&!t.iconTemplate&&!t._iconTemplate),j(),L("ngTemplateOutlet",t.iconTemplate||t._iconTemplate)("ngTemplateOutletContext",an(3,Io,t.cx("icon"),t.ptm("icon")))}}function Bs(e,i){if(e&1&&(nn(0,"span",7),ke(1),on()),e&2){let t=J();F(t.cx("label")),L("pBind",t.ptm("label")),q("aria-hidden",(t.icon||(t.buttonProps==null?null:t.buttonProps.icon))&&!(t.label||t.buttonProps!=null&&t.buttonProps.label))("data-p",t.dataLabelP),j(),Pe(t.label||(t.buttonProps==null?null:t.buttonProps.label))}}function $s(e,i){if(e&1&&qt(0,"p-badge",10),e&2){let t=J();L("value",t.badge||(t.buttonProps==null?null:t.buttonProps.badge))("severity",t.badgeSeverity||(t.buttonProps==null?null:t.buttonProps.badgeSeverity))("pt",t.ptm("pcBadge"))("unstyled",t.unstyled())}}var js={root:({instance:e})=>["p-button p-component",{"p-button-icon-only":e.hasIcon&&!e.label&&!e.buttonProps?.label&&!e.badge,"p-button-vertical":(e.iconPos==="top"||e.iconPos==="bottom")&&e.label,"p-button-loading":e.loading||e.buttonProps?.loading,"p-button-link":e.link||e.buttonProps?.link,[`p-button-${e.severity||e.buttonProps?.severity}`]:e.severity||e.buttonProps?.severity,"p-button-raised":e.raised||e.buttonProps?.raised,"p-button-rounded":e.rounded||e.buttonProps?.rounded,"p-button-text":e.text||e.variant==="text"||e.buttonProps?.text||e.buttonProps?.variant==="text","p-button-outlined":e.outlined||e.variant==="outlined"||e.buttonProps?.outlined||e.buttonProps?.variant==="outlined","p-button-sm":e.size==="small"||e.buttonProps?.size==="small","p-button-lg":e.size==="large"||e.buttonProps?.size==="large","p-button-plain":e.plain||e.buttonProps?.plain,"p-button-fluid":e.hasFluid}],loadingIcon:"p-button-loading-icon",icon:({instance:e})=>["p-button-icon",{[`p-button-icon-${e.iconPos||e.buttonProps?.iconPos}`]:e.label||e.buttonProps?.label,"p-button-icon-left":(e.iconPos==="left"||e.buttonProps?.iconPos==="left")&&e.label||e.buttonProps?.label,"p-button-icon-right":(e.iconPos==="right"||e.buttonProps?.iconPos==="right")&&e.label||e.buttonProps?.label,"p-button-icon-top":(e.iconPos==="top"||e.buttonProps?.iconPos==="top")&&e.label||e.buttonProps?.label,"p-button-icon-bottom":(e.iconPos==="bottom"||e.buttonProps?.iconPos==="bottom")&&e.label||e.buttonProps?.label},e.icon,e.buttonProps?.icon],spinnerIcon:({instance:e})=>Object.entries(e.cx("icon")).filter(([,i])=>!!i).reduce((i,[t])=>i+` ${t}`,"p-button-loading-icon"),label:"p-button-label"},Ht=(()=>{class e extends M{name="button";style=Co;classes=js;static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275prov=y({token:e,factory:e.\u0275fac})}return e})();var wo=new $("BUTTON_INSTANCE"),Eo=new $("BUTTON_DIRECTIVE_INSTANCE"),To=new $("BUTTON_LABEL_INSTANCE"),xo=new $("BUTTON_ICON_INSTANCE"),St={button:"p-button",component:"p-component",iconOnly:"p-button-icon-only",disabled:"p-disabled",loading:"p-button-loading",labelOnly:"p-button-loading-label-only"},Ao=(()=>{class e extends U{componentName="ButtonLabel";ptButtonLabel=S();pButtonLabelPT=S();pButtonLabelUnstyled=S();$pcButtonLabel=g(To,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(_,{self:!0});constructor(){super(),A(()=>{let t=this.ptButtonLabel()||this.pButtonLabelPT();t&&this.directivePT.set(t)}),A(()=>{this.pButtonLabelUnstyled()&&this.directiveUnstyled.set(this.pButtonLabelUnstyled())})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}static \u0275fac=function(n){return new(n||e)};static \u0275dir=R({type:e,selectors:[["","pButtonLabel",""]],hostVars:2,hostBindings:function(n,o){n&2&&Ne("p-button-label",!o.$unstyled()&&!0)},inputs:{ptButtonLabel:[1,"ptButtonLabel"],pButtonLabelPT:[1,"pButtonLabelPT"],pButtonLabelUnstyled:[1,"pButtonLabelUnstyled"]},features:[W([Ht,{provide:To,useExisting:e},{provide:rt,useExisting:e}]),st([_]),N]})}return e})(),Lo=(()=>{class e extends U{componentName="ButtonIcon";ptButtonIcon=S();pButtonIconPT=S();pButtonUnstyled=S();$pcButtonIcon=g(xo,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(_,{self:!0});constructor(){super(),A(()=>{let t=this.ptButtonIcon()||this.pButtonIconPT();t&&this.directivePT.set(t)}),A(()=>{this.pButtonUnstyled()&&this.directiveUnstyled.set(this.pButtonUnstyled())})}onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}static \u0275fac=function(n){return new(n||e)};static \u0275dir=R({type:e,selectors:[["","pButtonIcon",""]],hostVars:2,hostBindings:function(n,o){n&2&&Ne("p-button-icon",!o.$unstyled()&&!0)},inputs:{ptButtonIcon:[1,"ptButtonIcon"],pButtonIconPT:[1,"pButtonIconPT"],pButtonUnstyled:[1,"pButtonUnstyled"]},features:[W([Ht,{provide:xo,useExisting:e},{provide:rt,useExisting:e}]),st([_]),N]})}return e})(),Tp=(()=>{class e extends U{componentName="Button";$pcButtonDirective=g(Eo,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(_,{self:!0});_componentStyle=g(Ht);ptButtonDirective=S();pButtonPT=S();pButtonUnstyled=S();hostName="";onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("root"))}constructor(){super(),A(()=>{let t=this.ptButtonDirective()||this.pButtonPT();t&&this.directivePT.set(t)}),A(()=>{this.pButtonUnstyled()&&this.directiveUnstyled.set(this.pButtonUnstyled())}),A(()=>{let t=this.$unstyled();this.initialized&&t&&this.setStyleClass()})}text=!1;plain=!1;raised=!1;size;outlined=!1;rounded=!1;iconPos="left";loadingIcon;fluid=S(void 0,{transform:T});iconSignal=ln(Lo);labelSignal=ln(Ao);isIconOnly=k(()=>!!(!this.labelSignal()&&this.iconSignal()));_label;_icon;_loading=!1;_severity;_buttonProps;initialized;get htmlElement(){return this.el.nativeElement}_internalClasses=Object.values(St);pcFluid=g(kn,{optional:!0,host:!0,skipSelf:!0});isTextButton=k(()=>!!(!this.iconSignal()&&this.labelSignal()&&this.text));get label(){return this._label}set label(t){this._label=t,this.initialized&&(this.updateLabel(),this.updateIcon(),this.setStyleClass())}get icon(){return this._icon}set icon(t){this._icon=t,this.initialized&&(this.updateIcon(),this.setStyleClass())}get loading(){return this._loading}set loading(t){this._loading=t,this.initialized&&(this.updateIcon(),this.setStyleClass())}get buttonProps(){return this._buttonProps}set buttonProps(t){this._buttonProps=t,t&&typeof t=="object"&&Object.entries(t).forEach(([n,o])=>this[`_${n}`]!==o&&(this[`_${n}`]=o))}get severity(){return this._severity}set severity(t){this._severity=t,this.initialized&&this.setStyleClass()}spinnerIcon=`<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" class="p-icon-spin">
        <g clip-path="url(#clip0_417_21408)">
            <path
                d="M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z"
                fill="currentColor"
            />
        </g>
        <defs>
            <clipPath id="clip0_417_21408">
                <rect width="14" height="14" fill="white" />
            </clipPath>
        </defs>
    </svg>`;onAfterViewInit(){!this.$unstyled()&&At(this.htmlElement,this.getStyleClass().join(" ")),_t(this.platformId)&&(this.createIcon(),this.createLabel(),this.initialized=!0)}getStyleClass(){let t=[St.button,St.component];return this.icon&&!this.label&&Dt(this.htmlElement.textContent)&&t.push(St.iconOnly),this.loading&&(t.push(St.disabled,St.loading),!this.icon&&this.label&&t.push(St.labelOnly),this.icon&&!this.label&&!Dt(this.htmlElement.textContent)&&t.push(St.iconOnly)),this.text&&t.push("p-button-text"),this.severity&&t.push(`p-button-${this.severity}`),this.plain&&t.push("p-button-plain"),this.raised&&t.push("p-button-raised"),this.size&&t.push(`p-button-${this.size}`),this.outlined&&t.push("p-button-outlined"),this.rounded&&t.push("p-button-rounded"),this.size==="small"&&t.push("p-button-sm"),this.size==="large"&&t.push("p-button-lg"),this.hasFluid&&t.push("p-button-fluid"),this.$unstyled()?[]:t}get hasFluid(){return this.fluid()??!!this.pcFluid}setStyleClass(){let t=this.getStyleClass();this.removeExistingSeverityClass(),this.htmlElement.classList.remove(...this._internalClasses),this.htmlElement.classList.add(...t)}removeExistingSeverityClass(){let t=["success","info","warn","danger","help","primary","secondary","contrast"],n=this.htmlElement.classList.value.split(" ").find(o=>t.some(r=>o===`p-button-${r}`));n&&this.htmlElement.classList.remove(n)}createLabel(){if(!Ft(this.htmlElement,'[data-pc-section="buttonlabel"]')&&this.label){let n=Ke("span",{class:this.cx("label"),"p-bind":this.ptm("buttonlabel"),"aria-hidden":this.icon&&!this.label?"true":null});n.appendChild(this.document.createTextNode(this.label)),this.htmlElement.appendChild(n)}}createIcon(){if(!Ft(this.htmlElement,'[data-pc-section="buttonicon"]')&&(this.icon||this.loading)){let n=this.label&&!this.$unstyled()?"p-button-icon-"+this.iconPos:null,o=!this.$unstyled()&&this.getIconClass(),r=Ke("span",{class:this.cn(this.cx("icon"),n,o),"aria-hidden":"true","p-bind":this.ptm("buttonicon")});!this.loadingIcon&&this.loading&&(r.innerHTML=this.spinnerIcon),this.htmlElement.insertBefore(r,this.htmlElement.firstChild)}}updateLabel(){let t=Ft(this.htmlElement,'[data-pc-section="buttonlabel"]');if(!this.label){t&&this.htmlElement.removeChild(t);return}t?t.textContent=this.label:this.createLabel()}updateIcon(){let t=Ft(this.htmlElement,'[data-pc-section="buttonicon"]'),n=Ft(this.htmlElement,'[data-pc-section="buttonlabel"]');this.loading&&!this.loadingIcon&&t?t.innerHTML=this.spinnerIcon:t?.innerHTML&&(t.innerHTML=""),t&&!this.$unstyled()?this.iconPos?t.className="p-button-icon "+(n?"p-button-icon-"+this.iconPos:"")+" "+this.getIconClass():t.className="p-button-icon "+this.getIconClass():this.createIcon()}getIconClass(){return this.loading?"p-button-loading-icon "+(this.loadingIcon?this.loadingIcon:"p-icon"):this.icon||"p-hidden"}onDestroy(){this.initialized=!1}static \u0275fac=function(n){return new(n||e)};static \u0275dir=R({type:e,selectors:[["","pButton",""]],contentQueries:function(n,o,r){n&1&&Qn(r,o.iconSignal,Lo,5)(r,o.labelSignal,Ao,5),n&2&&Zn(2)},hostVars:4,hostBindings:function(n,o){n&2&&Ne("p-button-icon-only",!o.$unstyled()&&o.isIconOnly())("p-button-text",!o.$unstyled()&&o.isTextButton())},inputs:{ptButtonDirective:[1,"ptButtonDirective"],pButtonPT:[1,"pButtonPT"],pButtonUnstyled:[1,"pButtonUnstyled"],hostName:"hostName",text:[2,"text","text",T],plain:[2,"plain","plain",T],raised:[2,"raised","raised",T],size:"size",outlined:[2,"outlined","outlined",T],rounded:[2,"rounded","rounded",T],iconPos:"iconPos",loadingIcon:"loadingIcon",fluid:[1,"fluid"],label:"label",icon:"icon",loading:"loading",buttonProps:"buttonProps",severity:"severity"},features:[W([Ht,{provide:Eo,useExisting:e},{provide:rt,useExisting:e}]),st([_]),N]})}return e})(),xp=(()=>{class e extends U{componentName="Button";hostName="";$pcButton=g(wo,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=g(_,{self:!0});_componentStyle=g(Ht);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("host"))}type="button";badge;disabled;raised=!1;rounded=!1;text=!1;plain=!1;outlined=!1;link=!1;tabindex;size;variant;style;styleClass;badgeClass;badgeSeverity="secondary";ariaLabel;autofocus;iconPos="left";icon;label;loading=!1;loadingIcon;severity;buttonProps;fluid=S(void 0,{transform:T});onClick=new xe;onFocus=new xe;onBlur=new xe;contentTemplate;loadingIconTemplate;iconTemplate;templates;pcFluid=g(kn,{optional:!0,host:!0,skipSelf:!0});get hasFluid(){return this.fluid()??!!this.pcFluid}get hasIcon(){return this.icon||this.buttonProps?.icon||this.iconTemplate||this._iconTemplate||this.loadingIcon||this.loadingIconTemplate||this._loadingIconTemplate}_contentTemplate;_iconTemplate;_loadingIconTemplate;onAfterContentInit(){this.templates?.forEach(t=>{switch(t.getType()){case"content":this._contentTemplate=t.template;break;case"icon":this._iconTemplate=t.template;break;case"loadingicon":this._loadingIconTemplate=t.template;break;default:this._contentTemplate=t.template;break}})}get dataP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge,loading:this.loading,fluid:this.hasFluid,rounded:this.rounded,raised:this.raised,outlined:this.outlined||this.variant==="outlined",text:this.text||this.variant==="text",link:this.link,vertical:(this.iconPos==="top"||this.iconPos==="bottom")&&this.label})}get dataIconP(){return this.cn({[this.iconPos]:this.iconPos,[this.size]:this.size})}get dataLabelP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=w(e)))(o||e)}})();static \u0275cmp=H({type:e,selectors:[["p-button"]],contentQueries:function(n,o,r){if(n&1&&Xn(r,Es,5)(r,Ts,5)(r,xs,5)(r,ji,4),n&2){let s;Xt(s=Qt())&&(o.contentTemplate=s.first),Xt(s=Qt())&&(o.loadingIconTemplate=s.first),Xt(s=Qt())&&(o.iconTemplate=s.first),Xt(s=Qt())&&(o.templates=s)}},inputs:{hostName:"hostName",type:"type",badge:"badge",disabled:[2,"disabled","disabled",T],raised:[2,"raised","raised",T],rounded:[2,"rounded","rounded",T],text:[2,"text","text",T],plain:[2,"plain","plain",T],outlined:[2,"outlined","outlined",T],link:[2,"link","link",T],tabindex:[2,"tabindex","tabindex",ti],size:"size",variant:"variant",style:"style",styleClass:"styleClass",badgeClass:"badgeClass",badgeSeverity:"badgeSeverity",ariaLabel:"ariaLabel",autofocus:[2,"autofocus","autofocus",T],iconPos:"iconPos",icon:"icon",label:"label",loading:[2,"loading","loading",T],loadingIcon:"loadingIcon",severity:"severity",buttonProps:"buttonProps",fluid:[1,"fluid"]},outputs:{onClick:"onClick",onFocus:"onFocus",onBlur:"onBlur"},features:[W([Ht,{provide:wo,useExisting:e},{provide:rt,useExisting:e}]),st([_]),N],ngContentSelectors:As,decls:7,vars:17,consts:[["pRipple","",3,"click","focus","blur","ngStyle","disabled","pAutoFocus","pBind"],[4,"ngTemplateOutlet"],[4,"ngIf"],[3,"class","pBind",4,"ngIf"],[3,"value","severity","pt","unstyled",4,"ngIf"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],["data-p-icon","spinner",3,"class","pBind","spin",4,"ngIf"],[3,"pBind"],["data-p-icon","spinner",3,"pBind","spin"],[3,"ngIf"],[3,"value","severity","pt","unstyled"]],template:function(n,o){n&1&&(at(),nn(0,"button",0),Yn("click",function(s){return o.onClick.emit(s)})("focus",function(s){return o.onFocus.emit(s)})("blur",function(s){return o.onBlur.emit(s)}),lt(1),Et(2,Ls,1,0,"ng-container",1)(3,Ps,3,6,"ng-container",2)(4,Ms,3,6,"ng-container",2)(5,Bs,2,6,"span",3)(6,$s,1,4,"p-badge",4),on()),n&2&&(F(o.cn(o.cx("root"),o.styleClass,o.buttonProps==null?null:o.buttonProps.styleClass)),L("ngStyle",o.style||(o.buttonProps==null?null:o.buttonProps.style))("disabled",o.disabled||o.loading||(o.buttonProps==null?null:o.buttonProps.disabled))("pAutoFocus",o.autofocus||(o.buttonProps==null?null:o.buttonProps.autofocus))("pBind",o.ptm("root")),q("type",o.type||(o.buttonProps==null?null:o.buttonProps.type))("aria-label",o.ariaLabel||(o.buttonProps==null?null:o.buttonProps.ariaLabel))("tabindex",o.tabindex||(o.buttonProps==null?null:o.buttonProps.tabindex))("data-p",o.dataP)("data-p-disabled",o.disabled||o.loading||(o.buttonProps==null?null:o.buttonProps.disabled))("data-p-severity",o.severity||(o.buttonProps==null?null:o.buttonProps.severity)),j(2),L("ngTemplateOutlet",o.contentTemplate||o._contentTemplate),j(),L("ngIf",o.loading||(o.buttonProps==null?null:o.buttonProps.loading)),j(),L("ngIf",!(o.loading||o.buttonProps!=null&&o.buttonProps.loading)),j(),L("ngIf",!o.contentTemplate&&!o._contentTemplate&&(o.label||(o.buttonProps==null?null:o.buttonProps.label))),j(),L("ngIf",!o.contentTemplate&&!o._contentTemplate&&(o.badge||(o.buttonProps==null?null:o.buttonProps.badge))))},dependencies:[ft,ei,ii,ni,So,so,bo,po,Nn,Mt,_],encapsulation:2,changeDetection:0})}return e})();var Hs={overview:"pi-home",archive:"pi-inbox",playlists:"pi-list",settings:"pi-cog",video:"pi-video",add:"pi-plus",delete:"pi-trash",back:"pi-arrow-left",search:"pi-search",filter:"pi-filter","filter-off":"pi-filter-slash",refresh:"pi-refresh",sync:"pi-sync",check:"pi-check",minus:"pi-minus",select:"pi-check-square",done:"pi-check-circle",clock:"pi-clock",calendar:"pi-calendar",info:"pi-info-circle",warning:"pi-exclamation-triangle",external:"pi-external-link",export:"pi-file-export",file:"pi-file",folder:"pi-folder-open",close:"pi-times",key:"pi-key",ai:"pi-sparkles",edit:"pi-pencil",transcript:"pi-align-left",summary:"pi-book",tag:"pi-tag",download:"pi-download",share:"pi-share-alt",sun:"pi-sun",moon:"pi-moon",auto:"pi-desktop","chevron-right":"pi-chevron-right","chevron-down":"pi-chevron-down",more:"pi-ellipsis-v",pause:"pi-pause",play:"pi-play",up:"pi-arrow-up",down:"pi-arrow-down",show:"pi-eye",hide:"pi-eye-slash",undo:"pi-undo"};function Ws(e){return`pi ${Hs[e]}`}var Oo=class e{name=S.required();size=S(null);label=S("");classes=k(()=>Ws(this.name()));static \u0275fac=function(t){return new(t||e)};static \u0275cmp=H({type:e,selectors:[["app-icon"]],hostAttrs:[1,"inline-flex","items-center","justify-center","leading-none"],hostVars:3,hostBindings:function(t,n){t&2&&q("role",n.label()?"img":null)("aria-label",n.label()||null)("aria-hidden",n.label()?null:"true")},inputs:{name:[1,"name"],size:[1,"size"],label:[1,"label"]},decls:1,vars:4,template:function(t,n){t&1&&Yt(0,"i"),t&2&&(F(n.classes()),_e("font-size",n.size()))},encapsulation:2,changeDetection:0})};export{kt as a,xt as b,Qs as c,Zs as d,Be as e,Aa as f,Ia as g,Oa as h,sa as i,aa as j,la as k,ua as l,da as m,ca as n,pa as o,fa as p,ha as q,ga as r,ma as s,ba as t,ya as u,Na as v,fn as w,ka as x,Da as y,Ra as z,Sa as A,Ca as B,pr as C,wa as D,Ea as E,Ta as F,Ma as G,Ba as H,ja as I,Wa as J,za as K,Ka as L,qa as M,Qa as N,Za as O,Sr as P,gi as Q,el as R,nl as S,il as T,mi as U,ll as V,ul as W,dl as X,fl as Y,Yl as Z,Xl as _,Ql as $,Zl as aa,Jl as ba,tu as ca,gn as da,$e as ea,vi as fa,je as ga,Tr as ha,Si as ia,Dt as ja,Pr as ka,bt as la,He as ma,ne as na,ou as oa,ru as pa,Ti as qa,su as ra,xi as sa,At as ta,yt as ua,Oi as va,Fr as wa,Mr as xa,lu as ya,uu as za,_i as Aa,du as Ba,Hr as Ca,pu as Da,Ke as Ea,fu as Fa,Wr as Ga,Ft as Ha,hu as Ia,Ni as Ja,gu as Ka,vn as La,mu as Ma,Sn as Na,bu as Oa,Cn as Pa,yu as Qa,vu as Ra,Su as Sa,Cu as Ta,wu as Ua,Di as Va,re as Wa,Ou as Xa,_u as Ya,Nu as Za,ku as _a,Pu as $a,ji as ab,Mt as bb,Du as cb,Fu as db,$u as eb,ju as fb,Hu as gb,Wu as hb,Vu as ib,qu as jb,M as kb,In as lb,Ed as mb,rt as nb,U as ob,On as pb,$d as qb,jd as rb,ro as sb,so as tb,_ as ub,ao as vb,Nn as wb,po as xb,kn as yb,mo as zb,bo as Ab,So as Bb,Tp as Cb,xp as Db,Oo as Eb};
