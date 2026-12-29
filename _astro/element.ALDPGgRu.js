import{A as ae,B as at,C as ur,E as li,F as i,H as a,I as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,U as m,V as h,W as g,_,a as v,c as y,d as b,f as x,g as S,h as ee,j as C,k as te,l as w,m as ne,n as T,o as re,p as ie,r as E,s as e,t as D,v as oe,w as se,x as ce,y as le,z as ue}from"./dist.CipD7c5d.js";var de,O,et,tt,nt,rt,it,t,ot,st,ct,lt,ut,dt,en,tn={},nn=[],rn=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,an=Array.isArray;function on(e,t){for(var n in t)e[n]=t[n];return e}function sn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function k(e,t,n){var r,i,a,o={};for(a in t)a==`key`?r=t[a]:a==`ref`?i=t[a]:o[a]=t[a];if(arguments.length>2&&(o.children=arguments.length>3?de.call(arguments,2):n),typeof e==`function`&&e.defaultProps!=null)for(a in e.defaultProps)o[a]===void 0&&(o[a]=e.defaultProps[a]);return cn(e,o,r,i,null)}function cn(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++et,__i:-1,__u:0};return i==null&&O.vnode!=null&&O.vnode(a),a}function A(e){return e.children}function ln(e,t){this.props=e,this.context=t}function un(e,t){if(t==null)return e.__?un(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type==`function`?un(e):null}function dn(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,r=[],i=[],a=on({},t);a.__v=t.__v+1,O.vnode&&O.vnode(a),dr(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,r,n??un(t),!!(32&t.__u),i),a.__v=t.__v,a.__.__k[a.__i]=a,ti(r,a,i),t.__e=t.__=null,a.__e!=n&&er(a)}}function er(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),er(e)}function tr(e){(!e.__d&&(e.__d=!0)&&tt.push(e)&&!nr.__r++||nt!=O.debounceRendering)&&((nt=O.debounceRendering)||rt)(nr)}function nr(){try{for(var e,t=1;tt.length;)tt.length>t&&tt.sort(it),e=tt.shift(),t=tt.length,dn(e)}finally{tt.length=nr.__r=0}}function rr(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,h,g,_=r&&r.__k||nn,v=t.length;for(c=ir(n,t,_,c,v),d=0;d<v;d++)(p=n.__k[d])!=null&&(f=p.__i!=-1&&_[p.__i]||tn,p.__i=d,g=dr(e,p,f,i,a,o,s,c,l,u),m=p.__e,p.ref&&f.ref!=p.ref&&(f.ref&&ii(f.ref,null,p),u.push(p.ref,p.__c||m,p)),h==null&&m!=null&&(h=m),4&p.__u?(c=ar(p,c,e),f.__e&&(f.__e=null)):typeof p.type==`function`&&g!==void 0?c=g:m&&(c=m.nextSibling),p.__u&=-7);return n.__e=h,c}function ir(e,t,n,r,i){var a,o,s,c,l,u=n.length,d=u,f=0;for(e.__k=Array(i),a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o==`string`||typeof o==`number`||typeof o==`bigint`||o.constructor==String?o=e.__k[a]=cn(null,o,null,null,null):an(o)?o=e.__k[a]=cn(A,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=e.__k[a]=cn(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):e.__k[a]=o,c=a+f,o.__=e,o.__b=e.__b+1,s=null,(l=o.__i=sr(o,n,c,d))!=-1&&(d--,(s=n[l])&&(s.__u|=2)),s==null||s.__v==null?(l==-1&&(i>u?f--:i<u&&f++),typeof o.type!=`function`&&(o.__u|=4)):l!=c&&(l==c-1?f--:l==c+1?f++:(l>c?f--:f++,o.__u|=4))):e.__k[a]=null;if(d)for(a=0;a<u;a++)(s=n[a])!=null&&!(2&s.__u)&&(s.__e==r&&(r=un(s)),ai(s,s));return r}function ar(e,t,n){var r,i;if(typeof e.type==`function`){for(r=e.__k,i=0;r&&i<r.length;i++)r[i]&&(r[i].__=e,t=ar(r[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=un(e)),t=n.insertBefore(e.__e,t||null));do t&&=t.nextSibling;while(t!=null&&t.nodeType==8);return t}function or(e,t){return t||=[],e==null||typeof e==`boolean`||(an(e)?e.some(function(e){or(e,t)}):t.push(e)),t}function sr(e,t,n,r){var i,a,o,s=e.key,c=e.type,l=t[n],u=l!=null&&!(2&l.__u);if(l===null&&s==null||u&&s==l.key&&c==l.type)return n;if(r>+!!u){for(i=n-1,a=n+1;i>=0||a<t.length;)if((l=t[o=i>=0?i--:a++])!=null&&!(2&l.__u)&&s==l.key&&c==l.type)return o}return-1}function cr(e,t,n){t[0]==`-`?e.setProperty(t,n??``):e[t]=n==null?``:typeof n!=`number`||rn.test(t)?n:n+`px`}function lr(e,t,n,r,i){var a,o;e:if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||cr(e.style,t,``);if(n)for(t in n)r&&n[t]==r[t]||cr(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)a=t!=(t=t.replace(ct,`$1`)),o=t.toLowerCase(),t=o in e||t==`onFocusOut`||t==`onFocusIn`?o.slice(2):t.slice(2),e.l||={},e.l[t+a]=n,n?r?n[st]=r[st]:(n[st]=lt,e.addEventListener(t,a?dt:ut,a)):e.removeEventListener(t,a?dt:ut,a);else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;break e}catch{}typeof n==`function`||(n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n))}}function n(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[ot]==null)t[ot]=lt++;else if(t[ot]<n[st])return;return n(O.event?O.event(t):t)}}}function dr(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v,y,b,x,S,ee,C,te,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(c=!!(32&n.__u),a=[s=t.__e=n.__e]),(u=O.__b)&&u(t);e:if(typeof w==`function`){d=o.length;try{if(v=t.props,y=w.prototype&&w.prototype.render,b=(u=w.contextType)&&r[u.__c],x=u?b?b.props.value:u.__:r,n.__c?_=(f=t.__c=n.__c).__=f.__E:(y?t.__c=f=new w(v,x):(t.__c=f=new ln(v,x),f.constructor=w,f.render=oi),b&&b.sub(f),f.state||(f.state={}),f.__n=r,p=f.__d=!0,f.__h=[],f._sb=[]),y&&f.__s==null&&(f.__s=f.state),y&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=on({},f.__s)),on(f.__s,w.getDerivedStateFromProps(v,f.__s))),m=f.props,h=f.state,f.__v=t,p)y&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),y&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(y&&w.getDerivedStateFromProps==null&&v!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(v,x),t.__v==n.__v||!f.__e&&f.shouldComponentUpdate!=null&&!1===f.shouldComponentUpdate(v,f.__s,x)){t.__v!=n.__v&&(f.props=v,f.state=f.__s,f.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),nn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&o.push(f),s=un(n);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(v,f.__s,x),y&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,h,g)})}if(f.context=x,f.props=v,f.__P=e,f.__e=!1,S=O.__r,ee=0,y)f.state=f.__s,f.__d=!1,S&&S(t),u=f.render(f.props,f.state,f.context),nn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,S&&S(t),u=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++ee<25);f.state=f.__s,f.getChildContext!=null&&(r=on(on({},r),f.getChildContext())),y&&!p&&f.getSnapshotBeforeUpdate!=null&&(g=f.getSnapshotBeforeUpdate(m,h)),C=u!=null&&u.type===A&&u.key==null?ni(u.props.children):u,s=rr(e,an(C)?C:[C],t,n,r,i,a,o,s,c,l),f.base=t.__e,t.__u&=-161,f.__h.length&&o.push(f),_&&(f.__E=f.__=null)}catch(e){if(o.length=d,t.__v=null,c||a!=null){if(e.then){for(t.__u|=c?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;a!=null&&(a[a.indexOf(s)]=null),t.__e=s}else if(a!=null)for(te=a.length;te--;)sn(a[te])}else t.__e=n.__e;t.__k??=n.__k||[],e.then||ei(t),O.__e(e,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):s=t.__e=ri(n.__e,t,n,r,i,a,o,c,l);return(u=O.diffed)&&u(t),128&t.__u?void 0:s}function ei(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ei))}function ti(e,t,n){for(var r=0;r<n.length;r++)ii(n[r],n[++r],n[++r]);O.__c&&O.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){O.__e(e,t.__v)}})}function ni(e){return typeof e!=`object`||!e||e.__b>0?e:an(e)?e.map(ni):e.constructor===void 0?on({},e):null}function ri(e,t,n,r,i,a,o,s,c){var l,u,d,f,p,m,h,g=n.props||tn,_=t.props,v=t.type;if(v==`svg`?i=`http://www.w3.org/2000/svg`:v==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a!=null){for(l=0;l<a.length;l++)if((p=a[l])&&`setAttribute`in p==!!v&&(v?p.localName==v:p.nodeType==3)){e=p,a[l]=null;break}}if(e==null){if(v==null)return document.createTextNode(_);e=document.createElementNS(i,v,_.is&&_),s&&=(O.__m&&O.__m(t,a),!1),a=null}if(v==null)g===_||s&&e.data==_||(e.data=_);else{if(a=v==`textarea`&&_.defaultValue!=null?null:a&&de.call(e.childNodes),!s&&a!=null)for(g={},l=0;l<e.attributes.length;l++)g[(p=e.attributes[l]).name]=p.value;for(l in g)p=g[l],l==`dangerouslySetInnerHTML`?d=p:l==`children`||l in _||l==`value`&&`defaultValue`in _||l==`checked`&&`defaultChecked`in _||lr(e,l,null,p,i);for(l in _)p=_[l],l==`children`?f=p:l==`dangerouslySetInnerHTML`?u=p:l==`value`?m=p:l==`checked`?h=p:s&&typeof p!=`function`||g[l]===p||lr(e,l,p,g[l],i);if(u)s||d&&(u.__html==d.__html||u.__html==e.innerHTML)||(e.innerHTML=u.__html),t.__k=[];else if(d&&(e.innerHTML=``),rr(t.type==`template`?e.content:e,an(f)?f:[f],t,n,r,v==`foreignObject`?`http://www.w3.org/1999/xhtml`:i,a,o,a?a[0]:n.__k&&un(n,0),s,c),a!=null)for(l=a.length;l--;)sn(a[l]);s&&v!=`textarea`||(l=`value`,v==`progress`&&m==null?e.removeAttribute(`value`):m!=null&&(m!==e[l]||v==`progress`&&!m||v==`option`&&m!=g[l])&&lr(e,l,m,g[l],i),l=`checked`,h!=null&&h!=e[l]&&lr(e,l,h,g[l],i))}return e}function ii(e,t,n){try{if(typeof e==`function`){var r=typeof e.__u==`function`;r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(e){O.__e(e,n)}}function ai(e,t,n){var r,i;if(O.unmount&&O.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||ii(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){O.__e(e,t)}r.base=r.__P=r.__n=null}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&ai(r[i],t,n||typeof e.type!=`function`);n||sn(e.__e),e.__c=e.__=e.__e=void 0}function oi(e,t,n){return this.constructor(e,n)}function si(e,t,n){var r,i,a,o;t==document&&(t=document.documentElement),O.__&&O.__(e,t),i=(r=typeof n==`function`)?null:n&&n.__k||t.__k,a=[],o=[],dr(t,e=(!r&&n||t).__k=k(A,null,[e]),i||tn,tn,t.namespaceURI,!r&&n?[n]:i?null:t.firstChild?de.call(t.childNodes):null,a,!r&&n?n:i?i.__e:t.firstChild,r,o),ti(a,e,o),e.props.children=null}function ci(e,t,n){var r,i,a,o,s=on({},e.props);for(a in e.type&&e.type.defaultProps&&(o=e.type.defaultProps),t)a==`key`?r=t[a]:a==`ref`?i=t[a]:s[a]=t[a]===void 0&&o!=null?o[a]:t[a];return arguments.length>2&&(s.children=arguments.length>3?de.call(arguments,2):n),cn(e.type,s,r||e.key,i||e.ref,null)}function r(e){function t(e){var n,r;return this.getChildContext||(n=new Set,(r={})[t.__c]=this,this.getChildContext=function(){return r},this.componentWillUnmount=function(){n=null},this.shouldComponentUpdate=function(e){this.props.value!=e.value&&n.forEach(function(e){e.__e=!0,tr(e)})},this.sub=function(e){n.add(e);var t=e.componentWillUnmount;e.componentWillUnmount=function(){n&&n.delete(e),t&&t.call(e)}}),e.children}return t.__c=`__cC`+en++,t.__=e,t.Provider=t.__l=(t.Consumer=function(e,t){return e.children(t)}).contextType=t,t}de=nn.slice,O={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),o=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),o=i.__d),o)return i.__E=i}catch(t){e=t}throw e}},et=0,ln.prototype.setState=function(e,t){var n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=on({},this.state);typeof e==`function`&&(e=e(on({},n),this.props)),e&&on(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),tr(this))},ln.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),tr(this))},ln.prototype.render=A,tt=[],rt=typeof Promise==`function`?Promise.prototype.then.bind(Promise.resolve()):setTimeout,it=function(e,t){return e.__v.__b-t.__v.__b},nr.__r=0,t=Math.random().toString(8),ot=`__d`+t,st=`__a`+t,ct=/(PointerCapture)$|Capture$/i,lt=0,ut=n(!1),dt=n(!0),en=0;var ui,j,di,ea,ta=0,na=[],M=O,ra=M.__b,ia=M.__r,aa=M.diffed,oa=M.__c,sa=M.unmount,ca=M.__;function la(e,t){M.__h&&M.__h(j,e,ta||t),ta=0;var n=j.__H||(j.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function N(e){return ta=1,function(e,t,n){var r=la(ui++,2);if(r.t=e,!r.__c&&(r.__=[co(void 0,t),function(e){var t=r.__N?r.__N[0]:r.__[0],n=r.t(t,e);t!==n&&(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=j,!j.__f)){var i=function(e,t,n){if(!r.__c.__H)return!0;var i=!1,o=r.__c.props!==e;if(r.__c.__H.__.some(function(e){if(e.__N){i=!0;var t=e.__[0];e.__=e.__N,e.__N=void 0,t!==e.__[0]&&(o=!0)}}),a){var s=a.call(this,e,t,n);return i?s||o:s}return!i||o};j.__f=!0;var a=j.shouldComponentUpdate,o=j.componentWillUpdate;j.componentWillUpdate=function(e,t,n){if(this.__e){var r=a;a=void 0,i(e,t,n),a=r}o&&o.call(this,e,t,n)},j.shouldComponentUpdate=i}return r.__N||r.__}(co,e)}function ua(e,t){var n=la(ui++,3);!M.__s&&so(n.__H,t)&&(n.__=e,n.u=t,j.__H.__h.push(n))}function P(e){return ta=5,da(function(){return{current:e}},[])}function da(e,t){var n=la(ui++,7);return so(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function F(e,t){return ta=8,da(function(){return e},t)}function eo(e){var t=j.context[e.__c],n=la(ui++,9);return n.c=e,t?(n.__??(n.__=!0,t.sub(j)),t.props.value):e.__}function to(){var e=la(ui++,11);if(!e.__){for(var t=j.__v;t!==null&&!t.__m&&t.__!==null;)t=t.__;var n=t.__m||(t.__m=[0,0]);e.__=`P`+n[0]+`-`+n[1]++}return e.__}function no(){for(var e;e=na.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(ao),t.__h.some(oo),t.__h=[]}catch(n){t.__h=[],M.__e(n,e.__v)}}}M.__b=function(e){j=null,ra&&ra(e)},M.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ca&&ca(e,t)},M.__r=function(e){ia&&ia(e),ui=0;var t=(j=e.__c).__H;t&&(di===j?(t.__h=[],j.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})):(t.__h.some(ao),t.__h.some(oo),t.__h=[],ui=0)),di=j},M.diffed=function(e){aa&&aa(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(na.push(t)!==1&&ea===M.requestAnimationFrame||((ea=M.requestAnimationFrame)||io)(no)),t.__H.__.some(function(e){e.u&&=(e.__H=e.u,void 0)})),di=j=null},M.__c=function(e,t){t.some(function(e){try{e.__h.some(ao),e.__h=e.__h.filter(function(e){return!e.__||oo(e)})}catch(n){t.some(function(e){e.__h&&=[]}),t=[],M.__e(n,e.__v)}}),oa&&oa(e,t)},M.unmount=function(e){sa&&sa(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(e){try{ao(e)}catch(e){t=e}}),n.__H=void 0,t&&M.__e(t,n.__v))};var ro=typeof requestAnimationFrame==`function`;function io(e){var t,n=function(){clearTimeout(r),ro&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);ro&&(t=requestAnimationFrame(n))}function ao(e){var t=j,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),j=t}function oo(e){var t=j;e.__c=e.__(),j=t}function so(e,t){return!e||e.length!==t.length||t.some(function(t,n){return t!==e[n]})}function co(e,t){return typeof t==`function`?t(e):t}function lo(e,t){for(var n in e)if(n!==`__source`&&!(n in t))return!0;for(var r in t)if(r!==`__source`&&e[r]!==t[r])return!0;return!1}function uo(e,t){this.props=e,this.context=t}(uo.prototype=new ln).isPureReactComponent=!0,uo.prototype.shouldComponentUpdate=function(e,t){return lo(this.props,e)||lo(this.state,t)};var es=O.__b;O.__b=function(e){e.type&&e.type.__f&&e.ref&&(e.props.ref=e.ref,e.ref=null),es&&es(e)};var ts=function(e,t){return e==null?null:or(or(e).map(t))},ns={map:ts,forEach:ts,count:function(e){return e?or(e).length:0},only:function(e){var t=or(e);if(t.length!==1)throw`Children.only`;return t[0]},toArray:or},rs=O.__e;O.__e=function(e,t,n,r){if(e.then){for(var i,a=t;a=a.__;)if((i=a.__c)&&i.__c)return t.__e??(t.__e=n.__e,t.__k=n.__k||[]),i.__c(e,t)}rs(e,t,n,r)};var is=O.unmount;function as(e,t,n){return e&&(e.__c&&e.__c.__H&&(e.__c.__H.__.forEach(function(e){typeof e.__c==`function`&&e.__c()}),e.__c.__H=null),(e=function(e,t){for(var n in t)e[n]=t[n];return e}({},e)).__c!=null&&(e.__c.__P===n&&(e.__c.__P=t),e.__c.__e=!0,e.__c=null),e.__k=e.__k&&e.__k.map(function(e){return as(e,t,n)})),e}function os(e,t,n){return e&&n&&(e.__v=null,e.__k=e.__k&&e.__k.map(function(e){return os(e,t,n)}),e.__c&&e.__c.__P===t&&(e.__e&&n.appendChild(e.__e),e.__c.__e=!0,e.__c.__P=n)),e}function ss(){this.__u=0,this.o=null,this.__b=null}function cs(e){var t=e.__&&e.__.__c;return t&&t.__a&&t.__a(e)}function ls(){this.i=null,this.l=null}O.unmount=function(e){var t=e.__c;t&&(t.__z=!0),t&&t.__R&&t.__R(),t&&32&e.__u&&(e.type=null),is&&is(e)},(ss.prototype=new ln).__c=function(e,t){var n=t.__c,r=this;r.o??=[],r.o.push(n);var i=cs(r.__v),a=!1,o=function(){a||r.__z||(a=!0,n.__R=null,i?i(c):c())};n.__R=o;var s=n.__P;n.__P=null;var c=function(){if(!--r.__u){if(r.state.__a){var e=r.state.__a;r.__v.__k[0]=os(e,e.__c.__P,e.__c.__O)}var t;for(r.setState({__a:r.__b=null});t=r.o.pop();)t.__P=s,t.forceUpdate()}};r.__u++||32&t.__u||r.setState({__a:r.__b=r.__v.__k[0]}),e.then(o,o)},ss.prototype.componentWillUnmount=function(){this.o=[]},ss.prototype.render=function(e,t){if(this.__b){if(this.__v.__k){var n=document.createElement(`div`),r=this.__v.__k[0].__c;this.__v.__k[0]=as(this.__b,n,r.__O=r.__P)}this.__b=null}var i=t.__a&&k(A,null,e.fallback);return i&&(i.__u&=-33),[k(A,null,t.__a?null:e.children),i]};var us=function(e,t,n){if(++n[1]===n[0]&&e.l.delete(t),e.props.revealOrder&&(e.props.revealOrder[0]!==`t`||!e.l.size))for(n=e.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;e.i=n=n[2]}};function ds(e){return this.getChildContext=function(){return e.context},e.children}function ec(e){var t=this,n=e.h;if(t.componentWillUnmount=function(){si(null,t.v),t.v=null,t.h=null},t.h&&t.h!==n&&t.componentWillUnmount(),!t.v){for(var r=t.__v;r!==null&&!r.__m&&r.__!==null;)r=r.__;t.h=n,t.v={nodeType:1,parentNode:n,childNodes:[],__k:{__m:r.__m},contains:function(){return!0},namespaceURI:n.namespaceURI,insertBefore:function(e,n){this.childNodes.push(e),t.h.insertBefore(e,n)},removeChild:function(e){this.childNodes.splice(this.childNodes.indexOf(e)>>>1,1),t.h.removeChild(e)}}}si(k(ds,{context:t.context},e.__v),t.v)}function tc(e,t){var n=k(ec,{__v:e,h:t});return n.containerInfo=t,n}(ls.prototype=new ln).__a=function(e){var t=this,n=cs(t.__v),r=t.l.get(e);return r[0]++,function(i){var a=function(){t.props.revealOrder?(r.push(i),us(t,e,r)):i()};n?n(a):a()}},ls.prototype.render=function(e){this.i=null,this.l=new Map;var t=or(e.children);e.revealOrder&&e.revealOrder[0]===`b`&&t.reverse();for(var n=t.length;n--;)this.l.set(t[n],this.i=[1,0,this.i]);return e.children},ls.prototype.componentDidUpdate=ls.prototype.componentDidMount=function(){var e=this;this.l.forEach(function(t,n){us(e,n,t)})};var nc=typeof Symbol<`u`&&Symbol.for&&Symbol.for(`react.element`)||60103,rc=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,ic=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,ac=/[A-Z0-9]/g,oc=typeof document<`u`,sc=function(e){return(typeof Symbol<`u`&&typeof Symbol()==`symbol`?/fil|che|rad/:/fil|che|ra/).test(e)};ln.prototype.isReactComponent=!0,[`componentWillMount`,`componentWillReceiveProps`,`componentWillUpdate`].forEach(function(e){Object.defineProperty(ln.prototype,e,{configurable:!0,get:function(){return this[`UNSAFE_`+e]},set:function(t){Object.defineProperty(this,e,{configurable:!0,writable:!0,value:t})}})});var cc=O.event;O.event=function(e){return cc&&(e=cc(e)),e.persist=function(){},e.isPropagationStopped=function(){return this.cancelBubble},e.isDefaultPrevented=function(){return this.defaultPrevented},e.nativeEvent=e};var lc={configurable:!0,get:function(){return this.class}},uc=O.vnode;O.vnode=function(e){typeof e.type==`string`&&function(e){var t=e.props,n=e.type,r={},i=n.indexOf(`-`)==-1;for(var a in t){var o=t[a];if(!(a===`value`&&`defaultValue`in t&&o==null||oc&&a===`children`&&n===`noscript`||a===`class`||a===`className`)){var s=a.toLowerCase();a===`defaultValue`&&`value`in t&&t.value==null?a=`value`:a===`download`&&!0===o?o=``:s===`translate`&&o===`no`?o=!1:s[0]===`o`&&s[1]===`n`?s===`ondoubleclick`?a=`ondblclick`:s!==`onchange`||n!==`input`&&n!==`textarea`||sc(t.type)?s===`onfocus`?a=`onfocusin`:s===`onblur`?a=`onfocusout`:ic.test(a)&&(a=s):s=a=`oninput`:i&&rc.test(a)?a=a.replace(ac,`-$&`).toLowerCase():o===null&&(o=void 0),s===`oninput`&&r[a=s]&&(a=`oninputCapture`),r[a]=o}}n==`select`&&(r.multiple&&Array.isArray(r.value)&&(r.value=or(t.children).forEach(function(e){e.props.selected=r.value.indexOf(e.props.value)!=-1})),r.defaultValue!=null&&(r.value=or(t.children).forEach(function(e){e.props.selected=r.multiple?r.defaultValue.indexOf(e.props.value)!=-1:r.defaultValue==e.props.value}))),t.class&&!t.className?(r.class=t.class,Object.defineProperty(r,"className",lc)):t.className&&(r.class=r.className=t.className),e.props=r}(e),e.$$typeof=nc,uc&&uc(e)};var dc=O.__r;O.__r=function(e){dc&&dc(e),e.__c};var el=O.diffed;O.diffed=function(e){el&&el(e);var t=e.props,n=e.__e;n!=null&&e.type===`textarea`&&`value`in t&&t.value!==n.value&&(n.value=t.value==null?``:t.value)};function tl(e){return!!e&&e.$$typeof===nc}var nl=/^[a-z][a-z\d+.-]*:/iu;function rl(e){for(let t of e){let e=t.charCodeAt(0);if(e<=31||e===127)return!0}return!1}function il(e,t){let n=e.trim();if(!(n.length===0||rl(n))){if(t.allowAttachment&&n.startsWith(`attachment://`)||!nl.test(n))return n;try{let e=new URL(n);return e.protocol===`http:`||e.protocol===`https:`||t.allowDiscord&&e.protocol===`discord:`?e.href:void 0}catch{}}}function al(e){return e===void 0?void 0:il(e,{allowAttachment:!1,allowDiscord:!0})}function I(e){return e===void 0?void 0:il(e,{allowAttachment:!0,allowDiscord:!1})}function ol(e){if(typeof e==`number`)return!Number.isInteger(e)||e<0||e>0xffffff?void 0:`#${e.toString(16).padStart(6,`0`)}`;if(typeof e!=`string`)return;let t=e.trim();if(/^#[\da-f]{3}$/iu.test(t)||/^#[\da-f]{6}$/iu.test(t))return t}function sl(e,t={}){if(typeof e==`string`)return e;let n=e instanceof Date?e:new Date(e);if(Number.isNaN(n.getTime()))return``;try{return new Intl.DateTimeFormat(t.locale??`en-US`,{timeZone:t.timeZone??`UTC`,dateStyle:t.dateStyle??`short`,timeStyle:t.timeStyle??`short`}).format(n)}catch{try{return new Intl.DateTimeFormat(`en-US`,{timeZone:`UTC`,dateStyle:`short`,timeStyle:`short`}).format(n)}catch{return n.toISOString()}}}var cl=r(!1),ll=0;function L(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--ll,__i:-1,__u:0,__source:i,__self:a};if(typeof e==`function`&&(o=e.defaultProps))for(s in o)c[s]===void 0&&(c[s]=o[s]);return O.vnode&&O.vnode(l),l}var ul=typeof window<`u`?function(e,t){var n=la(ui++,4);!M.__s&&so(n.__H,t)&&(n.__=e,n.u=t,j.__h.push(n))}:ua,dl=r(null);function R(e,t,n){return Math.max(t,Math.min(e,n))}function eu(e,t,n,r=12){let i=window.innerWidth,a=window.innerHeight,o=Math.max(r,i-t.width-r),s=Math.max(r,a-t.height-r);if(n===`popout`){let n=e.right+12+t.width<=i-r,c=e.left-12-t.width>=r;if(n)return{left:e.right+12,top:R(e.top-12,r,s)};if(c)return{left:e.left-12-t.width,top:R(e.top-12,r,s)};let l=e.bottom+8+t.height<=a-r,u=e.top-8-t.height>=r,d=l?e.bottom+8:u?e.top-8-t.height:R(e.bottom+8,r,s);return{left:R(e.left,r,o),top:R(d,r,s)}}if(n===`menu-end`){let n=e.bottom+6+t.height<=a-r,i=e.top-6-t.height>=r,c=n||!i?e.bottom+6:e.top-6-t.height;return{left:R(e.right-t.width,r,o),top:R(c,r,s)}}if(n===`tooltip-top`){let n=e.top-8-t.height>=r?e.top-8-t.height:e.bottom+8;return{left:R(e.left+e.width/2-t.width/2,r,o),top:R(n,r,s)}}let c=e.bottom+6+t.height<=a-r,l=e.top-6-t.height>=r,u=c||!l?e.bottom+6:e.top-6-t.height;return{left:R(e.left,r,o),top:R(u,r,s)}}function tu(e){let t=e?.getRootNode();return t instanceof ShadowRoot?t:(e?.ownerDocument??document).body}function nu({anchorRef:e,open:t,mode:n,matchAnchorWidth:r=!1,onClose:i,pointerEvents:a=`auto`,ssrFallback:o=!1,includeInStaticMarkup:s=!0,children:c}){let l=eo(cl),u=P(null),d=P(new Set),f=eo(dl),[p,m]=N(!1),[h,g]=N(void 0),[_,v]=N({top:0,left:0,ready:!1}),y=da(()=>({registerChild:e=>{d.current.add(e);let t=f?.registerChild(e);return()=>{d.current.delete(e),t?.()}}}),[f]);ua(()=>{m(!0)},[]),ua(()=>{if(!t||!p||!f)return;let e=u.current;if(e)return f.registerChild(e)},[t,p,f]);let b=F(()=>{let t=e.current,i=u.current;if(!t||!i)return;let a=function(e){return e?.closest(`[data-theme]`)?.getAttribute(`data-theme`)??void 0}(t);g(a);let o=t.getBoundingClientRect(),s=i.getBoundingClientRect(),c=eu(o,r?new DOMRect(s.x,s.y,Math.max(o.width,180),s.height):s,n);v({top:c.top,left:c.left,...r&&{width:o.width},ready:!0})},[e,r,n]);if(ul(()=>{if(!t||!p){v(e=>e.ready?{...e,ready:!1}:e);return}b();let e=window.requestAnimationFrame(b);return window.addEventListener(`resize`,b),window.addEventListener(`scroll`,b,!0),()=>{window.cancelAnimationFrame(e),window.removeEventListener(`resize`,b),window.removeEventListener(`scroll`,b,!0)}},[t,p,b]),ua(()=>{if(!t||!i)return;let n=t=>{let n=t.composedPath()[0];if(n&&!e.current?.contains(n)&&!u.current?.contains(n)){for(let e of d.current)if(e.contains(n))return;i()}},r=e=>{e.key===`Escape`&&i()};return document.addEventListener(`pointerdown`,n),document.addEventListener(`keydown`,r),()=>{document.removeEventListener(`pointerdown`,n),document.removeEventListener(`keydown`,r)}},[t,i,e]),l&&s&&n!==`tooltip-top`)return L(`span`,{className:`zdc-portal-layer`,"data-archive-popover":n,"data-match-width":r||void 0,popover:`auto`,children:c});if(!t)return null;if(!p||typeof document>`u`)return o?c:null;let x=e.current?.closest(`[data-theme]`)?.style,S={};if(x)for(let e=0;e<x.length;e++){let t=x.item(e);t.startsWith(`--zdc-`)&&(S[t]=x.getPropertyValue(t))}let ee={...S,left:`${_.left}px`,pointerEvents:a,top:`${_.top}px`,visibility:_.ready?`visible`:`hidden`,..._.width!==void 0&&{width:`${_.width}px`}};return tc(L(dl.Provider,{value:y,children:L(`div`,{className:`zdc-root zdc-portal-layer`,"data-theme":h,ref:u,style:ee,children:c})}),tu(e.current))}var ru=[`#5865F2`,`#57F287`,`#FEE75C`,`#EB459E`,`#ED4245`,`#00A8FC`,`#FFFFFF`];function iu({customId:e,defaultColor:t,required:n,className:r,ariaLabel:i,ariaLabelledBy:a,ariaDescribedBy:o,onChange:s,onValueChange:c}){let[l,u]=N(t===void 0?`#5865F2`:function(e){return`#${Math.max(0,Math.min(0xffffff,Math.trunc(e))).toString(16).padStart(6,`0`)}`}(t).toUpperCase()),[d,f]=N(t===void 0&&n===!1),[p,m]=N(!1),h=P(null),g=e=>{let t=e.target.value.toUpperCase();u(t),f(!1),s?.(e),c?.(Number.parseInt(t.slice(1),16))},_=e=>{let t=e.target.value.trim(),n=t.startsWith(`#`)?t.toUpperCase():`#${t.toUpperCase()}`;u(n),f(!1),/^#[\dA-F]{6}$/u.test(n)&&h.current&&(h.current.value=n.toLowerCase(),c?.(Number.parseInt(n.slice(1),16)))},v=e=>{u(e),c?.(Number.parseInt(e.slice(1),16)),f(!1),h.current&&(h.current.value=e.toLowerCase())};return L(`div`,{className:r?`zdc-color-picker ${r}`:`zdc-color-picker`,children:[L(`div`,{className:`zdc-color-picker-row`,children:[L(`input`,{"aria-describedby":o,"aria-label":i??(a===void 0?`Choose color`:void 0),"aria-labelledby":a,className:`zdc-color-picker-swatch`,name:e,onChange:g,ref:h,required:n,type:`color`,value:/^#[\dA-F]{6}$/u.test(l)?l.toLowerCase():`#5865f2`}),L(`input`,{"aria-label":`Hex color code`,className:`zdc-color-picker-hex-input`,maxLength:7,onChange:_,placeholder:`#5865F2`,type:`text`,value:d?``:l}),L(`div`,{className:`zdc-color-picker-actions`,children:[n===!1&&!d&&L(`button`,{"aria-label":`Clear color`,className:`zdc-color-picker-clear`,onClick:()=>{f(!0),c?.(null)},title:`Clear`,type:`button`,children:`×`}),L(`button`,{"aria-expanded":p,"aria-label":`Toggle color presets`,className:p?`zdc-color-picker-chevron zdc-color-picker-chevron-open`:`zdc-color-picker-chevron`,onClick:()=>m(e=>!e),type:`button`,children:L(`svg`,{"aria-hidden":`true`,height:`16`,viewBox:`0 0 24 24`,width:`16`,children:L(`path`,{d:`M6 9l6 6 6-6`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2`})})})]})]}),p&&L(`fieldset`,{"aria-label":`Color presets`,className:`zdc-color-picker-presets`,children:ru.map(e=>L(`button`,{"aria-label":`Select color ${e}`,className:!d&&l===e?`zdc-color-preset zdc-color-preset-active`:`zdc-color-preset`,onClick:()=>v(e),style:{backgroundColor:e},title:e,type:`button`},e))})]})}function au(e){return e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:e<0x40000000?`${(e/1048576).toFixed(2)} MB`:`${(e/0x40000000).toFixed(2)} GB`}function ou(e){return e.type.startsWith(`image/`)?!0:/\.(png|jpe?g|gif|webp|avif|bmp|ico)$/iu.test(e.name)}function su({onFilesChange:e,accept:t,multiple:n,maxValues:r,required:i,className:a,ariaLabel:o,ariaLabelledBy:s,ariaDescribedBy:c}){let[l,u]=N([]),[d,f]=N(!1),[p,m]=N(null),h=P([]),g=P(null),_=P(new Set);h.current=l;let v=r??1,y=v>1?`Upload up to ${v} files under 1 GB.`:`Upload 1 file under 1 GB.`;ua(()=>{let e=_.current;return()=>{for(let t of e)URL.revokeObjectURL(t);e.clear()}},[]),ua(()=>{if(!p)return;let e=e=>{e.key===`Escape`&&m(null)};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[p]);let b=F(t=>{if(t.length===0)return;let n=h.current,r=v===1?[]:[...n];if(v===1)for(let e of n)e.previewUrl!==void 0&&(URL.revokeObjectURL(e.previewUrl),_.current.delete(e.previewUrl));for(let e of t){if(r.length>=v)break;if(r.some(t=>t.name===e.name&&t.size===e.size))continue;let t=typeof URL<`u`&&typeof URL.createObjectURL==`function`&&ou(e)?URL.createObjectURL(e):void 0;t!==void 0&&_.current.add(t),r.push({id:`${e.name}-${e.size}-${e.lastModified}-${r.length}`,name:e.name,size:e.size,previewUrl:t})}h.current=r,u(r),e?.(r.map(e=>e.name))},[v,e]),x=F(t=>{let n=h.current,r=n.find(e=>e.id===t);r?.previewUrl!==void 0&&(URL.revokeObjectURL(r.previewUrl),_.current.delete(r.previewUrl));let i=n.filter(e=>e.id!==t);h.current=i,u(i),e?.(i.map(e=>e.name)),m(e=>e?.id===t?null:e)},[e]),S=e=>{let t=Array.from(e.target.files??[]);b(t),e.target.value=``},ee=l.length>=v;return L(`div`,{className:a?`zdc-file-dropzone ${d?`zdc-file-dropzone-dragging`:``} ${a}`:`zdc-file-dropzone ${d?`zdc-file-dropzone-dragging`:``}`,children:[L(`input`,{accept:t,"aria-describedby":c,"aria-label":o??(s===void 0?`Upload files`:void 0),"aria-labelledby":s,className:`zdc-file-upload-input`,multiple:n,onChange:S,ref:g,required:i===!0&&l.length===0,type:`file`}),L(`button`,{className:`zdc-file-dropzone-trigger`,onClick:()=>g.current?.click(),onDragLeave:()=>f(!1),onDragOver:e=>{e.preventDefault(),f(!0)},onDrop:e=>{e.preventDefault(),f(!1);let t=Array.from(e.dataTransfer.files??[]);b(t)},type:`button`,children:[L(`svg`,{"aria-hidden":`true`,className:`zdc-file-dropzone-icon`,height:`24`,viewBox:`0 0 24 24`,width:`24`,children:L(`path`,{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 2 4 4h-4V4Zm-2 7 4 4h-2.5v3h-3v-3H8l4-4Z`,fill:`currentColor`})}),L(`span`,{className:`zdc-file-dropzone-text`,children:ee&&v>1?L(A,{children:[`Maximum `,v,` files attached`]}):L(A,{children:[`Drop files here or `,L(`span`,{className:`zdc-file-dropzone-browse`,children:`browse`})]})}),L(`span`,{className:`zdc-file-dropzone-hint`,children:y})]}),l.length>0&&L(`div`,{className:`zdc-file-dropzone-list`,children:l.map(e=>L(`div`,{className:`zdc-file-preview-item`,children:[e.previewUrl===void 0?L(`span`,{"aria-hidden":`true`,className:`zdc-file-preview-doc`,children:L(`svg`,{"aria-hidden":`true`,height:`18`,viewBox:`0 0 24 24`,width:`18`,children:L(`path`,{d:`M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 2 4 4h-4V4Z`,fill:`currentColor`})})}):L(`button`,{"aria-label":`Preview ${e.name}`,className:`zdc-file-preview-thumb-btn`,onClick:()=>m(e),title:`Click to preview image`,type:`button`,children:L(`img`,{alt:e.name,className:`zdc-file-preview-thumb`,src:e.previewUrl})}),L(`div`,{className:`zdc-file-preview-meta`,children:[L(`span`,{className:`zdc-file-preview-name`,title:e.name,children:e.name}),L(`span`,{className:`zdc-file-preview-size`,children:au(e.size)})]}),L(`button`,{"aria-label":`Remove ${e.name}`,className:`zdc-file-preview-remove`,onClick:()=>x(e.id),title:`Remove file`,type:`button`,children:`✕`})]},e.id))}),p!==null&&p.previewUrl!==void 0&&typeof document<`u`&&tc(L(`div`,{className:`zdc-root zdc-lightbox-backdrop`,role:`dialog`,children:[L(`button`,{"aria-label":`Close image preview`,className:`zdc-lightbox-dismiss`,onClick:()=>m(null),type:`button`}),L(`figure`,{className:`zdc-lightbox-frame`,children:[L(`img`,{alt:p.name,className:`zdc-lightbox-image`,src:p.previewUrl}),L(`figcaption`,{className:`zdc-lightbox-caption`,children:[L(`span`,{children:p.name}),L(`span`,{children:au(p.size)})]})]})]}),tu(g.current))]})}function cu({children:e,triggerLabel:t,defaultOpen:n=!1,className:r}){let[i,a]=N(n),o=P(null),s=F(()=>a(!1),[]);return L(`div`,{className:r?`zdc-overflow-menu ${i?`zdc-overflow-menu-open`:``} ${r}`:`zdc-overflow-menu ${i?`zdc-overflow-menu-open`:``}`,ref:o,children:[L(`button`,{"aria-expanded":i,"aria-haspopup":`menu`,"aria-label":t,className:`zdc-overflow-trigger`,onClick:()=>a(e=>!e),type:`button`,children:L(`span`,{"aria-hidden":`true`,className:`zdc-overflow-dots`,children:`•••`})}),L(nu,{anchorRef:o,mode:`menu-end`,onClose:s,open:i,ssrFallback:!0,children:L(`div`,{className:`zdc-overflow-popover`,onClick:e=>{e.target?.closest(`[role="menuitem"]`)&&a(!1)},onKeyDown:e=>{e.key===`Escape`&&a(!1)},role:`menu`,children:e})})]})}function lu({customId:e,options:t,placeholder:n,multiple:r,minValues:i=0,maxValues:a=1,disabled:o=!1,required:s=!1,className:c,ariaLabel:l,ariaLabelledBy:u,ariaDescribedBy:d,onValueChange:f}){let[p,m]=N(!1),[h,g]=N(()=>t.filter(e=>e.defaultSelected===!0).map(e=>e.value)),_=P(h);_.current=h;let[v,y]=N(0),b=P(null),x=F(()=>m(!1),[]),S=da(()=>t.filter(e=>h.includes(e.value)),[t,h]),ee=Math.max(1,a),C=F(e=>{let t=_.current,n=t.includes(e),a;r?n?t.length>i&&(a=t.filter(t=>t!==e)):a=t.length>=ee?[...t.slice(1),e]:[...t,e]:a=n&&i===0?[]:[e],a!==void 0&&(_.current=a,g(a),f?.(a)),r||m(!1)},[ee,i,r,f]),te=F(e=>{let t=_.current;if(t.length<=i)return;let n=t.filter(t=>t!==e);_.current=n,g(n),f?.(n)},[i,f]);return L(`div`,{className:c?`zdc-select-wrap ${p?`zdc-select-wrap-open`:``} ${c}`:`zdc-select-wrap ${p?`zdc-select-wrap-open`:``}`,ref:b,children:[L(`input`,{name:e,required:s&&h.length===0,type:`hidden`,value:h.join(`,`)}),L(`button`,{"aria-describedby":d,"aria-expanded":p,"aria-haspopup":`listbox`,"aria-label":l??(u===void 0?n:void 0),"aria-labelledby":u,className:p?`zdc-select zdc-select-trigger zdc-select-open`:`zdc-select zdc-select-trigger`,disabled:o,onClick:()=>{o||m(e=>!e)},onKeyDown:e=>{if(!o){if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),!p){m(!0),y(0);return}y(n=>t.length===0?0:e.key===`ArrowDown`?(n+1)%t.length:(n-1+t.length)%t.length)}else e.key===`Enter`||e.key===` `?p&&t[v]!==void 0&&(e.preventDefault(),C(t[v].value)):e.key===`Escape`&&p&&(e.preventDefault(),m(!1))}},type:`button`,children:[L(`span`,{className:`zdc-select-value`,children:S.length===0?L(`span`,{className:`zdc-select-placeholder`,children:n}):r?L(`span`,{className:`zdc-select-chips`,children:S.map(e=>L(`span`,{className:`zdc-select-chip`,children:[e.dotColor!==void 0&&L(`span`,{"aria-hidden":`true`,className:`zdc-role-dot`,style:{backgroundColor:e.dotColor}}),e.emoji!==void 0&&L(`span`,{className:`zdc-select-opt-emoji`,children:e.emoji}),L(`span`,{children:e.label}),!o&&S.length>i&&L(`span`,{"aria-hidden":`true`,className:`zdc-select-chip-remove`,onClick:t=>{t.stopPropagation(),te(e.value)},children:`×`})]},e.value))}):L(`span`,{className:`zdc-select-single`,children:[S[0]?.dotColor!==void 0&&L(`span`,{"aria-hidden":`true`,className:`zdc-role-dot`,style:{backgroundColor:S[0].dotColor}}),S[0]?.emoji!==void 0&&L(`span`,{className:`zdc-select-opt-emoji`,children:S[0].emoji}),L(`span`,{className:`zdc-select-single-label`,children:S[0]?.label})]})}),L(`span`,{"aria-hidden":`true`,className:p?`zdc-select-chevron zdc-select-chevron-open`:`zdc-select-chevron`,children:L(`svg`,{"aria-hidden":`true`,height:`16`,viewBox:`0 0 24 24`,width:`16`,children:L(`path`,{d:`M6 9l6 6 6-6`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2`})})})]}),L(nu,{anchorRef:b,matchAnchorWidth:!0,mode:`popover-start`,onClose:x,open:p,children:L(`div`,{"aria-label":n,"aria-multiselectable":r||void 0,className:`zdc-select-popover`,role:`listbox`,children:t.length===0?L(`div`,{className:`zdc-select-empty`,children:`No options available`}):t.map((e,t)=>{let n=h.includes(e.value);return L(`button`,{"aria-selected":n,className:n?`zdc-select-option zdc-select-option-selected`:t===v?`zdc-select-option zdc-select-option-active`:`zdc-select-option`,onClick:()=>C(e.value),onMouseEnter:()=>y(t),role:`option`,type:`button`,children:[e.dotColor!==void 0&&L(`span`,{"aria-hidden":`true`,className:`zdc-role-dot`,style:{backgroundColor:e.dotColor}}),e.emoji!==void 0&&L(`span`,{className:`zdc-select-opt-emoji`,children:e.emoji}),L(`span`,{className:`zdc-select-opt-text`,children:[L(`span`,{className:`zdc-select-opt-label`,children:e.label}),e.description!==void 0&&L(`span`,{className:`zdc-select-opt-desc`,children:e.description})]}),n&&L(`span`,{"aria-hidden":`true`,className:`zdc-select-check`,children:L(`svg`,{"aria-hidden":`true`,height:`14`,viewBox:`0 0 24 24`,width:`14`,children:L(`path`,{d:`M5 13l4 4L19 7`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2.8`})})})]},e.value)})})})]})}function uu(e){return typeof e==`string`?e:Number.isFinite(e)?new Intl.NumberFormat(`en-US`).format(Math.max(0,Math.trunc(e))):`0`}function du(e){return L(A,{children:[e.icon!==void 0&&L(`span`,{"aria-hidden":`true`,className:`zdc-guild-tag-icon`,children:e.icon}),L(`span`,{className:`zdc-guild-tag-label`,children:e.label})]})}function ed({tag:e,className:t,onTagClick:n}){let[r,i]=N(!1),a=P(null),o=F(()=>i(!1),[]),s=typeof e==`string`?{label:e}:e,c=t?`zdc-guild-tag ${t}`:`zdc-guild-tag`;if(s.interactive===!1)return L(`span`,{className:c,children:du(s)});let l=s.serverName??s.label,u=I(s.serverIcon),d=I(s.bannerImage),f=al(s.ctaHref),p=s.serverName!==void 0||s.onlineCount!==void 0||s.memberCount!==void 0||s.established!==void 0||s.description!==void 0||s.traits!==void 0&&s.traits.length>0||s.ctaLabel!==void 0,m=s.bannerColor!==void 0||d!==void 0&&!d.startsWith(`attachment://`)?{...s.bannerColor!==void 0&&{background:s.bannerColor},...d!==void 0&&!d.startsWith(`attachment://`)&&{backgroundImage:`url(${d})`,backgroundPosition:`center`,backgroundSize:`cover`}}:void 0,h=`zdc-guild-popout-cta zdc-guild-popout-cta-${s.ctaVariant??`success`}`;return L(`span`,{className:`zdc-popout-anchor`,ref:a,children:[L(`button`,{"aria-expanded":r,"aria-haspopup":`dialog`,"aria-label":`${l} server tag`,className:`${c} zdc-guild-tag-interactive`,onClick:e=>{e.stopPropagation(),i(e=>!e),s.onClick?.(),n?.()},type:`button`,children:du(s)}),L(nu,{anchorRef:a,mode:`popout`,onClose:o,open:r,children:L(`aside`,{"aria-label":`${l} server profile`,className:`zdc-guild-popout`,children:[L(`div`,{className:`zdc-guild-popout-banner`,style:m}),L(`div`,{className:`zdc-guild-popout-body`,children:[L(`div`,{className:`zdc-guild-popout-icon-wrap`,children:L(`div`,{className:`zdc-guild-popout-icon`,children:u!==void 0&&!u.startsWith(`attachment://`)?L(`img`,{alt:``,src:u}):s.icon===void 0?L(`span`,{"aria-hidden":`true`,className:`zdc-guild-popout-icon-glyph`,children:l.slice(0,1).toUpperCase()}):L(`span`,{"aria-hidden":`true`,className:`zdc-guild-popout-icon-glyph`,children:s.icon})})}),L(`div`,{className:`zdc-guild-popout-header`,children:[L(`strong`,{className:`zdc-guild-popout-name`,children:l}),s.verified&&L(`span`,{"aria-label":`Verified server`,className:`zdc-guild-verified-badge`,role:`img`,title:`Verified`,children:L(`svg`,{"aria-hidden":`true`,height:`18`,viewBox:`0 0 24 24`,width:`18`,children:[L(`path`,{d:`M12 1.8 14.9 3.5 18.2 3.4 19.6 6.4 22.2 8.5 21.3 11.7 22.2 14.9 19.6 17 18.2 20 14.9 19.9 12 21.6 9.1 19.9 5.8 20 4.4 17 1.8 14.9 2.7 11.7 1.8 8.5 4.4 6.4 5.8 3.4 9.1 3.5 12 1.8Z`,fill:`#23a55a`}),L(`path`,{d:`M8.6 12.1 10.9 14.4 15.6 9.5`,fill:`none`,stroke:`#ffffff`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2.2`})]})}),L(`span`,{className:`zdc-guild-tag`,children:du(s)})]}),(s.onlineCount!==void 0||s.memberCount!==void 0)&&L(`div`,{className:`zdc-guild-popout-stats`,children:[s.onlineCount!==void 0&&L(`span`,{className:`zdc-guild-stat`,children:[L(`span`,{"aria-hidden":`true`,className:`zdc-guild-stat-dot zdc-guild-stat-online`}),L(`span`,{children:[uu(s.onlineCount),` `,s.onlineLabel??`online`]})]}),s.memberCount!==void 0&&L(`span`,{className:`zdc-guild-stat`,children:[L(`span`,{"aria-hidden":`true`,className:`zdc-guild-stat-dot zdc-guild-stat-members`}),L(`span`,{children:[uu(s.memberCount),` `,s.membersLabel??`members`]})]})]}),s.established!==void 0&&L(`div`,{className:`zdc-guild-popout-established`,children:s.established}),s.description===void 0?p?null:L(`p`,{className:`zdc-guild-popout-desc`,children:`Discord Server Tag badge.`}):L(`p`,{className:`zdc-guild-popout-desc`,children:s.description}),s.traits!==void 0&&s.traits.length>0&&L(`div`,{className:`zdc-guild-popout-traits`,children:s.traits.map(e=>{let t=typeof e==`string`?{label:e}:e;return L(`span`,{className:`zdc-guild-trait`,children:[t.emoji!==void 0&&L(`span`,{"aria-hidden":`true`,className:`zdc-guild-trait-emoji`,children:t.emoji}),L(`span`,{children:t.label})]},t.label)})}),s.ctaLabel!==void 0&&(f===void 0?L(`button`,{className:h,onClick:()=>{s.onCtaClick?.()},type:`button`,children:s.ctaLabel}):L(`a`,{className:h,href:f,onClick:()=>{s.onCtaClick?.()},rel:`noreferrer noopener`,target:`_blank`,children:s.ctaLabel}))]})]})})]})}function td({userId:e,profile:t,trigger:n,triggerClassName:r,triggerStyle:i,onTriggerClick:a}){let[o,s]=N(!1),[c,l]=N(``),u=P(null),d=F(()=>s(!1),[]),f=t.status??`online`,p=t.displayName??t.username,m=t.actionLabel===void 0||t.onMessageSubmit!==void 0,h={backgroundColor:t.bannerColor??`#5865f2`,...t.bannerImage!==void 0&&{backgroundImage:`url(${t.bannerImage})`,backgroundPosition:`center`,backgroundSize:`cover`}};return L(`span`,{className:`zdc-popout-anchor`,ref:u,children:[L(`button`,{"data-user-id":e,"aria-expanded":o,"aria-haspopup":`dialog`,className:r?`zdc-author-trigger ${r}`:`zdc-author-trigger`,onClick:()=>{s(e=>!e),a?.()},style:i,type:`button`,children:n}),L(nu,{includeInStaticMarkup:e!==void 0,anchorRef:u,mode:`popout`,onClose:d,open:o,children:L(`aside`,{"aria-label":`${p} profile`,className:`zdc-user-popout`,children:[L(`div`,{className:`zdc-user-popout-banner`,style:h}),L(`div`,{className:`zdc-user-popout-body`,children:[L(`div`,{className:`zdc-user-popout-avatar-wrap`,children:[L(`div`,{className:`zdc-user-popout-avatar`,children:t.avatar?L(`img`,{alt:``,src:t.avatar}):L(`span`,{children:p.slice(0,1).toUpperCase()})}),L(`span`,{"aria-label":`Status: ${f}`,className:`zdc-status-dot zdc-status-${f}`,role:`img`})]}),L(`div`,{className:`zdc-user-popout-identity`,children:[L(`div`,{className:`zdc-user-popout-name-row`,children:[L(`strong`,{className:`zdc-user-popout-displayname`,children:p}),t.bot&&L(`span`,{className:`zdc-app-badge`,children:[t.verified&&L(`span`,{"aria-label":`Verified`,className:`zdc-app-check`,role:`img`,children:`✓`}),t.botBadgeLabel??`APP`]})]}),L(`div`,{className:`zdc-user-popout-handle-row`,children:[L(`span`,{className:`zdc-user-popout-username`,children:t.tag??`@${t.username}`}),t.supportsCommands&&L(`span`,{"aria-label":`Supports slash commands`,className:`zdc-command-badge`,role:`img`,children:`{/}`}),t.guildTag!==void 0&&L(ed,{tag:t.guildTag})]}),t.mutualServers&&L(`div`,{className:`zdc-user-popout-mutual`,children:t.mutualServers})]}),t.actionLabel&&L(`button`,{className:`zdc-user-popout-cta`,onClick:()=>{t.onActionClick?.()},type:`button`,children:t.actionLabel}),t.bio&&L(`div`,{className:`zdc-user-popout-section`,children:L(`p`,{className:`zdc-user-popout-bio`,children:(()=>{let e=0;return t.bio.split(/(https?:\/\/[^\s]+)/g).map(t=>{let n=e;e+=t.length;let r=/^https?:\/\//i.test(t)?al(t):void 0;return r===void 0?t:L(`a`,{className:`zdc-link`,href:r,rel:`noopener noreferrer`,target:`_blank`,children:t},`${n}:${r}`)})})()})}),t.activity&&L(`div`,{className:`zdc-user-popout-card`,children:[L(`span`,{className:`zdc-user-popout-card-title`,children:t.activity.header}),L(`div`,{className:`zdc-user-popout-activity-row`,children:[t.activity.emoji&&L(`span`,{children:t.activity.emoji}),L(`span`,{children:t.activity.text})]})]}),t.memberSince&&L(`div`,{className:`zdc-user-popout-section`,children:[L(`span`,{className:`zdc-user-popout-heading`,children:`Member Since`}),L(`span`,{className:`zdc-user-popout-meta`,children:t.memberSince})]}),t.roles&&t.roles.length>0&&L(`div`,{className:`zdc-user-popout-section`,children:[L(`span`,{className:`zdc-user-popout-heading`,children:`Roles`}),L(`div`,{className:`zdc-user-popout-roles`,children:t.roles.map(e=>L(`span`,{className:`zdc-role-pill`,children:[L(`span`,{"aria-hidden":`true`,className:`zdc-role-dot`,style:{backgroundColor:e.color??`#99aab5`}}),L(`span`,{children:e.name})]},e.name))})]}),m&&L(`form`,{className:`zdc-user-popout-message-box`,onSubmit:e=>{e.preventDefault();let n=c.trim();n.length!==0&&(t.onMessageSubmit?.(n),l(``))},children:L(`input`,{"aria-label":t.messagePlaceholder??`Message @${t.username}`,className:`zdc-user-popout-input`,onChange:e=>l(e.target.value),placeholder:t.messagePlaceholder??`Message @${p}`,type:`text`,value:c})})]})]})})]})}function nd({kind:e,id:t,label:n,description:r,color:i,href:a,className:o,onTriggerClick:s}){let[c,l]=N(!1),u=P(null),d=F(()=>l(!1),[]),f=o?`zdc-mention zdc-mention-interactive zdc-mention-${e} ${o}`:`zdc-mention zdc-mention-interactive zdc-mention-${e}`,p=e===`role`&&i!==void 0?{"--zdc-role-color":i,backgroundColor:`${i}26`,color:i}:void 0;if(a!==void 0)return L(`a`,{className:f,href:a,onClick:s,rel:`noreferrer noopener`,style:p,target:`_blank`,children:n});let m=e===`channel`?`Channel`:e===`role`?`Role`:e===`everyone`?`Server mention`:`Online mention`,h=r??(e===`everyone`?`Notifies all members with access to this channel.`:e===`here`?`Notifies all online members in this channel.`:void 0);return L(`span`,{className:`zdc-popout-anchor`,ref:u,children:[L(`button`,{"aria-expanded":c,"aria-haspopup":`dialog`,className:f,onClick:()=>{l(e=>!e),s?.()},style:p,type:`button`,children:n}),L(nu,{anchorRef:u,mode:`popover-start`,onClose:d,open:c,children:L(`aside`,{"aria-label":n,className:`zdc-mention-popover`,children:[L(`span`,{className:`zdc-mention-popover-kicker`,children:m}),L(`div`,{className:`zdc-mention-popover-title`,children:[e===`role`&&i!==void 0&&L(`span`,{"aria-hidden":`true`,className:`zdc-role-dot`,style:{backgroundColor:i}}),L(`strong`,{children:n})]}),h!==void 0&&L(`p`,{className:`zdc-mention-popover-desc`,children:h}),t!==void 0&&L(`span`,{className:`zdc-mention-popover-id`,children:[`ID: `,t]})]})})]})}function rd({label:e,details:t,showIcon:n=!0,className:r}){let[i,a]=N(!1),[o,s]=N(!1),[c,l]=N(!1),[u,d]=N(!1),f=P(null),p=F(()=>{a(!1),s(!1),l(!1)},[]);ua(()=>{d(!0)},[]);let m=n?L(`svg`,{"aria-hidden":`true`,className:`zdc-command-icon`,height:`12`,viewBox:`0 0 16 16`,width:`12`,children:[L(`circle`,{cx:`4.5`,cy:`4.5`,fill:`currentColor`,r:`2`}),L(`circle`,{cx:`11.5`,cy:`4.5`,fill:`currentColor`,r:`2`}),L(`circle`,{cx:`4.5`,cy:`11.5`,fill:`currentColor`,r:`2`}),L(`path`,{d:`M9.5 11.5a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z`,fill:`currentColor`})]}):null,h=r?`zdc-command ${r}`:`zdc-command`;if(t===void 0||t.length===0)return L(`span`,{className:h,children:[m,L(`span`,{children:e})]});let g=i||o||c;return L(`span`,{className:i?`zdc-command-wrap zdc-command-wrap-open`:`zdc-command-wrap`,ref:f,children:[L(`button`,{"aria-expanded":i,className:`${h} zdc-command-interactive`,onBlur:()=>l(!1),onClick:()=>a(e=>!e),onFocus:()=>l(!0),onMouseEnter:()=>s(!0),onMouseLeave:()=>s(!1),type:`button`,children:[m,L(`span`,{children:e})]}),!u&&L(`span`,{className:`zdc-command-tooltip`,role:`tooltip`,children:t}),L(nu,{anchorRef:f,mode:`tooltip-top`,onClose:i?p:void 0,open:u&&g,pointerEvents:`none`,children:L(`span`,{className:`zdc-command-tooltip zdc-command-tooltip-portal`,role:`tooltip`,children:t})})]})}var id=[28,52,74,40,88,66,95,48,70,32,60,82,46,76,36,58,42,24,62,78,50,34,68,44],ad=[1,1.5,2];function od(e){let t=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),n=Math.floor(t/60),r=t%60;return`${n}:${String(r).padStart(2,`0`)}`}function sd({duration:e,src:t,waveform:n=id,playbackRates:r=ad,title:i,className:a,onPlayStateChange:o,...s}){let c=function(e){if(e===void 0)return;let t=e.trim();if(!(t.length===0||rl(t))){if(!nl.test(t)||/^data:audio\//iu.test(t))return t;try{let e=new URL(t);return e.protocol===`http:`||e.protocol===`https:`||e.protocol===`blob:`?e.href:void 0}catch{}}}(t),l=da(()=>function(e){if(e===void 0)return 15;let t=e.trim().split(`:`).map(e=>Number.parseInt(e,10));if(t.some(e=>Number.isNaN(e)||e<0))return 15;if(t.length===2){let e=t[0]??0,n=t[1]??0;return Math.max(1,e*60+n)}if(t.length===3){let e=t[0]??0,n=t[1]??0,r=t[2]??0;return Math.max(1,e*3600+n*60+r)}return 15}(e),[e]),[u,d]=N(!1),[f,p]=N(0),[m,h]=N(l),[g,_]=N(0),[v,y]=N(!1),[b,x]=N(!1),[S,ee]=N(!1),C=P(null),te=P(null),w=P(null),ne=P(0);ne.current=f;let T=r.length>0?r:ad,re=T[g%T.length]??1;ua(()=>{h(l),ne.current=0,p(0),d(!1),x(!1)},[l]),ua(()=>{let e=C.current;e&&(e.playbackRate=re)},[re]),ua(()=>{let e=C.current;e&&(e.muted=v)},[v]),ua(()=>{if(!u){w.current=null;return}if(c!==void 0){let e=0,t=()=>{let n=C.current;n&&!n.paused&&(ne.current=n.currentTime,p(n.currentTime),e=window.requestAnimationFrame(t))};return e=window.requestAnimationFrame(t),()=>window.cancelAnimationFrame(e)}let e=0,t=n=>{let r=w.current??n;w.current=n;let i=(n-r)/1e3*re,a=ne.current+i;a>=m?(ne.current=m,p(m),d(!1),o?.(!1)):(ne.current=a,p(a),e=window.requestAnimationFrame(t))};return e=window.requestAnimationFrame(t),()=>window.cancelAnimationFrame(e)},[u,c,re,m,o]),ua(()=>()=>{C.current?.pause()},[]);let ie=F(e=>{let t=R(e,0,m);ne.current=t,p(t);let n=C.current;n&&c!==void 0&&Number.isFinite(n.duration)&&(n.currentTime=R(t,0,n.duration))},[c,m]),E=F(e=>{let t=te.current;if(!t)return;let n=t.getBoundingClientRect();if(n.width<=0)return;let r=R((e-n.left)/n.width,0,1);ie(r*m)},[ie,m]),ae=()=>{if(c!==void 0){let e=C.current;if(!e)return;if(x(!1),u){e.pause(),d(!1),o?.(!1);return}f>=m-.05&&(e.currentTime=0,p(0)),e.playbackRate=re,e.muted=v;let t=e.play();t===void 0?(d(!0),o?.(!0)):t.then(()=>{d(!0),o?.(!0)}).catch(()=>{d(!1),x(!0),o?.(!1)})}else u?(d(!1),o?.(!1)):(f>=m-.05&&p(0),d(!0),o?.(!0))},D=e=>{e.currentTarget.setPointerCapture(e.pointerId),ee(!0),E(e.clientX)},oe=e=>{S&&E(e.clientX)},se=e=>{S&&(e.currentTarget.hasPointerCapture(e.pointerId)&&e.currentTarget.releasePointerCapture(e.pointerId),ee(!1))},ce=e=>{e.key===`ArrowRight`||e.key===`ArrowUp`?(e.preventDefault(),ie(f+2)):e.key===`ArrowLeft`||e.key===`ArrowDown`?(e.preventDefault(),ie(f-2)):e.key===`Home`?(e.preventDefault(),ie(0)):e.key===`End`?(e.preventDefault(),ie(m)):(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),ae())},le=m>0?R(f/m,0,1):0,ue=u||f>0?od(f):e??od(m),de=od(m),O=n.map((e,t)=>({id:`bar-${t}`,level:R(e,18,100),ratio:(t+.5)/Math.max(1,n.length)}));return L(`section`,{...s,"aria-label":s[`aria-label`]??i??`Voice message`,className:a?`zdc-voice-message ${u?`zdc-voice-message-playing`:``} ${a}`:`zdc-voice-message ${u?`zdc-voice-message-playing`:``}`,children:[c!==void 0&&L(`audio`,{onEnded:()=>{d(!1),p(m),o?.(!1)},onError:()=>{d(!1),x(!0)},onLoadedMetadata:e=>{let t=e.currentTarget.duration;Number.isFinite(t)&&t>0&&h(t)},onPause:()=>{d(!1)},onPlay:()=>{d(!0)},onTimeUpdate:e=>{S||p(e.currentTarget.currentTime)},preload:`metadata`,ref:C,src:c,children:L(`track`,{kind:`captions`})}),L(`button`,{"aria-label":u?`Pause voice message`:`Play voice message`,"aria-pressed":u,className:`zdc-voice-play`,onClick:ae,type:`button`,children:u?L(`svg`,{"aria-hidden":`true`,height:`14`,viewBox:`0 0 16 16`,width:`14`,children:[L(`rect`,{fill:`currentColor`,height:`11`,rx:`1.2`,width:`3.5`,x:`3`,y:`2.5`}),L(`rect`,{fill:`currentColor`,height:`11`,rx:`1.2`,width:`3.5`,x:`9.5`,y:`2.5`})]}):L(`svg`,{"aria-hidden":`true`,height:`14`,viewBox:`0 0 16 16`,width:`14`,children:L(`path`,{d:`M4.2 2.4 13.4 8l-9.2 5.6V2.4Z`,fill:`currentColor`})})}),L(`div`,{"aria-label":`Audio progress`,"aria-valuemax":Math.round(m),"aria-valuemin":0,"aria-valuenow":Math.round(f),"aria-valuetext":`${od(f)} of ${de}`,className:S?`zdc-voice-wave zdc-voice-wave-scrubbing`:`zdc-voice-wave`,onKeyDown:ce,onPointerCancel:se,onPointerDown:D,onPointerMove:oe,onPointerUp:se,ref:te,role:`slider`,tabIndex:0,children:O.map(e=>L(`span`,{className:le>0&&e.ratio<=le?`zdc-voice-bar zdc-voice-bar-played`:`zdc-voice-bar`,style:{height:`${e.level}%`}},e.id))}),L(`span`,{className:`zdc-voice-duration`,title:b?`Unable to play audio source`:`${od(f)} / ${de}`,children:b?`Err`:ue}),T.length>1&&L(`button`,{"aria-label":`Playback speed ${re}x`,className:`zdc-voice-speed`,onClick:()=>_(e=>(e+1)%T.length),title:`Change playback speed`,type:`button`,children:[re,`x`]}),c!==void 0&&L(`button`,{"aria-label":v?`Unmute audio`:`Mute audio`,"aria-pressed":v,className:v?`zdc-voice-mute zdc-voice-mute-active`:`zdc-voice-mute`,onClick:()=>y(e=>!e),title:v?`Unmute`:`Mute`,type:`button`,children:v?L(`svg`,{"aria-hidden":`true`,height:`16`,viewBox:`0 0 24 24`,width:`16`,children:L(`path`,{d:`M11 5 6 9H3v6h3l5 4V5Zm5.5 4.5 4 4m0-4-4 4`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2`})}):L(`svg`,{"aria-hidden":`true`,height:`16`,viewBox:`0 0 24 24`,width:`16`,children:L(`path`,{d:`M11 5 6 9H3v6h3l5 4V5Zm4.5 3.5a5 5 0 0 1 0 7m2.8-9.8a9 9 0 0 1 0 12.6`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`2`})})})]})}var cd=new WeakMap;function ld(e,t=2e3,n){if(!n&&typeof document>`u`)return!1;let r=function(e,t){let n=t.getElementById(e);if(n instanceof HTMLElement)return n;let r=t.querySelectorAll(`[data-zdc-message-id]`);for(let t of r)if(t.getAttribute(`data-zdc-message-id`)===e)return t;return null}(e,n??document);if(!r)return!1;let i=typeof window<`u`&&typeof window.matchMedia==`function`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;r.scrollIntoView({behavior:i?`auto`:`smooth`,block:`center`});let a=cd.get(r);a!==void 0&&window.clearTimeout(a),r.classList.remove(`zdc-message-jump-highlight`),r.offsetWidth,r.classList.add(`zdc-message-jump-highlight`);let o=window.setTimeout(()=>{r.classList.remove(`zdc-message-jump-highlight`),cd.delete(r)},t);return cd.set(r,o),!0}function ud({targetMessageId:e,highlightDurationMs:t=2e3,onJumpToMessage:n,onReplyClick:r,ariaLabel:i=`Jump to referenced message`,className:a,children:o}){return L(`button`,{"aria-label":i,className:a?`zdc-reply-jump ${a}`:`zdc-reply-jump`,onClick:i=>{if(e!==void 0){let r=i.currentTarget.getRootNode();ld(e,t,r instanceof ShadowRoot?r:i.currentTarget.ownerDocument),n?.(e)}r?.()},type:`button`,children:o})}function dd({className:e,children:t}){let[n,r]=N(!1);return L(`span`,{className:e?`zdc-spoiler-box ${n?`zdc-spoiler-revealed`:``} ${e}`:`zdc-spoiler-box ${n?`zdc-spoiler-revealed`:``}`,children:[L(`span`,{className:`zdc-spoiler-content`,children:t}),!n&&L(`button`,{"aria-label":`Reveal spoiler`,className:`zdc-spoiler-overlay`,onClick:()=>r(!0),type:`button`,children:L(`span`,{"aria-hidden":`true`,className:`zdc-spoiler-badge`,children:`SPOILER`})})]})}var ef=r(null);function tf({children:e}){let[t,n]=N(!1),r=F(()=>n(!0),[]);return t?null:L(ef.Provider,{value:r,children:e})}function nf({label:e,onDismiss:t}){let n=eo(ef);return L(`button`,{className:`zdc-ephemeral-dismiss`,onClick:()=>{t===void 0?n?.():t()},type:`button`,children:e})}function rf({name:e,messageCount:t,lastAuthor:n,lastAuthorAvatar:r,lastMessagePreview:i,formattedTimestamp:a,defaultOpen:o=!1,open:s,onOpenChange:c,onOpenThread:l,children:u,className:d,onClick:f,...p}){let m=eo(cl),[h,g]=N(o),_=s??h,v=u!==void 0,y=v||l!==void 0||c!==void 0||f!==void 0,b=I(r),x=()=>{let e=!_;s===void 0&&v&&g(e),c?.(e),l?.()},S=L(A,{children:[L(`div`,{className:`zdc-thread-top`,children:[L(`span`,{"aria-hidden":`true`,className:`zdc-thread-hash`,children:L(`svg`,{"aria-hidden":`true`,height:`15`,viewBox:`0 0 24 24`,width:`15`,children:L(`path`,{d:`M5.43 21a1 1 0 0 1-.97-1.24l1-4H3a1 1 0 1 1 0-2h2.96l1-4H4a1 1 0 1 1 0-2h3.46l1-4.24a1 1 0 1 1 1.94.48L9.52 8h4.96l1-4.24a1 1 0 1 1 1.94.48L16.54 8H20a1 1 0 1 1 0 2h-3.96l-1 4H19a1 1 0 1 1 0 2h-4.46l-1 4.24a1 1 0 1 1-1.94-.48L12.48 16H7.52l-1 4.24a1 1 0 0 1-.97.76h-.12ZM9.02 10l-1 4h4.96l1-4H9.02Z`,fill:`currentColor`})})}),L(`strong`,{className:`zdc-thread-name`,children:e}),t!==void 0&&L(`span`,{className:`zdc-thread-count`,children:t}),y&&L(`span`,{"aria-hidden":`true`,className:_?`zdc-thread-chevron zdc-thread-chevron-open`:`zdc-thread-chevron`,children:`›`})]}),(n!==void 0||i!==void 0)&&L(`div`,{className:`zdc-thread-preview`,children:[b!==void 0&&!b.startsWith(`attachment://`)&&L(`img`,{alt:``,className:`zdc-thread-avatar`,src:b}),n!==void 0&&L(`strong`,{children:n}),i!==void 0&&L(`span`,{className:`zdc-thread-preview-text`,children:i}),a!==void 0&&L(`time`,{children:a})]})]});return L(`div`,{...p,className:d?`zdc-thread-wrap ${_?`zdc-thread-wrap-open`:``} ${d}`:`zdc-thread-wrap ${_?`zdc-thread-wrap-open`:``}`,children:[y?L(`button`,{"aria-expanded":v?_:void 0,className:`zdc-thread-card zdc-thread-card-interactive`,onClick:e=>{x(),f?.(e)},type:`button`,children:S}):L(`div`,{className:`zdc-thread-card`,children:S}),v&&(_||m)&&L(`section`,{"aria-label":typeof e==`string`?`${e} thread`:`Thread`,className:`zdc-thread-panel`,hidden:!_,children:[L(`header`,{className:`zdc-thread-panel-header`,children:[L(`div`,{className:`zdc-thread-panel-title`,children:[L(`span`,{"aria-hidden":`true`,children:`#`}),L(`strong`,{children:e}),t!==void 0&&L(`span`,{className:`zdc-thread-panel-count`,children:t})]}),L(`button`,{"aria-label":`Close thread`,className:`zdc-thread-panel-close`,onClick:x,type:`button`,children:`✕`})]}),L(`div`,{className:`zdc-thread-panel-messages`,children:u})]})]})}function af(e,t,n){let r=e*1e3;if(!Number.isFinite(new Date(r).getTime()))return``;let i=n?.locale??`en-US`,a=n?.timeZone??`UTC`;if(t===`R`&&n?.referenceTime){let e=(r-n.referenceTime.getTime())/1e3;for(let[t,n]of[[`year`,31536e3],[`month`,2592e3],[`day`,86400],[`hour`,3600],[`minute`,60],[`second`,1]])if(Math.abs(e)>=n||t===`second`)return new Intl.RelativeTimeFormat(i).format(Math.round(e/n),t)}return new Intl.DateTimeFormat(i,{timeZone:a,...{t:{timeStyle:`short`},T:{timeStyle:`medium`},d:{dateStyle:`short`},D:{dateStyle:`long`},F:{dateStyle:`full`,timeStyle:`short`},s:{dateStyle:`short`,timeStyle:`short`},S:{dateStyle:`short`,timeStyle:`medium`}}[t??`f`]??{dateStyle:`long`,timeStyle:`short`}}).format(r)}function z(e,t,n=!1){let r=[],i=e,a=0;for(;i.length>0;){let o=/^`([^`]+)`/.exec(i);if(o){r.push(L(`code`,{className:`zdc-md-code`,children:o[1]},a++)),i=i.slice(o[0].length);continue}let s=!n&&/^<?https?:\/\/[^\s<>]+>?/i.exec(i);if(s){let e=s[0],t=e.startsWith(`<`)&&e.endsWith(`>`),n=t?e.slice(1,-1):e.replace(/[.,!?;:>]+$/u,``);n.endsWith(`)`)&&!n.includes(`(`)&&(n=n.slice(0,-1));let o=/^https?:\/\//i.test(n)?al(n):void 0;if(o){r.push(L(`a`,{href:o,rel:`noreferrer noopener`,target:`_blank`,children:n},a++)),i=i.slice(t?e.length:n.length);continue}}let c=!n&&/^\[([^\]]+)]\(((?:https?|discord):\/\/[^\s)]+)\)/.exec(i);if(c){let e=al(c[2]);r.push(e===void 0?L(`span`,{children:c[1]},a++):L(`a`,{href:e,rel:`noreferrer noopener`,target:`_blank`,children:z(c[1]??``,t,!0)},a++)),i=i.slice(c[0].length);continue}let l=/^<(a?):([a-zA-Z0-9_]{1,32}):(\d{1,20})>/.exec(i);if(l){let e=l[1]===`a`,t=l[2]??`emoji`,n=l[3]??``,o=e?`gif`:`webp`;r.push(L(`img`,{alt:`:${t}:`,className:e?`zdc-custom-emoji zdc-custom-emoji-animated`:`zdc-custom-emoji`,src:`https://cdn.discordapp.com/emojis/${n}.${o}?size=48&quality=lossless`},a++)),i=i.slice(l[0].length);continue}let u=/^<t:(-?\d{1,13})(?::([tTdDfFsSR]))?>/.exec(i);if(u){let e=Number(u[1]);r.push(L(`time`,{className:`zdc-time`,children:af(e,u[2],t)},a++)),i=i.slice(u[0].length);continue}let d=/^<(@!?|@&|#)(\d{1,20})>/.exec(i);if(d){let e=d[1]??`@`,n=d[2]??``,o=e===`#`?`channel`:e===`@&`?`role`:`user`,s=o===`channel`?`#`:`@`,c=t?.resolveMention?.({type:o,id:n}),l=c?.label===void 0?`${s}${n}`:c.label.startsWith(s)?c.label:`${s}${c.label}`;if(o===`user`){let e=l.startsWith(`@`)?l.slice(1):l,i=c?.profile??{displayName:e,username:e,tag:`ID: ${n}`,status:`offline`};r.push(L(td,{userId:n,...t?.onMentionClick!==void 0&&{onTriggerClick:()=>t.onMentionClick?.({type:`user`,id:n,label:l})},profile:i,trigger:l,triggerClassName:`zdc-mention zdc-mention-interactive zdc-mention-user`},a++))}else{let e=al(c?.url),i=ol(c?.color);r.push(k(nd,{...i!==void 0&&{color:i},...c?.description!==void 0&&{description:c.description},...e!==void 0&&{href:e},id:n,key:a++,kind:o,label:l,...t?.onMentionClick!==void 0&&{onTriggerClick:()=>t.onMentionClick?.({type:o,id:n,label:l})}}))}i=i.slice(d[0].length);continue}let f=/^@(everyone|here)\b/.exec(i);if(f){let e=f[1]===`here`?`here`:`everyone`,n=f[0];r.push(L(nd,{kind:e,label:n,...t?.onMentionClick!==void 0&&{onTriggerClick:()=>t.onMentionClick?.({type:e,id:void 0,label:n})}},a++)),i=i.slice(f[0].length);continue}let p=/^\*\*\*(.+?)\*\*\*/.exec(i);if(p){r.push(L(`strong`,{children:L(`em`,{children:z(p[1]??``,t,n)})},a++)),i=i.slice(p[0].length);continue}let m=/^\*\*(.+?)\*\*/.exec(i);if(m){r.push(L(`strong`,{children:z(m[1]??``,t,n)},a++)),i=i.slice(m[0].length);continue}let h=/^\*(.+?)\*/.exec(i)??(i[1]!==`_`&&!/[\p{L}\p{N}]/u.test(e[e.length-i.length-1]??``)?/^_(?!\s)(.+?)(?<!\s)_(?![\p{L}\p{N}_])/u.exec(i):null);if(h){r.push(L(`em`,{children:z(h[1]??``,t,n)},a++)),i=i.slice(h[0].length);continue}let g=/^~~(.+?)~~/.exec(i);if(g){r.push(L(`s`,{children:z(g[1]??``,t,n)},a++)),i=i.slice(g[0].length);continue}let _=/^\|\|(.+?)\|\|/.exec(i);if(_){r.push(L(`label`,{className:`zdc-inline-spoiler-box`,children:[L(`input`,{"aria-label":`Reveal spoiler`,className:`zdc-spoiler-toggle`,type:`checkbox`}),L(`span`,{className:`zdc-inline-spoiler`,children:z(_[1]??``,t,n)})]},a++)),i=i.slice(_[0].length);continue}let v=/^__(.+?)__/.exec(i);if(v){r.push(L(`u`,{children:z(v[1]??``,t,n)},a++)),i=i.slice(v[0].length);continue}let y=/^\\(.)/s.exec(i);if(y){r.push(y[1]??``),i=i.slice(y[0].length);continue}let b=i.slice(1).search(/[`[*~_|\\<@]|\bhttps?:\/\//i);if(b===-1){r.push(i);break}r.push(i.slice(0,b+1)),i=i.slice(b+1)}return r.length===1?r[0]:r}function of(e){return/^[-*+]\s+/.test(e)}function sf(e){return/^\d+\.\s+/.test(e)}function cf(e,t){if(!t||!/^(?:js|javascript|ts|typescript|json|jsonc)$/i.test(t))return e;let n=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\x60(?:\\.|[^\x60\\])*\x60|\b(?:0x[\da-f]+|\d+(?:\.\d+)?(?:e[+-]?\d+)?)\b|[a-z_$][\w$]*|[=+*/!?<>%-]+/gi,r=[],i=0;for(let t of e.matchAll(n)){let n=t[0],a=t.index,o=a+n.length,s;n.startsWith(`//`)||n.startsWith(`/*`)?s=`comment`:/^["'\x60]/.test(n)?s=/^\s*:/.test(e.slice(o))?`property`:`string`:/^\d/.test(n)?s=`number`:/^(?:const|let|var|function|return|if|else|switch|case|break|continue|for|while|of|in|import|from|export|default|new|class|extends|async|await|throw|try|catch|finally|type|interface|enum|as|typeof|instanceof)$/.test(n)?s=`keyword`:/^[=+*/!?<>%-]/.test(n)?s=`operator`:n===`console`?s=`builtin`:(e[a-1]===`.`||/^\s*[:(]/.test(e.slice(o)))&&(s=`property`),s&&(r.push(e.slice(i,a),L(`span`,{className:`zdc-code-${s}`,children:n},a)),i=o)}return r.push(e.slice(i)),r}function lf(e,t){let n=e.split(`
`),r=[],i=0,a=0;for(;a<n.length;){let e=n[a]??``;if(e.startsWith("```")){let t=e.slice(3).trim().match(/^[a-z0-9_+#-]{1,32}$/i)?.[0],o=[];for(a+=1;a<n.length&&!(n[a]??``).startsWith("```");)o.push(n[a]??``),a+=1;a<n.length&&(a+=1),r.push(L(`pre`,{className:`zdc-md-codeblock`,children:L(`code`,{"data-language":t,children:cf(o.join(`
`),t)})},i++));continue}let o=/^(#{1,3})\s+(.+)$/.exec(e);if(o){let e=o[1]?.length??1,n=`h${e}`;r.push(L(n,{className:`zdc-md-h${e}`,children:z(o[2]??``,t)},i++)),a+=1}else{if(e.startsWith(`>>> `)){let o=[{lineNo:a,text:e.slice(4)}];for(let e=a+1;e<n.length;e+=1)o.push({lineNo:e,text:n[e]??``});r.push(L(`blockquote`,{className:`zdc-md-blockquote`,children:o.map(e=>L(`span`,{className:`zdc-md-line`,children:z(e.text,t)},`${e.lineNo}:${e.text}`))},i++));break}if(e.startsWith(`> `)){let e=[];for(;a<n.length&&(n[a]??``).startsWith(`> `);)e.push({lineIndex:a,text:(n[a]??``).slice(2)}),a+=1;r.push(L(`blockquote`,{className:`zdc-md-blockquote`,children:e.map(e=>L(`span`,{className:`zdc-md-line`,children:z(e.text,t)},`${e.lineIndex}:${e.text}`))},i++))}else if(of(e)||sf(e)){let o=sf(e),s=[];for(;a<n.length&&(o?sf(n[a]??``):of(n[a]??``));)s.push({lineIndex:a,text:(n[a]??``).replace(o?/^\d+\.\s+/:/^[-*+]\s+/,``)}),a+=1;let c=o?`ol`:`ul`;r.push(L(c,{className:`zdc-md-list`,children:s.map(e=>L(`li`,{children:z(e.text,t)},`${e.lineIndex}:${e.text}`))},i++))}else e.startsWith(`-# `)?r.push(L(`span`,{className:`zdc-md-subtext`,children:z(e.slice(3),t)},i++)):e.trim()===``?r.push(L(`span`,{"aria-hidden":`true`,className:`zdc-md-break`},i++)):r.push(L(`span`,{className:`zdc-md-line`,children:z(e,t)},i++)),a+=1}}return r}var uf=Symbol(`@cordkit/react/serializer-definition`),df={AsyncNode:`ASYNC_NODE`,InvalidChild:`INVALID_CHILD`,InvalidText:`INVALID_TEXT`,UnsupportedElement:`UNSUPPORTED_ELEMENT`},ep=class extends Error{code;path;constructor(e,t,n){super(`${n} at ${t}`),this.name=`ComponentSerializationError`,this.code=e,this.path=t}};function tp(e){return`type`in e}function np(e){return`__kind`in e&&e.__kind===`collapsible_item`}function rp(e){return`__kind`in e&&e.__kind===`overflow_menu_group`}var ip=new Map;function B(e){let t=t=>e.render(t);Object.defineProperty(t,"displayName",{value:e.displayName});let n={displayName:e.displayName,serialize:(t,n,r)=>e.serialize(t,n,r)};return Object.defineProperty(t,uf,{value:n}),ip.set(t,n),t}function V(...e){return e.filter(e=>typeof e==`string`&&e.length>0).join(` `)}function ap(e,t){return new ep(df.InvalidChild,e,t)}function op(e){return tp(e)?e.type===T.ActionRow||e.type===T.Section||e.type===T.TextDisplay||e.type===T.MediaGallery||e.type===T.File||e.type===T.Separator:!1}function sp(e){return tp(e)?op(e)||e.type===T.Collapsible:!1}function cp(e,t){let n=I(e);return n===void 0||!n.startsWith(`attachment://`)?n:I(t?.(n))}function lp(e){if(e!=null){if(e.id!==void 0&&e.id!==null){let t=e.animated===!0?`gif`:`webp`;return L(`img`,{alt:e.name??``,className:`zdc-button-emoji zdc-button-custom-emoji`,src:`https://cdn.discordapp.com/emojis/${e.id}.${t}?size=32&quality=lossless`})}return e.name===void 0||e.name===null?void 0:L(`span`,{className:`zdc-button-emoji`,children:e.name})}}function up({spoiler:e,children:t,className:n}){return e===!0?L(dd,{...n!==void 0&&{className:n},children:t}):L(A,{children:t})}var dp=B({displayName:`Container`,render:({children:e,className:t,accentColor:n,spoiler:r,"aria-label":i})=>{let a=typeof n==`number`?{"--zdc-container-accent":`#${n.toString(16).padStart(6,`0`)}`}:void 0,o=L(`section`,{"aria-label":i,className:V(`zdc-container`,typeof n==`number`&&`zdc-container-accented`,t),style:a,children:e});return r?L(up,{className:`zdc-spoiler-container`,spoiler:!0,children:o}):o},serialize:({children:e,id:t,accentColor:n,spoiler:r},i,a)=>{let o=i.serialize(e,`${a}.children`),s=[];for(let[e,t]of o.entries()){if(!sp(t))throw ap(`${a}.children[${e}]`,`Invalid Container child`);s.push(t)}return le({components:s,...t!==void 0&&{id:t},...n!==void 0&&{accentColor:n},...r!==void 0&&{spoiler:r}})}}),em=B({displayName:`TextDisplay`,render:({children:e,content:t,markdownOptions:n,resolveMention:r,onMentionClick:i,className:a,"aria-label":o})=>L(`section`,{"aria-label":o,className:V(`zdc-text-display`,a),children:e??(typeof t==`string`?lf(t,{...n,...r!==void 0&&{resolveMention:r},...i!==void 0&&{onMentionClick:i}}):t)}),serialize:({children:e,content:t,id:n},r,a)=>i(t??r.text(e,`${a}.children`),{...n!==void 0&&{id:n}})}),tm=B({displayName:`Thumbnail`,render:({media:e,description:t,spoiler:n,size:r,resolveAttachmentUrl:i,className:a,"aria-label":o})=>{let s=cp(e.url,i),c=r===void 0?`zdc-thumbnail-size-0`:`zdc-thumbnail-size-${r}`,l=s===void 0?L(`div`,{"aria-label":o??t??`Unavailable thumbnail`,className:V(`zdc-thumbnail`,c,`zdc-media-fallback`,a),role:`img`,children:t??`Media unavailable`}):L(`img`,{alt:t??``,className:V(`zdc-thumbnail`,c,a),height:e.height??void 0,src:s,width:e.width??void 0});return n?L(up,{className:V(`zdc-spoiler-thumbnail`,c),spoiler:!0,children:l}):l},serialize:({media:e,id:t,description:n,spoiler:r,size:i})=>at({media:e,...t!==void 0&&{id:t},...n!==void 0&&{description:n},...r!==void 0&&{spoiler:r},...i!==void 0&&{size:i}})}),nm=B({displayName:`Section`,render:({children:e,accessory:t,className:n,"aria-label":r})=>L(`section`,{"aria-label":r,className:V(`zdc-section`,n),children:[L(`div`,{className:`zdc-section-content`,children:e}),L(`div`,{className:`zdc-section-accessory`,children:t})]}),serialize:({children:e,accessory:t,id:n},r,i)=>{let a=r.serialize(e,`${i}.children`),o=a.filter(e=>tp(e)&&e.type===T.TextDisplay);if(o.length!==a.length)throw ap(`${i}.children`,`Section children must be TextDisplay components`);let c=r.serialize(t,`${i}.accessory`),l=c[0];if(c.length!==1||l===void 0||!tp(l)||l.type!==T.Button&&l.type!==T.Thumbnail&&l.type!==T.OverflowMenu)throw ap(`${i}.accessory`,`Section requires one Button, Thumbnail, or OverflowMenu accessory`);return s({components:o,accessory:l,...n!==void 0&&{id:n}})}}),rm=B({displayName:`CollapsibleItem`,render:({label:e,description:t,expanded:n,children:r,className:i,onOpenChange:a})=>L(`details`,{className:V(`zdc-collapsible-item`,i),open:n,onToggle:a&&(e=>a(e.currentTarget.open)),children:[L(`summary`,{className:`zdc-collapsible-summary`,children:[L(`span`,{className:`zdc-collapsible-heading`,children:[L(`strong`,{className:`zdc-collapsible-label`,children:e}),t!==void 0&&L(`span`,{className:`zdc-collapsible-description`,children:t})]}),L(`span`,{"aria-hidden":`true`,className:`zdc-collapsible-chevron`})]}),L(`div`,{className:`zdc-collapsible-body`,children:r})]}),serialize:({label:e,description:t,expanded:n,children:r},i,a)=>{let o=i.serialize(r,`${a}.children`),s=[];for(let[e,t]of o.entries()){if(!op(t))throw ap(`${a}.children[${e}]`,`Invalid CollapsibleItem child; nested Containers and Collapsibles are not allowed`);s.push(t)}return{__kind:`collapsible_item`,item:S({label:e,...t!==void 0&&{description:t},...n!==void 0&&{expanded:n},components:s})}}}),im=B({displayName:`Collapsible`,render:({children:e,className:t,"aria-label":n})=>L(`section`,{"aria-label":n??`Collapsible section`,className:V(`zdc-collapsible`,t),children:e}),serialize:({children:e,id:t},n,r)=>{let i=n.serialize(e,`${r}.children`),a=[];for(let[e,t]of i.entries()){if(!np(t))throw ap(`${r}.children[${e}]`,`Collapsible children must be CollapsibleItem components`);a.push(t.item)}return ee({items:a,...t!==void 0&&{id:t}})}}),am=B({displayName:`MenuActionItem`,render:e=>{let t=li(e),n=t.style??E.Default,r=V(`zdc-overflow-item`,n===E.Danger&&`zdc-overflow-item-danger`,n===E.Link&&`zdc-overflow-item-link`,e.className),i=e.onClick===void 0&&e.onComponentInteraction===void 0?void 0:n=>{e.onClick?.(n),e.onComponentInteraction?.(t)},a=L(A,{children:[lp(t.emoji),L(`span`,{className:`zdc-overflow-item-text`,children:[L(`span`,{className:`zdc-overflow-item-label`,children:t.label}),t.description!==void 0&&L(`span`,{className:`zdc-overflow-item-description`,children:t.description})]}),t.style===E.Link&&L(`span`,{"aria-hidden":`true`,className:`zdc-overflow-link-arrow`,children:`↗`})]});if(t.style===E.Link){let n=al(t.url);return L(`a`,{"aria-disabled":t.disabled||n===void 0,"aria-label":e[`aria-label`]??t.label,className:r,href:t.disabled?void 0:n,...!t.disabled&&n!==void 0&&i!==void 0&&{onClick:i},rel:`noreferrer noopener`,role:`menuitem`,target:`_blank`,children:a})}return L(`button`,{"aria-label":e[`aria-label`]??t.label,className:r,disabled:t.disabled,...i!==void 0&&{onClick:i},role:`menuitem`,type:`button`,children:a})},serialize:e=>li(e)}),om=B({displayName:`OverflowMenuGroup`,render:({label:e,children:t,className:n})=>L(`fieldset`,{className:V(`zdc-overflow-group`,n),children:[e!==void 0&&L(`legend`,{className:`zdc-overflow-group-label`,children:e}),t]}),serialize:({label:e,children:t},n,r)=>{let i=n.serialize(t,`${r}.children`),a=[];for(let[e,t]of i.entries()){if(!tp(t)||t.type!==T.MenuActionItem)throw ap(`${r}.children[${e}]`,`OverflowMenuGroup children must be MenuActionItem components`);a.push(t)}return{__kind:`overflow_menu_group`,group:te({...e!==void 0&&{label:e},components:a})}}}),sm=B({displayName:`OverflowMenu`,render:({children:e,triggerLabel:t,defaultOpen:n,className:r,"aria-label":i})=>L(cu,{className:r,...n!==void 0&&{defaultOpen:n},triggerLabel:i??t??`More actions`,children:e}),serialize:({children:e,id:t},n,r)=>{let i=n.serialize(e,`${r}.children`),a=[];for(let[e,t]of i.entries()){if(!rp(t))throw ap(`${r}.children[${e}]`,`OverflowMenu children must be OverflowMenuGroup components`);a.push(t.group)}return l({groups:a,...t!==void 0&&{id:t}})}}),cm=B({displayName:`MediaGallery`,render:({items:e,resolveAttachmentUrl:t,className:n,"aria-label":r})=>L(`section`,{"aria-label":r??`Media gallery`,className:V(`zdc-media-gallery`,`zdc-media-gallery-count-${e.length}`,n),children:e.map(e=>{let n=cp(e.media.url,t),r=`${e.media.url}:${e.description??``}:${e.media.attachment_id??``}`,i=L(A,{children:[n===void 0?L(`div`,{className:`zdc-media-fallback`,children:e.description??`Media unavailable`}):L(`img`,{alt:e.description??``,className:`zdc-gallery-image`,src:n}),e.description!==void 0&&e.description!==null&&L(`span`,{"aria-hidden":`true`,className:`zdc-gallery-alt`,children:`ALT`})]});return L(`figure`,{className:`zdc-gallery-item`,style:function(e){if(!(typeof e.width!=`number`||typeof e.height!=`number`||e.width<=0||e.height<=0))return{"--zdc-gallery-aspect":`${e.width} / ${e.height}`}}(e.media),children:e.spoiler?L(up,{className:`zdc-spoiler-fill`,spoiler:!0,children:i}):i},r)})}),serialize:({items:e,id:t})=>se({items:e,...t!==void 0&&{id:t}})}),lm=B({displayName:`File`,render:({file:e,previewText:t,spoiler:n,name:r,size:i,resolveAttachmentUrl:a,className:o,"aria-label":s})=>{let c=cp(e.url,a),l=L(`span`,{className:`zdc-file-details`,children:[L(`strong`,{children:r??function(e,t){return e.content_type??e.attachment_id??t}(e,`Attachment`)}),i!==void 0&&L(`small`,{children:function(e){return e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(2)} KB`:e<0x40000000?`${(e/1048576).toFixed(2)} MB`:`${(e/0x40000000).toFixed(2)} GB`}(i)})]}),u=L(`section`,{"aria-label":s??r??`Attached file`,className:V(`zdc-file`,t!==void 0&&`zdc-file-preview`,o),children:[t!==void 0&&L(`pre`,{children:L(`code`,{children:t})}),L(`span`,{"aria-hidden":`true`,className:`zdc-file-icon`}),c===void 0?l:L(`a`,{href:c,rel:`noreferrer noopener`,target:`_blank`,children:l})]});return n?L(up,{className:`zdc-spoiler-file`,spoiler:!0,children:u}):u},serialize:({file:e,id:t,spoiler:n,name:r,size:i})=>ce({file:e,...t!==void 0&&{id:t},...n!==void 0&&{spoiler:n},...r!==void 0&&{name:r},...i!==void 0&&{size:i}})}),um=B({displayName:`Separator`,render:({divider:e=!0,spacing:t,className:n,"aria-label":r})=>e?L(`hr`,{"aria-label":r,className:V(`zdc-separator`,t===2&&`zdc-separator-large`,n)}):L(`div`,{className:V(`zdc-separator`,t===2&&`zdc-separator-large`,n),role:`presentation`}),serialize:({id:e,divider:t,spacing:n})=>c({...e!==void 0&&{id:e},...t!==void 0&&{divider:t},...n!==void 0&&{spacing:n}})}),dm=B({displayName:`ActionRow`,render:({children:e,className:t,"aria-label":n})=>L(`section`,{"aria-label":n,className:V(`zdc-action-row`,t),children:e}),serialize:({children:e,id:t},n,r)=>{let i=n.serialize(e,`${r}.children`),a=[],o=[];for(let[e,t]of i.entries()){if(!tp(t))throw ap(`${r}.children[${e}]`,`Invalid ActionRow child`);if(t.type===T.Button||t.type===T.OverflowMenu)a.push(t);else if(t.type===T.StringSelect||t.type===T.UserSelect||t.type===T.RoleSelect||t.type===T.MentionableSelect||t.type===T.ChannelSelect)o.push(t);else throw ap(`${r}.children[${e}]`,`Invalid ActionRow child`)}let s=o[0];if(o.length===1&&s!==void 0&&a.length===0)return w([s],...t===void 0?[]:[{id:t}]);if(o.length>0)throw ap(`${r}.children`,`ActionRow cannot mix buttons/overflow menus and selects`);return w(a,...t===void 0?[]:[{id:t}])}});function eh(e,t){return t===void 0?b(e):e.style===D.Link?b({...e,label:t}):e.style===D.Premium?b(e):b({...e,label:t})}var th=B({displayName:`Button`,render:e=>{let t=e.style===D.Premium?`Premium`:e.label??e.children,n=eh(e,e.style===D.Premium?void 0:typeof t==`string`||typeof t==`number`?String(t):e.label),r=V(`zdc-button`,`zdc-button-${n.style}`,e.className),i=e.onClick===void 0&&e.onComponentInteraction===void 0?void 0:t=>{e.onClick?.(t),e.onComponentInteraction?.(n)};if(n.style===D.Link){let a=al(n.url);return L(`a`,{"aria-disabled":n.disabled||a===void 0,"aria-label":e[`aria-label`]??n.label,className:r,href:n.disabled?void 0:a,...!n.disabled&&a!==void 0&&i!==void 0&&{onClick:i},rel:`noreferrer noopener`,target:`_blank`,children:[lp(n.emoji),L(`span`,{children:t??`Link`}),L(`span`,{"aria-hidden":`true`,className:`zdc-button-external`,children:`↗`})]})}return L(`button`,{"aria-label":e[`aria-label`]??n.label??`Discord button`,className:r,disabled:n.disabled,...i!==void 0&&{onClick:i},type:`button`,children:[lp(n.emoji),L(`span`,{children:t??(n.style===D.Premium?`Premium`:`Button`)})]})},serialize:(e,t,n)=>e.style===D.Premium?eh(e,void 0):eh(e,e.label??(e.children===void 0?void 0:t.text(e.children,`${n}.children`)))});function nh({component:e,className:t,ariaLabel:n,ariaLabelledBy:r,ariaDescribedBy:i,onValueChange:a,onComponentInteraction:o}){let s=function(e){if(e.type===T.StringSelect)return e.options.map(e=>({value:e.value,label:e.label,...e.description!==void 0&&{description:e.description},...e.emoji!==void 0&&{emoji:lp(e.emoji)},...e.default===!0&&{defaultSelected:!0}}));let t=(e.default_values??[]).map(e=>({value:e.id,label:e.type===`channel`?`#channel-${e.id.slice(-4)}`:e.type===`role`?`@role-${e.id.slice(-4)}`:`@user-${e.id.slice(-4)}`,description:`ID: ${e.id}`,defaultSelected:!0,...e.type===`role`&&{dotColor:`#5865f2`}}));return t.length>0?t:e.type===T.UserSelect?[{value:`preview_user_1`,label:`@Alex`,description:`alex_dev`,emoji:`👤`},{value:`preview_user_2`,label:`@Taylor`,description:`taylor`,emoji:`👤`},{value:`preview_user_3`,label:`@ZombieBot`,description:`APP`,emoji:`🤖`}]:e.type===T.RoleSelect?[{value:`preview_role_1`,label:`Moderator`,description:`Staff role`,dotColor:`#5865f2`},{value:`preview_role_2`,label:`VIP`,description:`Supporter role`,dotColor:`#f0b232`},{value:`preview_role_3`,label:`Member`,description:`Default role`,dotColor:`#57f287`}]:e.type===T.ChannelSelect?[{value:`preview_ch_1`,label:`#general`,description:`Text channel`},{value:`preview_ch_2`,label:`#mod-logs`,description:`Moderation log channel`},{value:`preview_ch_3`,label:`#announcements`,description:`Announcement channel`}]:[{value:`preview_ment_1`,label:`@Alex`,description:`User`,emoji:`👤`},{value:`preview_ment_2`,label:`Moderator`,description:`Role`,dotColor:`#5865f2`},{value:`preview_ment_3`,label:`Member`,description:`Role`,dotColor:`#57f287`}]}(e),c=(e.max_values??1)>1,l=t=>{a?.(t),e.required===void 0&&o?.(e,t)};return L(lu,{...i!==void 0&&{ariaDescribedBy:i},...n!==void 0&&{ariaLabel:n},...r!==void 0&&{ariaLabelledBy:r},...t!==void 0&&{className:t},customId:e.custom_id,...e.disabled!==void 0&&{disabled:e.disabled},...e.max_values!==void 0&&{maxValues:e.max_values},...e.min_values!==void 0&&{minValues:e.min_values},multiple:c,onValueChange:l,options:s,placeholder:e.placeholder??`Make a selection`,...e.required!==void 0&&{required:e.required}})}var rh=B({displayName:`StringSelect`,render:e=>L(nh,{ariaDescribedBy:e[`aria-describedby`],ariaLabel:e[`aria-label`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,component:u(e),onChange:e.onChange,onComponentInteraction:e.onComponentInteraction,onValueChange:e.onValueChange}),serialize:e=>u(e)}),ih=B({displayName:`UserSelect`,render:e=>L(nh,{ariaDescribedBy:e[`aria-describedby`],ariaLabel:e[`aria-label`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,component:h(e),onChange:e.onChange,onComponentInteraction:e.onComponentInteraction,onValueChange:e.onValueChange}),serialize:e=>h(e)}),ah=B({displayName:`RoleSelect`,render:e=>L(nh,{ariaDescribedBy:e[`aria-describedby`],ariaLabel:e[`aria-label`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,component:C(e),onChange:e.onChange,onComponentInteraction:e.onComponentInteraction,onValueChange:e.onValueChange}),serialize:e=>C(e)}),oh=B({displayName:`MentionableSelect`,render:e=>L(nh,{ariaDescribedBy:e[`aria-describedby`],ariaLabel:e[`aria-label`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,component:p(e),onChange:e.onChange,onComponentInteraction:e.onComponentInteraction,onValueChange:e.onValueChange}),serialize:e=>p(e)}),sh=B({displayName:`ChannelSelect`,render:e=>L(nh,{ariaDescribedBy:e[`aria-describedby`],ariaLabel:e[`aria-label`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,component:x(e),onChange:e.onChange,onComponentInteraction:e.onComponentInteraction,onValueChange:e.onValueChange}),serialize:e=>x(e)});function ch({label:e,description:t,children:n,className:r}){let i=to(),a=`${i}-label`,o=t===void 0?void 0:`${i}-description`,s=tl(n)&&n.type===rg,c=tl(n)&&n.props.required===!0,l=tl(n)?function(e){return tl(e)?ci.apply(null,arguments):e}(n,{"aria-labelledby":a,...o!==void 0&&{"aria-describedby":o}}):n;return s?L(`div`,{className:V(`zdc-label`,`zdc-label-inline-checkbox`,r),children:[l,L(`div`,{className:`zdc-label-inline-text`,children:[L(`span`,{className:`zdc-label-title`,id:a,children:e}),t!==void 0&&L(`span`,{className:`zdc-label-description`,id:o,children:t})]})]}):L(`div`,{className:V(`zdc-label`,r),children:[L(`span`,{className:`zdc-label-title`,id:a,children:[e,c&&L(`span`,{"aria-hidden":`true`,className:`zdc-label-required`,children:`*`})]}),t!==void 0&&L(`span`,{className:`zdc-label-description`,id:o,children:t}),l]})}var lh=B({displayName:`Label`,render:e=>L(ch,{...e}),serialize:({label:e,description:t,id:n,children:r},i,a)=>{let o=i.serialize(r,`${a}.children`),s=o[0];if(o.length!==1||s===void 0||!function(e){return tp(e)?e.type===T.TextInput||e.type===T.StringSelect||e.type===T.UserSelect||e.type===T.RoleSelect||e.type===T.MentionableSelect||e.type===T.ChannelSelect||e.type===T.FileUpload||e.type===T.RadioGroup||e.type===T.CheckboxGroup||e.type===T.Checkbox||e.type===T.ColorPicker:!1}(s))throw ap(`${a}.children`,`Label requires exactly one supported modal input child`);return ur({label:e,component:s,...n!==void 0&&{id:n},...t!==void 0&&{description:t}})}}),uh=B({displayName:`TextInput`,render:e=>{let t=o(e),n={"aria-describedby":e[`aria-describedby`],"aria-label":e[`aria-label`]??(e[`aria-labelledby`]===void 0?t.placeholder:void 0),"aria-labelledby":e[`aria-labelledby`],className:V(`zdc-input`,e.className),defaultValue:t.value,maxLength:t.max_length,minLength:t.min_length,placeholder:t.placeholder,required:t.required};return t.style===2?L(`textarea`,{...n,onChange:e.onChange}):L(`input`,{...n,onChange:e.onChange,type:`text`})},serialize:e=>o(e)}),dh=B({displayName:`FileUpload`,render:e=>{let t=f(e);return L(su,{onFilesChange:e.onFilesChange,accept:t.file_types?.join(`,`),ariaDescribedBy:e[`aria-describedby`],ariaLabel:e[`aria-label`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,maxValues:t.max_values,multiple:(t.max_values??1)>1,required:t.required})},serialize:e=>f(e)});function eg({onChange:e,legend:t,hideLegend:n,name:r,options:i,multiple:a,className:o,ariaLabelledBy:s,ariaDescribedBy:c}){let l=to(),u=a?r:`${r}-${l}`;return L(`fieldset`,{"aria-describedby":c,"aria-labelledby":s,className:V(`zdc-choice-group`,a?`zdc-checkbox-group`:`zdc-radio-group`,o),children:[L(`legend`,{className:n?`zdc-sr-only`:void 0,children:t}),i.map(t=>L(`label`,{className:`zdc-choice`,children:[L(`input`,{className:a?`zdc-choice-checkbox`:`zdc-choice-radio`,defaultChecked:t.default,onChange:e,name:u,type:a?`checkbox`:`radio`,value:t.value}),L(`span`,{className:`zdc-choice-text`,children:[L(`strong`,{children:t.label}),t.description!==void 0&&L(`small`,{children:t.description})]})]},t.value))]})}var tg=B({displayName:`RadioGroup`,render:e=>{let t=ae(e);return L(eg,{onChange:e.onChange,ariaDescribedBy:e[`aria-describedby`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,hideLegend:e.legend===void 0&&e[`aria-labelledby`]!==void 0,legend:e.legend??e[`aria-label`]??`Choose one`,multiple:!1,name:t.custom_id,options:t.options})},serialize:e=>ae(e)}),ng=B({displayName:`CheckboxGroup`,render:e=>{let t=ne(e);return L(eg,{onChange:e.onChange,ariaDescribedBy:e[`aria-describedby`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,hideLegend:e.legend===void 0&&e[`aria-labelledby`]!==void 0,legend:e.legend??e[`aria-label`]??`Choose options`,multiple:!0,name:t.custom_id,options:t.options})},serialize:e=>ne(e)}),rg=B({displayName:`Checkbox`,render:e=>{let t=ie(e),n=e.label===void 0&&e[`aria-labelledby`]!==void 0;return L(`label`,{className:V(`zdc-checkbox`,e.className),children:[L(`input`,{"aria-describedby":e[`aria-describedby`],"aria-label":e[`aria-label`],"aria-labelledby":e[`aria-labelledby`],defaultChecked:t.default,onChange:e.onChange,type:`checkbox`}),L(`span`,{className:n?`zdc-sr-only`:void 0,children:e.label??t.custom_id})]})},serialize:e=>ie(e)}),ig=B({displayName:`ColorPicker`,render:e=>{let t=_(e);return L(iu,{onValueChange:e.onValueChange,ariaDescribedBy:e[`aria-describedby`],ariaLabel:e[`aria-label`],ariaLabelledBy:e[`aria-labelledby`],className:e.className,customId:t.custom_id,defaultColor:t.default,onChange:e.onChange,required:t.required})},serialize:e=>_(e)});function ag({path:e}){return L(`div`,{className:`zdc-unknown-component`,children:[`Unsupported component at `,e]})}function H(e,t){return{success:!1,component:e,path:t}}function U(e){return{success:!0,value:e}}function W(e){return e}function G(e){return typeof e==`object`&&!!e}function K(e){return Array.isArray(e)}function og(e,t,n){return typeof e==`number`&&Number.isInteger(e)&&e>=t&&e<=n}var sg=e.IsExplicitContent|e.IsGoreContent|e.IsSelfHarmContent;function q(e,t,n){return typeof e==`string`&&e.length>=t&&e.length<=n}function cg(e){for(let t of e){let e=t.charCodeAt(0);if(e<=32||e===127)return!0}return!1}function lg(e,t){if(e.length===0||e.length>t||cg(e))return!1;try{let t=new URL(e);return(t.protocol===`http:`||t.protocol===`https:`)&&t.hostname.length>0}catch{return!1}}function ug(e,t){if(lg(e,t))return!0;if(e.length===0||e.length>t||cg(e))return!1;try{let t=new URL(e);return t.protocol===`discord:`&&(t.hostname.length>0||t.pathname.length>0)}catch{return!1}}function dg(e){return typeof e==`string`&&/^[1-9]\d{0,19}$/u.test(e)&&BigInt(e)<=18446744073709551615n}function J(e,t,n){return G(e)?e.type===t?e.id!==void 0&&!og(e.id,0,0xffffffff)?H(e.id,`${n}.id`):U(e):H(e.type,`${n}.type`):H(e,n)}function Y(e,t,n){let r=e[t];return r!==void 0&&typeof r!=`boolean`?H(r,`${n}.${t}`):void 0}function X(e,t,n,r,i,a=!1){let o=e[t];if(!(o===void 0||a&&o===null))return og(o,n,r)?void 0:H(o,`${i}.${t}`)}function Z(e,t,n,r,i,a=!1){let o=e[t];if(!(o===void 0||a&&o===null))return q(o,n,r)?void 0:H(o,`${i}.${t}`)}function e_(e,t){if(!G(e))return H(e,t);if(e.id!==void 0&&e.id!==null&&!dg(e.id))return H(e.id,`${t}.id`);if(e.name!==void 0&&e.name!==null&&typeof e.name!=`string`)return H(e.name,`${t}.name`);let n=Y(e,`animated`,t);return n===void 0?(e.id===void 0||e.id===null)&&(e.name===void 0||e.name===null)?H(e,t):U(e):n}function t_(e,t){if(!G(e))return H(e,t);if(typeof e.url!=`string`||!function(e){if(!e.startsWith(`attachment://`))return!1;let t=e.slice(13);return t.length>0&&!cg(t)&&!/[/?#]/u.test(t)}(e.url)&&!lg(e.url,2048))return H(e.url,`${t}.url`);if(e.proxy_url!==void 0&&(typeof e.proxy_url!=`string`||!lg(e.proxy_url,2048)))return H(e.proxy_url,`${t}.proxy_url`);for(let n of[`height`,`width`]){let r=X(e,n,0,0x7fffffff,t,!0);if(r!==void 0)return r}let n=Z(e,`placeholder`,0,2048,t,!0);if(n!==void 0)return n;let r=X(e,`placeholder_version`,0,0x7fffffff,t,!0);if(r!==void 0)return r;let i=Z(e,`content_type`,1,255,t,!0);if(i!==void 0)return i;if(e.flags!==void 0&&!function(e){return e===y.None||e===y.IsAnimated}(e.flags))return H(e.flags,`${t}.flags`);if(e.content_scan_metadata!==void 0){if(!G(e.content_scan_metadata))return H(e.content_scan_metadata,`${t}.content_scan_metadata`);let n=e.content_scan_metadata.flags;if(typeof n!=`number`||!Number.isInteger(n)||n<0||(n&~sg)!==0)return H(n,`${t}.content_scan_metadata.flags`)}return e.attachment_id!==void 0&&!dg(e.attachment_id)?H(e.attachment_id,`${t}.attachment_id`):U(W(e))}function n_(e,t){let n=J(e,T.Button,t);if(!n.success)return n;let r=n.value;if(!og(r.style,D.Primary,D.Premium))return H(r.style,`${t}.style`);let i=Y(r,`disabled`,t);if(i!==void 0)return i;let a=Z(r,`label`,1,80,t);if(a!==void 0)return a;if(r.emoji!==void 0){let e=e_(r.emoji,`${t}.emoji`);if(!e.success)return e}if(r.style===D.Link){if(typeof r.url!=`string`||!ug(r.url,512))return H(r.url,`${t}.url`);if(r.custom_id!==void 0)return H(r.custom_id,`${t}.custom_id`);if(r.sku_id!==void 0)return H(r.sku_id,`${t}.sku_id`)}else if(r.style===D.Premium){if(!dg(r.sku_id))return H(r.sku_id,`${t}.sku_id`);for(let e of[`custom_id`,`url`,`label`,`emoji`])if(r[e]!==void 0)return H(r[e],`${t}.${e}`)}else{if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);if(r.url!==void 0)return H(r.url,`${t}.url`);if(r.sku_id!==void 0)return H(r.sku_id,`${t}.sku_id`)}return r.style!==D.Premium&&r.label===void 0&&r.emoji===void 0?H(r,t):U(W(r))}function r_(e,t){let n=J(e,T.MenuActionItem,t);if(!n.success)return n;let r=n.value;if(!q(r.label,1,80))return H(r.label,`${t}.label`);let i=Z(r,`description`,1,100,t);if(i!==void 0)return i;let a=Y(r,`disabled`,t);if(a!==void 0)return a;if(r.emoji!==void 0){let e=e_(r.emoji,`${t}.emoji`);if(!e.success)return e}let o=r.style??E.Default;if(o!==E.Default&&o!==E.Danger&&o!==E.Link)return H(r.style,`${t}.style`);if(o===E.Link){if(typeof r.url!=`string`||!ug(r.url,512))return H(r.url,`${t}.url`);if(r.custom_id!==void 0)return H(r.custom_id,`${t}.custom_id`)}else{if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);if(r.url!==void 0)return H(r.url,`${t}.url`)}return U(W(r))}function i_(e,t){if(!G(e))return H(e,t);let n=Z(e,`label`,1,80,t);if(n!==void 0)return n;if(!K(e.components)||e.components.length<1||e.components.length>8)return H(e.components,`${t}.components`);for(let[n,r]of e.components.entries()){let e=r_(r,`${t}.components[${n}]`);if(!e.success)return e}return U(W(e))}function a_(e,t){let n=J(e,T.OverflowMenu,t);if(!n.success)return n;let r=n.value.groups;if(!K(r)||r.length<1||r.length>8)return H(r,`${t}.groups`);let i=0;for(let[e,n]of r.entries()){let r=i_(n,`${t}.groups[${e}]`);if(!r.success)return r;i+=r.value.components.length}return i>8?H(r,`${t}.groups`):U(W(n.value))}function o_(e,t){if(!G(e))return H(e,t);if(!q(e.label,1,100))return H(e.label,`${t}.label`);if(!q(e.value,1,100))return H(e.value,`${t}.value`);let n=Z(e,`description`,1,100,t);if(n!==void 0)return n;let r=Y(e,`default`,t);if(r!==void 0)return r;if(e.emoji!==void 0){let n=e_(e.emoji,`${t}.emoji`);if(!n.success)return n}}function s_(e,t,n){if(!G(e))return H(e,t);if(e.type!==T.StringSelect&&e.type!==T.UserSelect&&e.type!==T.RoleSelect&&e.type!==T.MentionableSelect&&e.type!==T.ChannelSelect)return H(e.type,`${t}.type`);let r=e.type,i=J(e,r,t);if(!i.success)return i;let a=i.value;if(!q(a.custom_id,1,100))return H(a.custom_id,`${t}.custom_id`);let o=Z(a,`placeholder`,1,150,t);if(o!==void 0)return o;let s=X(a,`min_values`,0,25,t);if(s!==void 0)return s;let c=X(a,`max_values`,1,25,t);if(c!==void 0)return c;if(typeof a.min_values==`number`&&typeof a.max_values==`number`&&a.min_values>a.max_values)return H(a.min_values,`${t}.min_values`);let l=typeof a.min_values==`number`?a.min_values:1,u=typeof a.max_values==`number`?a.max_values:1,d=Y(a,`disabled`,t);if(d!==void 0)return d;let f=Y(a,`required`,t);if(f!==void 0)return f;if(n===`message`&&a.required!==void 0)return H(a.required,`${t}.required`);if(n===`modal`&&a.disabled!==void 0)return H(a.disabled,`${t}.disabled`);if(a.type===T.StringSelect){if(!K(a.options)||a.options.length<1||a.options.length>25)return H(a.options,`${t}.options`);let e=new Set,n=0;for(let[r,i]of a.options.entries()){let a=`${t}.options[${r}]`,o=o_(i,a);if(o!==void 0)return o;if(G(i)&&typeof i.value==`string`){if(e.has(i.value))return H(i.value,`${a}.value`);e.add(i.value),i.default===!0&&(n+=1)}}if(typeof a.min_values==`number`&&a.min_values>a.options.length)return H(a.min_values,`${t}.min_values`);if(typeof a.max_values==`number`&&a.max_values>a.options.length)return H(a.max_values,`${t}.max_values`);if(n>0&&(n<l||n>u))return H(a.options,`${t}.options`);if(a.default_values!==void 0)return H(a.default_values,`${t}.default_values`)}else{if(a.options!==void 0)return H(a.options,`${t}.options`);let e=function(e,t,n){if(e.default_values!==void 0){if(!K(e.default_values)||e.default_values.length>25)return H(e.default_values,`${n}.default_values`);for(let[r,i]of e.default_values.entries()){let e=`${n}.default_values[${r}]`;if(!G(i))return H(i,e);if(!dg(i.id))return H(i.id,`${e}.id`);if(!(t===T.UserSelect&&i.type===`user`||t===T.RoleSelect&&i.type===`role`||t===T.MentionableSelect&&(i.type===`user`||i.type===`role`)||t===T.ChannelSelect&&i.type===`channel`))return H(i.type,`${e}.type`)}}}(a,r,t);if(e!==void 0)return e;let n=K(a.default_values)?a.default_values.length:0;if(n>0&&(n<l||n>u))return H(a.default_values,`${t}.default_values`);if(a.type===T.ChannelSelect&&a.channel_types!==void 0){if(!K(a.channel_types)||a.channel_types.length<1||a.channel_types.length>25)return H(a.channel_types,`${t}.channel_types`);for(let[e,n]of a.channel_types.entries())if(!og(n,0,255))return H(n,`${t}.channel_types[${e}]`)}else if(a.type!==T.ChannelSelect&&a.channel_types!==void 0)return H(a.channel_types,`${t}.channel_types`)}return U(W(a))}function c_(e,t){let n=J(e,T.TextDisplay,t);return n.success?q(n.value.content,1,4e3)?U(W(n.value)):H(n.value.content,`${t}.content`):n}function l_(e,t){if(!G(e))return H(e,t);let n=t_(e.media,`${t}.media`);if(!n.success)return n;let r=Z(e,`description`,1,1024,t,!0);if(r!==void 0)return r;let i=Y(e,`spoiler`,t);return i===void 0?U(W(e)):i}function u_(e,t){if(!G(e))return H(e,t);if(!q(e.label,1,100))return H(e.label,`${t}.label`);let n=Z(e,`description`,1,100,t,!0);if(n!==void 0)return n;let r=Y(e,`expanded`,t);if(r!==void 0)return r;if(!K(e.components)||e.components.length<1||e.components.length>39)return H(e.components,`${t}.components`);for(let[n,r]of e.components.entries()){let e=d_(r,`${t}.components[${n}]`,{allowContainer:!1,allowCollapsible:!1});if(!e.success)return e}return U(W(e.description===null?{...e,description:void 0}:e))}function d_(e,t,n={allowContainer:!0,allowCollapsible:!0}){if(!G(e))return H(e,t);if(e.type===T.ActionRow){let n=J(e,T.ActionRow,t);if(!n.success)return n;let r=n.value.components;if(!K(r)||r.length<1||r.length>5)return H(r,`${t}.components`);let i=r[0];if(!G(i))return H(i,`${t}.components[0]`);let a=i.type===T.Button||i.type===T.OverflowMenu;if(!a&&r.length!==1)return H(r,`${t}.components`);for(let[e,n]of r.entries()){let r=`${t}.components[${e}]`;if(!G(n)||a!==(n.type===T.Button||n.type===T.OverflowMenu))return H(n,r);let i=n.type===T.Button?n_(n,r):n.type===T.OverflowMenu?a_(n,r):s_(n,r,`message`);if(!i.success)return i}return U(W(n.value))}if(e.type===T.Collapsible)return n.allowCollapsible?function(e,t){let n=J(e,T.Collapsible,t);if(!n.success)return n;if(!K(n.value.items)||n.value.items.length<1||n.value.items.length>10)return H(n.value.items,`${t}.items`);for(let[e,r]of n.value.items.entries()){let n=u_(r,`${t}.items[${e}]`);if(!n.success)return n}return U(W(n.value))}(e,t):H(e,t);if(e.type===T.Section){let n=J(e,T.Section,t);if(!n.success)return n;let r=n.value.components;if(!K(r)||r.length<1||r.length>3)return H(r,`${t}.components`);for(let[e,n]of r.entries()){let r=c_(n,`${t}.components[${e}]`);if(!r.success)return r}let i=function(e,t){return G(e)?e.type===T.Button?n_(e,t):e.type===T.Thumbnail?function(e,t){let n=J(e,T.Thumbnail,t);if(!n.success)return n;let r=t_(n.value.media,`${t}.media`);if(!r.success)return r;let i=Z(n.value,`description`,1,1024,t,!0);if(i!==void 0)return i;let a=Y(n.value,`spoiler`,t);if(a!==void 0)return a;let o=X(n.value,`size`,re.LargeResponsive,re.Small,t);return o===void 0?U(W(n.value)):o}(e,t):e.type===T.OverflowMenu?a_(e,t):H(e.type,`${t}.type`):H(e,t)}(n.value.accessory,`${t}.accessory`);return i.success?U(W(n.value)):i}if(e.type===T.TextDisplay)return c_(e,t);if(e.type===T.MediaGallery){let n=J(e,T.MediaGallery,t);if(!n.success)return n;if(!K(n.value.items)||n.value.items.length<1||n.value.items.length>10)return H(n.value.items,`${t}.items`);for(let[e,r]of n.value.items.entries()){let n=l_(r,`${t}.items[${e}]`);if(!n.success)return n}return U(W(n.value))}if(e.type===T.File){let n=J(e,T.File,t);if(!n.success)return n;let r=t_(n.value.file,`${t}.file`);if(!r.success)return r;let i=Y(n.value,`spoiler`,t);if(i!==void 0)return i;let a=Z(n.value,`name`,1,255,t);if(a!==void 0)return a;let o=X(n.value,`size`,0,2**53-1,t);return o===void 0?U(W(n.value)):o}if(e.type===T.Separator){let n=J(e,T.Separator,t);if(!n.success)return n;let r=Y(n.value,`divider`,t);return r===void 0?n.value.spacing!==void 0&&n.value.spacing!==1&&n.value.spacing!==2?H(n.value.spacing,`${t}.spacing`):U(W(n.value)):r}if(e.type===T.Container){if(!n.allowContainer)return H(e,t);let r=J(e,T.Container,t);if(!r.success)return r;if(!K(r.value.components)||r.value.components.length===0)return H(r.value.components,`${t}.components`);let i=X(r.value,`accent_color`,0,0xffffff,t,!0);if(i!==void 0)return i;let a=Y(r.value,`spoiler`,t);if(a!==void 0)return a;for(let[e,n]of r.value.components.entries()){let r=d_(n,`${t}.components[${e}]`,{allowContainer:!1,allowCollapsible:!0});if(!r.success)return r}return U(W(r.value))}return H(e.type,`${t}.type`)}function e1(e,t){return`${e.type}:${e.id??`none`}:${t}`}function t1(e,t){let n=e.components[0],r=n===void 0?`empty`:`${n.type}:${n.id??`none`}`;return`${e.label}:${r}:${t}`}function n1(e,t){return G(e)&&typeof e.type==`number`?`${e.type}:${typeof e.id==`number`?e.id:`none`}:${t}`:`unknown:${t}`}function r1(e,t,n){let r={...n!==void 0&&{onComponentInteraction:e=>function(e,t){e.style===D.Link||e.style===D.Premium?t?.({component:e,customId:void 0}):t?.({component:e,customId:e.custom_id})}(e,n)}},i=e1(e,t);return e.style===D.Link?k(th,{...r,...e.disabled!==void 0&&{disabled:e.disabled},...e.emoji!==void 0&&{emoji:e.emoji},...e.id!==void 0&&{id:e.id},...e.label!==void 0&&{label:e.label},key:i,style:e.style,url:e.url}):e.style===D.Premium?k(th,{...r,...e.disabled!==void 0&&{disabled:e.disabled},...e.id!==void 0&&{id:e.id},key:i,skuId:e.sku_id,style:e.style}):k(th,{...r,...e.disabled!==void 0&&{disabled:e.disabled},...e.emoji!==void 0&&{emoji:e.emoji},...e.id!==void 0&&{id:e.id},...e.label!==void 0&&{label:e.label},customId:e.custom_id,key:i,style:e.style})}function i1(e,t,n){let r=e1(e,t);return k(sm,{...e.id!==void 0&&{id:e.id},key:r},e.groups.map((e,r)=>k(om,{...e.label!==void 0&&{label:e.label},key:function(e,t){let n=e.components[0],r=n===void 0?`empty`:n.style===E.Link?n.url:n.custom_id;return`${e.label??`group`}:${r}:${t}`}(e,`${t}.groups[${r}]`)},e.components.map((e,i)=>function(e,t,n){let r={...n!==void 0&&{onComponentInteraction:e=>function(e,t){e.style===E.Link?t?.({component:e,customId:void 0}):t?.({component:e,customId:e.custom_id})}(e,n)},...e.description!==void 0&&{description:e.description},...e.disabled!==void 0&&{disabled:e.disabled},...e.emoji!==void 0&&{emoji:e.emoji},...e.id!==void 0&&{id:e.id}},i=e1(e,t);return e.style===E.Link?k(am,{...r,key:i,label:e.label,style:E.Link,url:e.url}):k(am,{...r,...e.style!==void 0&&{style:e.style},customId:e.custom_id,key:i,label:e.label})}(e,`${t}.groups[${r}].components[${i}]`,n)))))}function a1(e,t,n,r){let i={...e.required===void 0?e.disabled===void 0?{}:{disabled:e.disabled}:{required:e.required},...r&&{onValueChange:r},...n!==void 0&&{onComponentInteraction:(e,t)=>n({component:e,customId:e.custom_id,values:t})},...e.id!==void 0&&{id:e.id},...e.max_values!==void 0&&{maxValues:e.max_values},...e.min_values!==void 0&&{minValues:e.min_values},...e.placeholder!==void 0&&{placeholder:e.placeholder}},a=e1(e,t);switch(e.type){case T.StringSelect:return k(rh,{...i,customId:e.custom_id,key:a,options:e.options});case T.UserSelect:return k(ih,{...i,...e.default_values!==void 0&&{defaultValues:e.default_values},customId:e.custom_id,key:a});case T.RoleSelect:return k(ah,{...i,...e.default_values!==void 0&&{defaultValues:e.default_values},customId:e.custom_id,key:a});case T.MentionableSelect:return k(oh,{...i,...e.default_values!==void 0&&{defaultValues:e.default_values},customId:e.custom_id,key:a});case T.ChannelSelect:return k(sh,{...i,...e.channel_types!==void 0&&{channelTypes:e.channel_types},...e.default_values!==void 0&&{defaultValues:e.default_values},customId:e.custom_id,key:a})}}function o1(e,t,n,r){return e.type===T.Button?r1(e,t,n):e.type===T.OverflowMenu?i1(e,t,n):L(tm,{...e.description!==void 0&&{description:e.description},...e.id!==void 0&&{id:e.id},...e.size!==void 0&&{size:e.size},...e.spoiler!==void 0&&{spoiler:e.spoiler},...r!==void 0&&{resolveAttachmentUrl:r},media:e.media})}function s1({component:e,path:t=`component`,onCollapsibleChange:n,onInteraction:r,markdownOptions:i,onMentionClick:a,resolveAttachmentUrl:o,resolveMention:s,fallback:c=ag}){let l=d_(e,t);if(!l.success)return c({component:l.component,path:l.path});let u=l.value;switch(u.type){case T.ActionRow:return L(dm,{...u.id!==void 0&&{id:u.id},children:u.components.map((e,n)=>e.type===T.Button?r1(e,`${t}.components[${n}]`,r):e.type===T.OverflowMenu?i1(e,`${t}.components[${n}]`,r):a1(e,`${t}.components[${n}]`,r))});case T.Collapsible:return L(im,{...u.id!==void 0&&{id:u.id},children:u.items.map((e,l)=>k(rm,{...n&&{onOpenChange:t=>n(e.label,t)},...e.description!==void 0&&{description:e.description},...e.expanded!==void 0&&{expanded:e.expanded},key:t1(e,`${t}.items[${l}]`),label:e.label},e.components.map((e,u)=>L(s1,{component:e,fallback:c,...n&&{onCollapsibleChange:n},...r!==void 0&&{onInteraction:r},...i&&{markdownOptions:i},...a!==void 0&&{onMentionClick:a},...o!==void 0&&{resolveAttachmentUrl:o},...s!==void 0&&{resolveMention:s},path:`${t}.items[${l}].components[${u}]`},e1(e,`${t}.items[${l}].components[${u}]`)))))});case T.Section:return L(nm,{accessory:o1(u.accessory,`${t}.accessory`,r,o),...u.id!==void 0&&{id:u.id},children:u.components.map((e,n)=>k(em,{content:e.content,...e.id!==void 0&&{id:e.id},key:e1(e,`${t}.components[${n}]`),...i&&{markdownOptions:i},...a!==void 0&&{onMentionClick:a},...s!==void 0&&{resolveMention:s}}))});case T.TextDisplay:return L(em,{content:u.content,...u.id!==void 0&&{id:u.id},...i&&{markdownOptions:i},...a!==void 0&&{onMentionClick:a},...s!==void 0&&{resolveMention:s}});case T.MediaGallery:return L(cm,{...u.id!==void 0&&{id:u.id},...o!==void 0&&{resolveAttachmentUrl:o},items:u.items});case T.File:return L(lm,{file:u.file,...u.id!==void 0&&{id:u.id},...u.name!==void 0&&{name:u.name},...u.size!==void 0&&{size:u.size},...u.spoiler!==void 0&&{spoiler:u.spoiler},...o!==void 0&&{resolveAttachmentUrl:o}});case T.Separator:return L(um,{...u.divider!==void 0&&{divider:u.divider},...u.id!==void 0&&{id:u.id},...u.spacing!==void 0&&{spacing:u.spacing}});case T.Container:return L(dp,{...u.accent_color!==void 0&&{accentColor:u.accent_color},...u.id!==void 0&&{id:u.id},...u.spoiler!==void 0&&{spoiler:u.spoiler},children:u.components.map((e,l)=>L(s1,{component:e,fallback:c,...n&&{onCollapsibleChange:n},...r!==void 0&&{onInteraction:r},...i&&{markdownOptions:i},...a!==void 0&&{onMentionClick:a},...o!==void 0&&{resolveAttachmentUrl:o},...s!==void 0&&{resolveMention:s},path:`${t}.components[${l}]`},e1(e,`${t}.components[${l}]`)))})}}function c1({components:e,className:t,theme:n,onCollapsibleChange:r,onInteraction:i,markdownOptions:a,onMentionClick:o,resolveAttachmentUrl:s,resolveMention:c,fallback:l=ag}){let u=e;return L(`div`,{className:t===void 0?`zdc-components`:`zdc-components ${t}`,"data-theme":d(n),style:{...ue(n)},children:K(u)?u.map((e,t)=>L(s1,{component:e,fallback:l,...r&&{onCollapsibleChange:r},...i!==void 0&&{onInteraction:i},...a&&{markdownOptions:a},...o!==void 0&&{onMentionClick:o},...s!==void 0&&{resolveAttachmentUrl:s},...c!==void 0&&{resolveMention:c},path:`components[${t}]`},n1(e,`components[${t}]`))):l({component:u,path:`components`})})}function l1(e,t,n,r){if(!K(e)||e.length<t||e.length>10)return H(e,r);let i=new Set,a=0;for(let[t,n]of e.entries()){let e=`${r}[${t}]`;if(!G(n))return H(n,e);if(!q(n.label,1,100))return H(n.label,`${e}.label`);if(!q(n.value,1,100))return H(n.value,`${e}.value`);let o=Z(n,`description`,1,100,e);if(o!==void 0)return o;let s=Y(n,`default`,e);if(s!==void 0)return s;if(i.has(n.value))return H(n.value,`${e}.value`);i.add(n.value),n.default===!0&&(a+=1)}return!n&&a>1?H(e,r):U(a)}function u1(e,t){let n=J(e,T.TextInput,t);if(!n.success)return n;let r=n.value;if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);if(r.style!==v.Short&&r.style!==v.Paragraph)return H(r.style,`${t}.style`);let i=X(r,`min_length`,0,4e3,t);if(i!==void 0)return i;let a=X(r,`max_length`,1,4e3,t);if(a!==void 0)return a;if(typeof r.min_length==`number`&&typeof r.max_length==`number`&&r.min_length>r.max_length)return H(r.min_length,`${t}.min_length`);let o=Y(r,`required`,t);if(o!==void 0)return o;let s=Z(r,`value`,0,4e3,t);if(s!==void 0)return s;let c=Z(r,`placeholder`,1,100,t);return c===void 0?U(W(r)):c}function d1(e,t){let n=J(e,T.FileUpload,t);if(!n.success)return n;let r=n.value;if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);let i=X(r,`min_values`,0,10,t);if(i!==void 0)return i;let a=X(r,`max_values`,1,10,t);if(a!==void 0)return a;let o=Y(r,`required`,t);if(o!==void 0)return o;let s=typeof r.min_values==`number`?r.min_values:1;if(s>(typeof r.max_values==`number`?r.max_values:1)||s===0&&r.required!==!1)return H(r.min_values,`${t}.min_values`);if(r.file_types!==void 0){if(!K(r.file_types)||r.file_types.length<1||r.file_types.length>10)return H(r.file_types,`${t}.file_types`);for(let[e,n]of r.file_types.entries())if(typeof n!=`string`||!/^(image|video|audio|\.[a-z0-9][a-z0-9.+_-]*)$/i.test(n))return H(n,`${t}.file_types[${e}]`)}return U(W(r))}function e0(e,t){let n=J(e,T.RadioGroup,t);if(!n.success)return n;let r=n.value;if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);let i=Y(r,`required`,t);if(i!==void 0)return i;let a=l1(r.options,2,!1,`${t}.options`);return a.success?U(W(r)):a}function t0(e,t){let n=J(e,T.CheckboxGroup,t);if(!n.success)return n;let r=n.value;if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);let i=Y(r,`required`,t);if(i!==void 0)return i;let a=l1(r.options,1,!0,`${t}.options`);if(!a.success)return a;let o=K(r.options)?r.options.length:0,s=X(r,`min_values`,0,10,t);if(s!==void 0)return s;let c=X(r,`max_values`,1,10,t);if(c!==void 0)return c;let l=typeof r.min_values==`number`?r.min_values:1,u=typeof r.max_values==`number`?r.max_values:o;return l>u||l>o?H(r.min_values,`${t}.min_values`):u>o?H(r.max_values,`${t}.max_values`):l===0&&r.required!==!1?H(r.min_values,`${t}.min_values`):a.value>0&&(a.value<l||a.value>u)?H(r.options,`${t}.options`):U(W(r))}function n0(e,t){let n=J(e,T.Checkbox,t);if(!n.success)return n;let r=n.value;if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);let i=Y(r,`default`,t);return i===void 0?U(W(r)):i}function r0(e,t){let n=J(e,T.ColorPicker,t);if(!n.success)return n;let r=n.value;if(!q(r.custom_id,1,100))return H(r.custom_id,`${t}.custom_id`);let i=Y(r,`required`,t);if(i!==void 0)return i;let a=X(r,`default`,0,0xffffff,t);return a===void 0?U(W(r)):a}function i0({onValueChange:e,component:t,path:n=`component`,markdownOptions:r,onMentionClick:i,resolveMention:a,fallback:o=ag}){let s=function(e,t){return G(e)?e.type===T.TextDisplay?c_(e,t):e.type===T.Label?function(e,t){let n=J(e,T.Label,t);if(!n.success)return n;let r=n.value;if(!q(r.label,1,45))return H(r.label,`${t}.label`);let i=Z(r,`description`,1,100,t);if(i!==void 0)return i;let a=function(e,t){if(!G(e))return H(e,t);switch(e.type){case T.TextInput:return u1(e,t);case T.StringSelect:case T.UserSelect:case T.RoleSelect:case T.MentionableSelect:case T.ChannelSelect:return s_(e,t,`modal`);case T.FileUpload:return d1(e,t);case T.RadioGroup:return e0(e,t);case T.CheckboxGroup:return t0(e,t);case T.Checkbox:return n0(e,t);case T.ColorPicker:return r0(e,t);default:return H(e.type,`${t}.type`)}}(r.component,`${t}.component`);return a.success?U(W(r)):a}(e,t):H(e.type,`${t}.type`):H(e,t)}(t,n);if(!s.success)return o({component:s.component,path:s.path});let c=s.value;return c.type===T.TextDisplay?L(em,{content:c.content,...c.id!==void 0&&{id:c.id},...r&&{markdownOptions:r},...i!==void 0&&{onMentionClick:i},...a!==void 0&&{resolveMention:a}}):L(lh,{...c.description!==void 0&&{description:c.description},...c.id!==void 0&&{id:c.id},label:c.label,children:function(e,t,n){switch(e.type){case T.TextInput:return L(uh,{...n&&{onChange:t=>n(e,t.currentTarget.value)},customId:e.custom_id,...e.id!==void 0&&{id:e.id},...e.max_length!==void 0&&{maxLength:e.max_length},...e.min_length!==void 0&&{minLength:e.min_length},...e.placeholder!==void 0&&{placeholder:e.placeholder},...e.required!==void 0&&{required:e.required},style:e.style,...e.value!==void 0&&{value:e.value}});case T.StringSelect:case T.UserSelect:case T.RoleSelect:case T.MentionableSelect:case T.ChannelSelect:return a1(e,t,void 0,n&&(t=>n(e,t)));case T.FileUpload:return L(dh,{...n&&{onFilesChange:t=>n(e,t)},customId:e.custom_id,...e.file_types!==void 0&&{fileTypes:e.file_types},...e.id!==void 0&&{id:e.id},...e.max_values!==void 0&&{maxValues:e.max_values},...e.min_values!==void 0&&{minValues:e.min_values},...e.required!==void 0&&{required:e.required}});case T.RadioGroup:return L(tg,{...n&&{onChange:t=>n(e,t.currentTarget.value)},customId:e.custom_id,...e.id!==void 0&&{id:e.id},options:e.options,...e.required!==void 0&&{required:e.required}});case T.CheckboxGroup:return L(ng,{...n&&{onChange:t=>n(e,t.currentTarget.value)},customId:e.custom_id,...e.id!==void 0&&{id:e.id},...e.max_values!==void 0&&{maxValues:e.max_values},...e.min_values!==void 0&&{minValues:e.min_values},options:e.options,...e.required!==void 0&&{required:e.required}});case T.Checkbox:return L(rg,{...n&&{onChange:t=>n(e,t.currentTarget.checked)},customId:e.custom_id,...e.default!==void 0&&{default:e.default},...e.id!==void 0&&{id:e.id}});case T.ColorPicker:return L(ig,{...n&&{onValueChange:t=>n(e,t)},customId:e.custom_id,...e.default!==void 0&&{default:e.default},...e.id!==void 0&&{id:e.id},...e.required!==void 0&&{required:e.required}})}}(c.component,`${n}.component`,e)})}function a0({onValueChange:e,components:t,className:n,theme:r,markdownOptions:i,onMentionClick:a,resolveMention:o,fallback:s=ag}){let c=t;return L(`div`,{className:n===void 0?`zdc-components`:`zdc-components ${n}`,"data-theme":d(r),style:{...ue(r)},children:K(c)?c.map((t,n)=>k(i0,{...e&&{onValueChange:e},component:t,fallback:s,key:n1(t,`components[${n}]`),...i&&{markdownOptions:i},...a!==void 0&&{onMentionClick:a},...o!==void 0&&{resolveMention:o},path:`components[${n}]`})):s({component:c,path:`components`})})}function o0(e){return e===void 0?null:L(ed,{tag:e})}function Q(...e){return e.filter(e=>typeof e==`string`&&e.length>0).join(` `)}function s0({children:e,className:t,theme:n,...r}){return L(`div`,{...r,className:Q(`zdc-root`,`zdc-messages`,t),"data-theme":d(n),style:{...r.style,...ue(n)},children:e})}function c0({title:e,appIcon:t,appIconLoading:n,appName:r,submissionNotice:i,showCloseButton:a=!0,submitLabel:o=`Submit`,cancelLabel:s=`Cancel`,onClose:c,onCancel:l,onSubmit:u,theme:f,children:p,className:m,...h}){let g=I(t),_=i===void 0?r===void 0?void 0:L(A,{children:[`This form will be submitted to `,L(`strong`,{children:r}),`. Do not share passwords or other sensitive information.`]}):i;return L(`section`,{...h,"aria-label":typeof e==`string`?e:`Discord modal`,className:Q(`zdc-root`,`zdc-modal`,m),"data-theme":d(f),style:{...h.style,...ue(f)},role:`dialog`,children:[L(`header`,{className:`zdc-modal-header`,children:[L(`div`,{className:`zdc-modal-header-title`,children:[g!==void 0&&!g.startsWith(`attachment://`)&&L(`img`,{alt:``,className:`zdc-modal-app-icon`,height:24,loading:n,src:g,width:24}),L(`h2`,{className:`zdc-modal-title`,children:e})]}),a&&L(`button`,{"aria-label":`Close`,className:`zdc-modal-close`,onClick:c??l,type:`button`,children:`✕`})]}),L(`div`,{className:`zdc-modal-body`,children:[_!==void 0&&L(`div`,{className:`zdc-modal-notice`,children:[L(`span`,{"aria-hidden":`true`,className:`zdc-modal-notice-icon`,children:`▲`}),L(`span`,{children:_})]}),p]}),L(`footer`,{className:`zdc-modal-footer`,children:[L(`button`,{className:`zdc-button zdc-button-2 zdc-modal-btn`,onClick:l??c,type:`button`,children:s}),L(`button`,{className:`zdc-button zdc-button-1 zdc-modal-btn`,onClick:u,type:`button`,children:o})]})]})}function l0({children:e,className:t,...n}){return L(`div`,{...n,className:Q(`zdc-date-divider`,t),children:L(`span`,{children:e})})}var u0={join:`→`,pin:`📌`,boost:`✦`,thread:`🧵`,call:`📞`,leave:`←`,channel:`#`,stage:`🎙`,moderation:`🛡`,poll:`▥`,notice:`ⓘ`};function d0({type:e=`join`,author:t,authorProfile:n,guildTag:r,roleColor:i,timestamp:a,timestampFormat:o,timestampTitle:s,children:c,className:l,...u}){let d=a===void 0?void 0:sl(a,o),f=ol(i),p=f===void 0?void 0:{color:f},m=r??n?.guildTag,h=t===void 0?void 0:n===void 0?L(`strong`,{className:`zdc-system-author`,style:p,children:t}):L(td,{profile:{...n,...m!==void 0&&{guildTag:m}},trigger:L(`strong`,{className:`zdc-system-author`,children:t}),...p!==void 0&&{triggerStyle:p}});return L(`div`,{...u,className:Q(`zdc-system-message`,`zdc-system-${e}`,l),children:[L(`span`,{"aria-hidden":`true`,className:`zdc-system-icon`,children:u0[e]}),L(`span`,{className:`zdc-system-body`,children:[h,m!==void 0&&h!==void 0&&L(A,{children:[` `,o0(m)]}),h!==void 0&&` `,c]}),d!==void 0&&d.length>0&&L(`time`,{className:`zdc-system-time`,title:s,children:d})]})}function ev({label:e=`Forwarded`,originChannel:t,timestamp:n,timestampFormat:r,children:i,className:a,...o}){let s=n===void 0?void 0:sl(n,r);return L(`div`,{...o,className:Q(`zdc-forwarded`,a),children:[L(`div`,{className:`zdc-forwarded-header`,children:[L(`span`,{"aria-hidden":`true`,children:`↪`}),L(`span`,{children:e})]}),L(`div`,{className:`zdc-forwarded-body`,children:i}),(t!==void 0||s!==void 0)&&L(`div`,{className:`zdc-forwarded-footer`,children:[t!==void 0&&L(`span`,{children:t}),t!==void 0&&s!==void 0&&L(`span`,{"aria-hidden":`true`,children:` • `}),s!==void 0&&L(`time`,{children:s})]})]})}function tv({question:e,answers:t,footer:n,multiSelect:r,multiSelectLabel:i=`Select one or more answers`,selectionLabel:a,votesLabel:o,onVote:s,className:c,...l}){let u=new Map,d=t.reduce((e,t)=>e+Math.max(0,t.votes),0),f=o??`${d} ${d===1?`vote`:`votes`}`;return L(`section`,{...l,className:Q(`zdc-poll`,c),children:[L(`div`,{className:`zdc-poll-question`,children:e}),(a??(r?i:void 0))&&L(`div`,{className:`zdc-poll-subtitle`,children:a??i}),L(`div`,{className:`zdc-poll-answers`,children:t.map((e,t)=>{let n=u.get(e.text)??0;u.set(e.text,n+1);let r=d>0?Math.round(e.votes/d*100):0;return L(`button`,{"aria-pressed":e.selected===!0,className:Q(`zdc-poll-answer`,e.selected&&`zdc-poll-answer-selected`),onClick:s===void 0?void 0:()=>s(t),type:`button`,children:[L(`span`,{"aria-hidden":`true`,className:`zdc-poll-bar`,style:{width:`${r}%`}}),L(`span`,{className:`zdc-poll-answer-label`,children:[e.emoji!==void 0&&L(`span`,{children:e.emoji}),L(`span`,{children:e.text})]}),L(`span`,{className:`zdc-poll-answer-stats`,children:[e.votes,` (`,r,`%)`]})]},e.id??`${e.text}:${n}`)})}),L(`div`,{className:`zdc-poll-footer`,children:[L(`span`,{children:f}),n!==void 0&&L(A,{children:[L(`span`,{"aria-hidden":`true`,children:` • `}),L(`span`,{children:n})]})]})]})}function nv({name:e,messageCount:t,lastAuthor:n,lastAuthorAvatar:r,lastMessagePreview:i,timestamp:a,timestampFormat:o,defaultOpen:s,open:c,onOpenChange:l,onOpenThread:u,children:d,className:f,...p}){let m=a===void 0?void 0:sl(a,o);return L(rf,{...p,...f!==void 0&&{className:f},...s!==void 0&&{defaultOpen:s},...m!==void 0&&{formattedTimestamp:m},...n!==void 0&&{lastAuthor:n},...r!==void 0&&{lastAuthorAvatar:r},...i!==void 0&&{lastMessagePreview:i},...t!==void 0&&{messageCount:t},name:e,...l!==void 0&&{onOpenChange:l},...u!==void 0&&{onOpenThread:u},...c!==void 0&&{open:c},children:d})}function rv({duration:e,src:t,waveform:n,playbackRates:r,title:i,onPlayStateChange:a,className:o,...s}){return L(sd,{...s,...o!==void 0&&{className:o},...e!==void 0&&{duration:e},...a!==void 0&&{onPlayStateChange:a},...r!==void 0&&{playbackRates:r},...t!==void 0&&{src:t},...i!==void 0&&{title:i},...n!==void 0&&{waveform:n}})}function iv(e){return tl(e)?e.type===cv||e.type===sv&&ov(e.props):!1}function av({messageId:e,author:t,avatar:n,roleColor:r,guildTag:i,bot:a,verified:o,botBadgeLabel:s=`APP`,silentLabel:c,authorProfile:l,timestamp:u,timestampFormat:d,timestampTitle:f,edited:p,editedLabel:m=`(edited)`,highlighted:h,reply:g,ephemeral:_,ephemeralNotice:v,ephemeralDismissLabel:y,onDismiss:b,children:x,className:S,...ee}){let C=I(n),te=ol(r),w=u===void 0?void 0:sl(u,d),ne=v===void 0?`Only you can see this`:v,T=i??l?.guildTag,re=e??ee.id,ie=[],E=[];for(let e of ns.toArray(x))iv(e)?ie.push(e):E.push(e);let ae=g!==void 0||ie.length>0,D=l===void 0?void 0:{...l,...C!==void 0&&l.avatar===void 0&&{avatar:C},...T!==void 0&&{guildTag:T},...a!==void 0&&l.bot===void 0&&{bot:a},...o!==void 0&&l.verified===void 0&&{verified:o},...l.botBadgeLabel===void 0&&{botBadgeLabel:s}},oe=L(`div`,{"aria-hidden":`true`,className:`zdc-avatar`,children:C!==void 0&&!C.startsWith(`attachment://`)?L(`img`,{alt:``,src:C}):L(`span`,{children:typeof t==`string`?t.slice(0,1).toUpperCase():`?`})}),se=D===void 0?oe:L(td,{profile:D,trigger:oe,triggerClassName:`zdc-avatar-trigger`}),ce=te===void 0?void 0:{color:te},le=D===void 0?L(`strong`,{className:`zdc-author`,style:ce,children:t}):L(td,{profile:D,trigger:L(`strong`,{className:`zdc-author`,style:ce,children:t}),...ce!==void 0&&{triggerStyle:ce}}),ue=L(`article`,{...ee,className:Q(`zdc-message`,ae&&`zdc-message-has-reply`,_&&`zdc-message-ephemeral`,(h===!0||h===`jump`)&&`zdc-message-highlighted`,h===`mention`&&`zdc-message-mentioned`,S),"data-zdc-message-id":re,children:[ae&&L(`div`,{className:`zdc-message-reply-slot`,children:[g,ie]}),se,L(`div`,{className:`zdc-message-body`,children:[L(`header`,{className:`zdc-message-header`,children:[le,o0(T),a&&L(`span`,{className:`zdc-app-badge`,children:[o&&L(`span`,{"aria-label":`Verified`,className:`zdc-app-check`,role:`img`,children:`✓`}),s]}),w!==void 0&&w.length>0&&L(`time`,{title:f,children:w}),c&&L(`svg`,{className:`zdc-silent`,role:`img`,"aria-label":c,width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`currentColor`,children:[L(`title`,{children:c}),L(`path`,{d:`M7 2a4 4 0 0 0-4 4v2l-1.6 2.4A1 1 0 0 0 2.2 12h9.6a1 1 0 0 0 .8-1.6L11 8H8V5H7V2Zm-2 11a2 2 0 0 0 4 0Z`}),L(`path`,{d:`M9 1h5l-4 5h5`,stroke:`currentColor`,fill:`none`,strokeWidth:`1.5`,strokeLinejoin:`round`})]}),p&&L(`span`,{className:`zdc-edited-label`,children:m})]}),L(`div`,{className:`zdc-message-content`,children:E}),_&&ne!==!1&&L(`div`,{className:`zdc-ephemeral-bar`,children:[L(`span`,{"aria-hidden":`true`,className:`zdc-ephemeral-eye`,children:`👁`}),L(`span`,{children:ne}),y!==void 0&&L(A,{children:[L(`span`,{"aria-hidden":`true`,children:`•`}),L(nf,{label:y,...b!==void 0&&{onDismiss:b}})]})]})]})]});return _&&y!==void 0&&b===void 0?L(tf,{children:ue}):ue}function ov(e){return e.author!==void 0||e.avatar!==void 0||e.command!==void 0}function sv(e){if(ov(e)){let{author:t,authorProfile:n,guildTag:r,roleColor:i,avatar:a,usedLabel:o=`used`,command:s,commandDetails:c,showCommandIcon:l=!0,children:u,className:d,...f}=e,p=u??s;return L(cv,{...f,...t!==void 0&&{author:t},...n!==void 0&&{authorProfile:n},...r!==void 0&&{guildTag:r},...i!==void 0&&{roleColor:i},...a!==void 0&&{avatar:a},className:Q(`zdc-reply-command`,d),children:[o!==!1&&L(`span`,{className:`zdc-command-used`,children:o}),L(rd,{...c!==void 0&&{details:c},label:p,showIcon:l})]})}return function(e){let{children:t,className:n,commandDetails:r,showCommandIcon:i=!0}=e;return L(rd,{...n!==void 0&&{className:n},...r!==void 0&&{details:r},label:t,showIcon:i})}(e)}function cv({author:e,authorProfile:t,guildTag:n,roleColor:r,avatar:i,targetMessageId:a,highlightDurationMs:o,onJumpToMessage:s,onReplyClick:c,jumpLabel:l,deleted:u=!1,children:d,className:f,...p}){let m=I(i),h=ol(r),g=h===void 0?void 0:{color:h},_=n??t?.guildTag,v=!u&&(a!==void 0||s!==void 0||c!==void 0),y=u?d??`Original message was deleted`:d;return L(`div`,{...p,className:Q(`zdc-reply`,v&&`zdc-reply-interactive`,u&&`zdc-reply-deleted`,f),children:[L(`span`,{"aria-hidden":`true`,className:`zdc-reply-line`}),u?L(`span`,{"aria-hidden":`true`,className:`zdc-reply-deleted-icon`,children:L(`svg`,{"aria-hidden":`true`,height:`12`,viewBox:`0 0 16 16`,width:`12`,children:L(`path`,{d:`M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 0 1-11 0Zm8.8-2.2-5.5 5.5a4 4 0 0 0 5.5-5.5Zm-6.6 4.4 5.5-5.5a4 4 0 0 0-5.5 5.5Z`,fill:`currentColor`})})}):m!==void 0&&!m.startsWith(`attachment://`)&&L(`img`,{alt:``,src:m}),!u&&e!==void 0&&(t===void 0?L(`strong`,{className:`zdc-reply-author`,style:g,children:e}):L(td,{profile:{...t,...m!==void 0&&t.avatar===void 0&&{avatar:m},..._!==void 0&&{guildTag:_}},trigger:L(`strong`,{className:`zdc-reply-author`,children:e}),...g!==void 0&&{triggerStyle:g}})),!u&&o0(_),v?L(ud,{...l!==void 0&&{ariaLabel:l},className:`zdc-reply-snippet`,...o!==void 0&&{highlightDurationMs:o},...s!==void 0&&{onJumpToMessage:s},...c!==void 0&&{onReplyClick:c},...a!==void 0&&{targetMessageId:a},children:y}):L(`span`,{className:`zdc-reply-snippet`,children:y})]})}function lv({color:e,embedTitle:t,url:n,authorName:r,authorUrl:i,authorImage:a,thumbnail:o,image:s,children:c,className:l,style:u,...d}){let f=ol(e),p=I(a),m=al(i),h=I(o),g=I(s),_=ns.toArray(c),v=e=>tl(e)&&e.type===ty,y=al(n),b={...u,...f!==void 0&&{"--zdc-embed-accent":f}};return L(`div`,{...d,className:Q(`zdc-embed`,l),style:b,children:[L(`div`,{className:`zdc-embed-main`,children:[r!==void 0&&L(`div`,{className:`zdc-embed-author`,children:[p!==void 0&&!p.startsWith(`attachment://`)&&L(`img`,{alt:``,src:p}),L(`strong`,{children:m===void 0?r:L(`a`,{href:m,rel:`noreferrer noopener`,target:`_blank`,children:r})})]}),t!==void 0&&L(`div`,{className:`zdc-embed-title`,children:y===void 0?t:L(`a`,{href:y,rel:`noreferrer noopener`,target:`_blank`,children:t})}),_.filter(e=>!v(e))]}),h!==void 0&&!h.startsWith(`attachment://`)&&L(`img`,{alt:``,className:`zdc-embed-thumbnail`,src:h}),g!==void 0&&!g.startsWith(`attachment://`)&&L(`img`,{alt:``,className:`zdc-embed-image`,src:g}),_.filter(v)]})}function uv({children:e,className:t,...n}){return L(`div`,{...n,className:Q(`zdc-embed-description`,t),children:e})}function dv({children:e,className:t,...n}){return L(`div`,{...n,className:Q(`zdc-embed-fields`,t),children:e})}function ey({fieldTitle:e,inline:t,inlineIndex:n,children:r,className:i,style:a,...o}){let s={...a,...t&&n!==void 0&&{"--zdc-inline-index":n}};return L(`div`,{...o,className:Q(`zdc-embed-field`,t&&`zdc-embed-field-inline`,i),style:s,children:[L(`strong`,{children:e}),L(`div`,{children:r})]})}function ty({footerImage:e,timestamp:t,timestampFormat:n,children:r,className:i,...a}){let o=I(e),s=t===void 0?void 0:sl(t,n);return L(`div`,{...a,className:Q(`zdc-embed-footer`,i),children:[o!==void 0&&!o.startsWith(`attachment://`)&&L(`img`,{alt:``,src:o}),r,r!==void 0&&s!==void 0&&s.length>0&&L(`span`,{"aria-hidden":`true`,children:` • `}),s!==void 0&&s.length>0&&L(`time`,{children:s})]})}function ny({children:e,className:t,...n}){return L(`div`,{...n,className:Q(`zdc-attachments`,t),children:e})}function ry({name:e,url:t,animated:n,className:r,...i}){let a=I(t);return a===void 0||a.startsWith(`attachment://`)?L(`span`,{className:Q(`zdc-custom-emoji`,r),children:[`:`,e,`:`]}):L(`img`,{...i,alt:`:${e}:`,className:Q(`zdc-custom-emoji`,n&&`zdc-custom-emoji-animated`,r),src:a})}function iy({children:e,className:t,...n}){return L(`div`,{...n,className:Q(`zdc-reactions`,t),children:e})}function ay({emoji:e,count:t,active:n,className:r,type:i,...a}){return L(`button`,{...a,className:Q(`zdc-reaction`,n&&`zdc-reaction-active`,r),type:i??`button`,children:[L(`span`,{children:e}),t!==void 0&&L(`span`,{children:t})]})}function oy(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function sy(e,t){return Array.isArray(e)&&e.every(e=>oy(e)&&t(e))}function cy(e,...t){return t.every(t=>e[t]===void 0||typeof e[t]==`string`)}function ly(e,t=0){return t>8?!1:e.kind===`date`?typeof e.label==`string`:e.kind===`system`?typeof e.content==`string`&&cy(e,`author`):!cy(e,`author`,`avatar`,`content`,`id`,`botBadgeLabel`,`timestampTitle`,`editedLabel`)||`components`in e&&!sy(e.components,e=>typeof e.type==`number`)||`embeds`in e&&!sy(e.embeds,e=>cy(e,`title`,`description`,`url`)&&(e.fields===void 0||sy(e.fields,e=>typeof e.name==`string`&&typeof e.value==`string`))&&(e.author===void 0||oy(e.author)&&typeof e.author.name==`string`)&&(e.footer===void 0||oy(e.footer)&&typeof e.footer.text==`string`)&&[e.image,e.thumbnail].every(e=>e===void 0||oy(e)&&typeof e.url==`string`))||`attachments`in e&&!sy(e.attachments,e=>typeof e.filename==`string`&&typeof e.url==`string`&&cy(e,`content_type`,`description`,`poster`))||`reactions`in e&&!sy(e.reactions,e=>typeof e.emoji==`string`||oy(e.emoji)&&typeof e.emoji.name==`string`&&typeof e.emoji.url==`string`)||`poll`in e&&(!oy(e.poll)||typeof e.poll.question!=`string`||!sy(e.poll.answers,e=>typeof e.text==`string`&&typeof e.votes==`number`))||`thread`in e&&(!oy(e.thread)||typeof e.thread.name!=`string`||e.thread.messages!==void 0&&!sy(e.thread.messages,e=>ly(e,t+1)))||`forwarded`in e&&(!oy(e.forwarded)||typeof e.forwarded.content!=`string`)||`command`in e&&(!oy(e.command)||typeof e.command.command!=`string`)||`reply`in e&&(!oy(e.reply)||!cy(e.reply,`author`,`content`,`avatar`,`targetMessageId`))||`voice`in e&&(!oy(e.voice)||!cy(e.voice,`duration`,`src`,`title`)||[e.voice.waveform,e.voice.playbackRates].some(e=>e!==void 0&&(!Array.isArray(e)||!e.every(Number.isFinite))))?!1:[`components`,`content`,`embeds`,`attachments`,`poll`,`voice`,`thread`,`reactions`,`forwarded`,`command`,`reply`].some(t=>t in e)}function uy(e){return Array.isArray(e)?sy(e,e=>typeof e.type==`number`):oy(e)?`messages`in e?sy(e.messages,ly):`component`in e?oy(e.component)&&Array.isArray(e.component.components):`custom_id`in e&&(!Array.isArray(e.components)||typeof e.title!=`string`||typeof e.custom_id!=`string`)?!1:ly(e):!1}function $(e,...t){let n={};for(let r of t)e[r]!==void 0&&(n[r]=e[r]);return n}function dy(e,t){let n=I(e);if(!n?.startsWith(`attachment://`))return n;let r=I(t.resolveAttachmentUrl?.(n));return r?.startsWith(`attachment://`)?void 0:r}function e2(e){return typeof e==`string`||e===void 0?e:L(ry,{...$(e,`name`,`url`,`animated`)})}function t2(e){return{...$(e,`locale`,`timeZone`,`referenceTime`,`resolveMention`),onMentionClick:t=>{e.onMentionClick?.(t),e.onInteraction?.({source:`mention`,label:t.label,...t.id&&{value:t.id}})}}}function n2({embed:e,options:t}){let n=e=>lf(e,t2(t)),r=new Map,i=dy(e.thumbnail?.url,t),a=dy(e.image?.url,t),o=dy(e.author?.icon_url,t),s=dy(e.footer?.icon_url,t);return L(lv,{...$(e,`color`,`url`),...e.title&&{embedTitle:n(e.title)},...e.author&&{authorName:e.author.name},...e.author?.url&&{authorUrl:e.author.url},...o&&{authorImage:o},...i&&{thumbnail:i},...a&&{image:a},children:[e.description&&L(uv,{children:n(e.description)}),e.fields?.length?L(dv,{children:e.fields.map((e,t)=>L(ey,{fieldTitle:n(e.name),...$(e,`inline`),inlineIndex:t%3+1,children:n(e.value)},function(e){let t=r.get(e)??0;return r.set(e,t+1),e+String(t)}(e.name)))}):null,(e.footer||e.timestamp!==void 0)&&L(ty,{...$(e,`timestamp`),...$(t,`timestampFormat`),...s&&{footerImage:s},children:e.footer?.text})]})}function r2({file:e,options:t}){let[n,r]=N(!1),i=dy(e.url,t),a=dy(e.captions?.url,t);if(!n&&(e.spoiler||e.filename.startsWith(`SPOILER_`)))return L(`button`,{type:`button`,className:`zdc-button zdc-button-2`,onClick:()=>r(!0),children:`SPOILER`});if(!i)return L(`span`,{children:e.filename});let o=L(`a`,{href:i,target:`_blank`,rel:`noopener noreferrer`,children:e.filename});if(e.content_type?.startsWith(`image/`))return L(`a`,{href:i,target:`_blank`,rel:`noopener noreferrer`,children:L(`img`,{alt:e.description??e.filename,src:i,loading:`lazy`,style:{maxWidth:`100%`,maxHeight:400,objectFit:`contain`}})});if(e.content_type?.startsWith(`video/`)||e.content_type?.startsWith(`audio/`)){let n=e.content_type.startsWith(`video/`)?`video`:`audio`;return L(n,{...n===`video`&&{poster:dy(e.poster,t)},controls:!0,preload:`metadata`,src:i,style:{maxWidth:`100%`},children:[e.captions&&a&&L(`track`,{kind:`captions`,src:a,srcLang:e.captions.language,label:e.captions.label}),o]})}return L(`div`,{className:`zdc-file`,children:[o,e.size!==void 0&&L(`small`,{children:[e.size,` B`]})]})}function i2(e){try{let t=e();return t.success?void 0:t.issues[0]?.message??`Validation failed.`}catch{return`Invalid component structure.`}}function a2(e){return L(`div`,{className:`zdc-unknown-component`,children:e})}function o2({message:e,options:t,onComponentInteraction:n,depth:r=0}){let[i,a]=N(!1);if(i)return null;let o={...e,...t},s=t.messageId??e.id,c=e=>t.onInteraction?.({...e,...s&&{messageId:s}}),l=t2({...t,onInteraction:c}),{reply:u,command:d,forwarded:f,poll:p,voice:h,thread:g}=e,_=e.components??[],v=i2(()=>m(_)),y=o.author??`ZombieBot`,b=o.bot??e.author===void 0,x=L(A,{children:[e.content&&L(em,{content:e.content,markdownOptions:l}),f&&L(ev,{...$(f,`label`,`originChannel`,`timestamp`,`timestampFormat`),children:lf(f.content,l)}),e.embeds?.map((e,n)=>L(n2,{embed:e,options:t},`${String(n)}-${e.title??``}`)),e.attachments?.length?L(ny,{children:e.attachments.map(e=>L(r2,{file:e,options:t},e.filename+e.url))}):null,h&&L(rv,{...$(h,`src`,`duration`,`title`,`waveform`,`playbackRates`),onPlayStateChange:e=>c({source:`voice`,value:e})}),p&&L(tv,{...$(p,`question`,`multiSelect`,`multiSelectLabel`,`selectionLabel`,`votesLabel`,`footer`),answers:p.answers.map(e=>({...$(e,`id`,`text`,`votes`,`selected`),emoji:e2(e.emoji)})),onVote:e=>c({source:`vote`,value:e,label:p.answers[e]?.text??``})}),_.length>0&&(v!==void 0&&!t.fallback?a2(`Invalid message payload: ${v}`):L(c1,{components:_,...$(t,`theme`,`className`,`resolveAttachmentUrl`,`fallback`),markdownOptions:l,onCollapsibleChange:(e,t)=>c({source:`collapsible`,componentType:T.Collapsible,label:e,value:t}),onInteraction:e=>{n?.(e),c(function(e){let{component:t,customId:n}=e;if(t.type===T.Button||t.type===T.MenuActionItem){let e=`url`in t?al(t.url):void 0;return{source:t.type===T.Button?`button`:`overflow-item`,componentType:t.type,...n!==void 0&&{customId:n},...t.label&&{label:t.label},...e&&{href:e}}}let r=`values`in e?e.values??[]:[];return{source:`select`,customId:t.custom_id,componentType:t.type,value:(t.max_values??1)>1?r:r[0]??``}}(e))}})),e.reactions?.length?L(iy,{children:e.reactions.map((e,t)=>L(ay,{...$(e,`count`,`active`),emoji:e2(e.emoji),onClick:()=>c({source:`reaction`,value:t})},typeof e.emoji==`string`?e.emoji:e.emoji.name))}):null,g&&L(nv,{...$(g,`name`,`messageCount`,`lastAuthor`,`lastAuthorAvatar`,`lastMessagePreview`,`timestamp`,`timestampFormat`,`defaultOpen`),onOpenChange:e=>c({source:`thread`,value:e,label:g.name}),children:r<8&&g.messages?.map((e,i)=>L(o2,{message:e,options:$(t,`theme`,`locale`,`timeZone`,`referenceTime`,`onInteraction`,`onMentionClick`,`resolveMention`,`resolveAttachmentUrl`,`fallback`),onComponentInteraction:n,depth:r+1},e.id??`${e.author}-${i}`))})]});return t.showHeader===!1?L(`div`,{className:`zdc-message-content`,children:x}):L(av,{...$(o,`avatar`,`authorProfile`,`roleColor`,`guildTag`,`botBadgeLabel`,`timestampFormat`,`timestampTitle`,`edited`,`editedLabel`,`silentLabel`,`highlighted`,`ephemeralNotice`,`ephemeralDismissLabel`),author:y,bot:b,verified:o.verified??b,timestamp:o.timestamp??`Today at 14:30`,...s&&{messageId:s},ephemeral:o.ephemeral??!!((e.flags??0)&64),onDismiss:()=>{a(!0),c({source:`dismiss`})},children:[u&&L(cv,{...$(u,`author`,`authorProfile`,`guildTag`,`avatar`,`roleColor`,`targetMessageId`,`highlightDurationMs`,`deleted`,`jumpLabel`),...u.targetMessageId&&{onJumpToMessage:e=>c({source:`reply`,value:e})},children:u.content&&lf(u.content,l)}),d&&L(sv,{...$(d,`author`,`avatar`,`authorProfile`,`guildTag`,`roleColor`,`command`,`commandDetails`,`usedLabel`,`showCommandIcon`)}),x]})}function s2(e){return Array.isArray(e)}function c2({payload:e,options:t,onComponentInteraction:n}){if(!uy(e))return a2(`Invalid CordKit payload.`);let r={theme:`dark`,...t},i=r.onInteraction,o=`title`in e&&`custom_id`in e,s;if((r.mode??(o?`modal`:`message`))===`modal`){let t=s2(e)?e:`components`in e?e.components:void 0;if(!t)return a2(`Missing modal components.`);let n=t,a=i2(()=>g(n)),s=(e,t)=>{let n=e.type===T.RadioGroup?`radio`:e.type===T.Checkbox||e.type===T.CheckboxGroup?`checkbox`:e.type===T.TextInput?`text-input`:e.type===T.FileUpload?`file-upload`:e.type===T.ColorPicker?`color-picker`:`select`;i?.({source:n,componentType:e.type,customId:e.custom_id,value:n===`select`&&Array.isArray(t)&&(!(`max_values`in e)||(e.max_values??1)===1)?String(t[0]??``):t})};return L(c0,{part:`modal`,title:r.modalTitle??(o?e.title:`Discord Modal`),...$(r,`theme`,`appIcon`,`appIconLoading`,`appName`,`submissionNotice`,`showCloseButton`,`cancelLabel`,`submitLabel`),onClose:()=>i?.({source:`modal-close`,label:`Close`}),onCancel:()=>i?.({source:`modal-cancel`,label:r.cancelLabel??`Cancel`}),onSubmit:()=>i?.({source:`modal-submit`,label:r.submitLabel??`Submit`,...o&&{customId:e.custom_id}}),children:a!==void 0&&!r.fallback?a2(`Invalid modal payload: ${a}`):L(a0,{components:n,...$(r,`theme`,`className`,`fallback`),markdownOptions:t2(r),onValueChange:s})})}if(s2(e))s=[{components:e}];else if(`messages`in e)s=e.messages;else if(`component`in e){let t=i2(()=>a(e));if(t!==void 0)return a2(`Invalid link embed: ${t}`);s=[{components:[e.component]}]}else if(o)return a2(`Modal payload requires modal mode.`);else s=[e];return L(s0,{theme:r.theme,children:s.map((e,t)=>function(e,t,n,r){return`kind`in e?e.kind===`date`?L(l0,{children:e.label},`date-${t}`):e.kind===`system`?L(d0,{...$(e,`type`,`author`,`authorProfile`,`roleColor`,`guildTag`,`timestamp`,`timestampFormat`,`timestampTitle`),children:lf(e.content,t2(n))},`system-${t}`):a2(`Invalid entry.`):L(o2,{message:e,options:n,onComponentInteraction:r},e.id??`message-${t}`)}(e,t,r,n))})}var l2=new WeakSet;function u2(e,t){si(e,t),l2.add(t)}function d2(e,t={},n=document){let r=n.createElement(`div`);r.className=`ck-preview`,r.dataset.theme=d(t.theme)??`dark`;try{u2(k(c2,{payload:e,options:t}),r)}catch{si(null,r);let e=n.createElement(`div`);e.className=`zdc-root zdc-unknown-component`,e.textContent=`Invalid CordKit payload.`,r.replaceChildren(e)}return r}var e4=function(e){let t=new WeakMap;return n=>{let r=n.ownerDocument,i=r.defaultView?.CSSStyleSheet;if(i?.prototype.replaceSync&&`adoptedStyleSheets`in n){let a=t.get(r);a||(a=new i,a.replaceSync(e),t.set(r,a)),n.adoptedStyleSheets=[...n.adoptedStyleSheets,a]}else{let t=r.createElement(`style`);t.textContent=e,n.append(t)}}}(`:host { display:block; }
/* Local metric fallbacks keep exported HTML independent of remote font servers. */
@font-face {
	font-family: "CordKit UI";
	src: local("Segoe UI");
	font-weight: 400;
	size-adjust: 95.1%;
}
@font-face {
	font-family: "CordKit UI";
	src: local("Segoe UI Semibold");
	font-weight: 500;
	size-adjust: 96.9%;
}
@font-face {
	font-family: "CordKit UI";
	src: local("Segoe UI Semibold");
	font-weight: 600;
	size-adjust: 96%;
}
@font-face {
	font-family: "CordKit UI";
	src: local("Segoe UI Bold");
	font-weight: 700 900;
	size-adjust: 96%;
}
@font-face {
	font-family: "CordKit Sans Fallback";
	src: local("Arial"), local("ArialMT"), local("Liberation Sans");
	font-weight: 400;
	size-adjust: 94%;
}
@font-face {
	font-family: "CordKit Sans Fallback";
	src: local("Arial"), local("ArialMT"), local("Liberation Sans");
	font-weight: 500;
	size-adjust: 93.2%;
}
@font-face {
	font-family: "CordKit Sans Fallback";
	src: local("Arial Bold"), local("Arial-BoldMT"), local("Liberation Sans Bold");
	font-weight: 600 900;
	size-adjust: 90%;
}
@font-face {
	font-family: "CordKit Mono Fallback";
	src: local("Consolas");
	size-adjust: 109.1%;
}

.zdc-root,
.zdc-components {
	--zdc-surface: #1a1a1e;
	--zdc-surface-raised: #222327;
	--zdc-surface-floating: #1a1b22;
	--zdc-surface-muted: #141418;
	--zdc-surface-hover: rgb(255 255 255 / 5%);
	--zdc-card-bg: #202125;
	--zdc-code-bg: #262733;
	--zdc-code-border: rgb(151 151 159 / 22%);
	--zdc-btn-secondary-bg: #2e2f36;
	--zdc-btn-secondary-hover: #393b44;
	--zdc-btn-secondary-active: #444651;
	--zdc-btn-secondary-text: #f2f3f5;
	--zdc-input-bg: #1a1b1f;
	--zdc-text: #dcddde;
	--zdc-text-strong: #f2f3f5;
	--zdc-text-muted: #949ba4;
	--zdc-brand: #5865f2;
	--zdc-brand-hover: #4752c4;
	--zdc-brand-active: #3c45a5;
	--zdc-success: #008545;
	--zdc-success-hover: #00723b;
	--zdc-success-active: #005c2f;
	--zdc-danger: #d22d39;
	--zdc-danger-hover: #b82530;
	--zdc-danger-active: #9e1f29;
	--zdc-danger-text: #fa777c;
	--zdc-link: #00a8fc;
	--zdc-border: rgb(255 255 255 / 11%);
	--zdc-border-subtle: rgb(255 255 255 / 7%);
	--zdc-border-strong: rgb(255 255 255 / 20%);
	--zdc-spoiler-mask: #474a52;
	--zdc-focus: #00a8fc;
	--zdc-shadow: 0 8px 24px rgb(0 0 0 / 52%);
	--zdc-radius: 8px;
	--zdc-space: 8px;
	--zdc-font:
		"gg sans", "CordKit UI", "CordKit Sans Fallback", "Noto Sans", "Helvetica Neue", Helvetica,
		Arial, sans-serif;
	box-sizing: border-box;
	color: var(--zdc-text);
	color-scheme: dark;
	font-family: var(--zdc-font);
	font-size: var(--zdc-font-size, 14px);
	line-height: 1.375;
	container-type: inline-size;
}

.zdc-root[data-theme="ash"],
.zdc-components[data-theme="ash"] {
	--zdc-surface: #323339;
	--zdc-text-muted: #a3aab4;
	--zdc-surface-raised: #2b2c32;
	--zdc-surface-floating: #26272d;
	--zdc-surface-muted: #222328;
	--zdc-card-bg: #383941;
	--zdc-code-bg: #2d2f3b;
	--zdc-code-border: rgb(151 151 159 / 24%);
	--zdc-btn-secondary-bg: rgb(255 255 255 / 10%);
	--zdc-btn-secondary-hover: rgb(255 255 255 / 16%);
	--zdc-btn-secondary-active: rgb(255 255 255 / 22%);
	--zdc-input-bg: #292a30;
	--zdc-border: rgb(255 255 255 / 13%);
	--zdc-border-subtle: rgb(255 255 255 / 9%);
}

.zdc-root[data-theme="darker"],
.zdc-components[data-theme="darker"] {
	--zdc-surface: #121216;
	--zdc-surface-raised: #1a1b20;
	--zdc-surface-floating: #1d1e24;
	--zdc-surface-muted: #0e0e12;
	--zdc-card-bg: #18191e;
	--zdc-code-bg: #20222d;
	--zdc-code-border: rgb(151 151 159 / 20%);
	--zdc-btn-secondary-bg: #26272f;
	--zdc-btn-secondary-hover: #31333d;
	--zdc-btn-secondary-active: #3c3e4a;
	--zdc-input-bg: #121317;
	--zdc-border: rgb(255 255 255 / 10%);
	--zdc-border-subtle: rgb(255 255 255 / 6%);
}

.zdc-root[data-theme="onyx"],
.zdc-components[data-theme="onyx"] {
	--zdc-surface: #070709;
	--zdc-surface-raised: #111216;
	--zdc-surface-floating: #14151a;
	--zdc-surface-muted: #0c0c10;
	--zdc-card-bg: #101115;
	--zdc-code-bg: #181a24;
	--zdc-code-border: rgb(151 151 159 / 18%);
	--zdc-btn-secondary-bg: #1e2027;
	--zdc-btn-secondary-hover: #292b34;
	--zdc-btn-secondary-active: #343642;
	--zdc-input-bg: #0a0b0e;
	--zdc-border: rgb(255 255 255 / 10%);
	--zdc-border-subtle: rgb(255 255 255 / 6%);
}

.zdc-root[data-theme="light"],
.zdc-components[data-theme="light"] {
	--zdc-surface: #ffffff;
	--zdc-surface-raised: #f2f3f5;
	--zdc-surface-floating: #ffffff;
	--zdc-surface-muted: #e3e5e8;
	--zdc-surface-hover: rgb(0 0 0 / 5%);
	--zdc-card-bg: #f6f6f7;
	--zdc-code-bg: #f0f1f4;
	--zdc-code-border: rgb(6 6 7 / 12%);
	--zdc-btn-secondary-bg: #e3e5e8;
	--zdc-btn-secondary-hover: #d4d7dc;
	--zdc-btn-secondary-active: #c4c9ce;
	--zdc-btn-secondary-text: #313338;
	--zdc-input-bg: #f2f3f5;
	--zdc-text: #313338;
	--zdc-text-strong: #060607;
	--zdc-text-muted: #5c5e66;
	--zdc-danger-text: #d22d39;
	--zdc-link: #006ce7;
	--zdc-border: rgb(6 6 7 / 14%);
	--zdc-border-subtle: rgb(6 6 7 / 10%);
	--zdc-border-strong: rgb(6 6 7 / 22%);
	--zdc-spoiler-mask: #c4c9ce;
	--zdc-shadow: 0 8px 24px rgb(0 0 0 / 16%);
	color-scheme: light;
}

.zdc-root *,
.zdc-components * {
	box-sizing: border-box;
}

:where(.zdc-root, .zdc-components) button {
	font: inherit;
}
.zdc-portal-layer {
	container-type: normal;
	left: 0;
	margin: 0;
	position: fixed;
	top: 0;
	width: max-content;
	z-index: 1000;
}

.zdc-components {
	display: grid;
	gap: var(--zdc-space);
	grid-template-columns: minmax(0, 1fr);
	max-width: min(600px, 100%);
	min-width: 0;
	width: 100%;
}

.zdc-container {
	--zdc-container-accent: transparent;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: var(--zdc-radius);
	display: grid;
	gap: 8px;
	grid-template-columns: minmax(0, 1fr);
	max-width: min(600px, 100%);
	min-width: 0;
	overflow: visible;
	padding: var(--zdc-padding, 16px);
	width: 100%;
}

.zdc-container-accented {
	border-left: 4px solid var(--zdc-container-accent);
	padding-left: var(--zdc-padding, 14px);
}

.zdc-text-display {
	color: var(--zdc-text);
	font-size: var(--zdc-font-size, 14px);
	line-height: 1.375;
	min-width: 0;
	overflow-wrap: anywhere;
	white-space: pre-wrap;
}

.zdc-text-display .zdc-md-h1 {
	color: var(--zdc-text-strong);
	font-size: 22px;
	font-weight: 700;
	line-height: 1.25;
	margin: 0;
}

.zdc-text-display .zdc-md-h2 {
	color: var(--zdc-text-strong);
	font-size: 18px;
	font-weight: 700;
	line-height: 1.3;
	margin: 0;
}

.zdc-text-display .zdc-md-h3 {
	color: var(--zdc-text-strong);
	font-size: 15px;
	font-weight: 700;
	line-height: 1.35;
	margin: 0;
}

.zdc-file-preview code {
	font: inherit;
}

.zdc-embed-description code,
.zdc-embed-field code {
	background: var(--zdc-code-bg);
	border: 1px solid var(--zdc-code-border);
	border-radius: 4px;
	color: var(--zdc-text-strong);
	font-family:
		"gg mono", "CordKit Mono Fallback", "Consolas", "Andale Mono WT", "Andale Mono", "Menlo",
		monospace;
	font-size: 0.85em;
	line-height: normal;
	padding: 0 0.2em;
}

.zdc-text-display :not(pre) > code,
.zdc-text-display .zdc-md-code {
	background: var(--zdc-code-bg);
	border: 1px solid var(--zdc-code-border);
	border-radius: 4px;
	color: var(--zdc-text-strong);
	font-family:
		"gg mono", "CordKit Mono Fallback", "Consolas", "Andale Mono WT", "Andale Mono", "Menlo",
		monospace;
	font-size: 0.85em;
	padding: 0.1em 0.36em;
}

:is(.zdc-text-display, .zdc-embed) .zdc-md-codeblock {
	background: var(--zdc-code-bg);
	border: 1px solid var(--zdc-code-border);
	border-radius: 6px;
	color: var(--zdc-text-strong);
	font-family:
		"gg mono", "CordKit Mono Fallback", "Consolas", "Andale Mono WT", "Andale Mono", "Menlo",
		monospace;
	font-size: 0.875em;
	line-height: 1.45;
	margin: 0;
	max-width: 100%;
	min-width: 0;
	overflow-x: auto;
	padding: 10px 12px;
	white-space: pre-wrap;
}

:is(.zdc-text-display, .zdc-embed) .zdc-md-codeblock code {
	background: transparent;
	border: 0;
	color: inherit;
	font: inherit;
	padding: 0;
}

.zdc-code-keyword {
	color: light-dark(#a32936, #fcb4af);
}
.zdc-code-property {
	color: light-dark(#2453a6, #b0c6ff);
}
.zdc-code-number {
	color: light-dark(#994218, #efbc9c);
}
.zdc-code-operator {
	color: light-dark(#a32936, #fbc3be);
}
.zdc-code-string {
	color: light-dark(#216441, #a4dfb5);
}
.zdc-code-comment {
	color: var(--zdc-text-muted);
}
.zdc-code-builtin {
	color: light-dark(#925107, #ffcb77);
}
.zdc-silent {
	color: var(--zdc-text-muted);
	flex: none;
}
.zdc-text-display .zdc-md-blockquote {
	border-left: 4px solid var(--zdc-border-strong);
	margin: 2px 0;
	padding: 0 8px 0 12px;
}

.zdc-text-display .zdc-md-break {
	display: block;
	height: 8px;
}

.zdc-text-display .zdc-md-list {
	margin: 0;
	padding-left: 20px;
}

.zdc-text-display .zdc-md-list li + li {
	margin-top: 3px;
}

.zdc-text-display .zdc-md-subtext {
	color: var(--zdc-text-muted);
	display: block;
	font-size: 12px;
	line-height: 1.33;
}

.zdc-message-content > .zdc-text-display .zdc-md-blockquote {
	color: var(--zdc-text-muted);
	margin: 4px 0;
}
.zdc-message-content > .zdc-text-display .zdc-md-list {
	padding-left: 16px;
	margin-block: 4px;
}
.zdc-message-content > .zdc-text-display .zdc-md-list li + li {
	margin-top: 4px;
}
.zdc-message-content > .zdc-text-display .zdc-md-subtext {
	font-size: 14px;
	line-height: 1.375;
}
.zdc-message-content > .zdc-text-display .zdc-mention-channel {
	display: inline-block;
	padding-inline: 4px;
	max-width: 100%;
	overflow-wrap: anywhere;
}
.zdc-message-content > .zdc-text-display .zdc-md-h2 {
	font-size: 20px;
	line-height: 28px;
	margin-block: 8px;
}
.zdc-message-content > .zdc-text-display .zdc-md-h1 {
	font-size: 24px;
	line-height: 32px;
	margin-block: 8px;
}
.zdc-message-content > .zdc-text-display .zdc-md-h3 {
	font-size: 16px;
	line-height: 22px;
	margin-block: 8px;
}
.zdc-embed .zdc-md-codeblock,
.zdc-message-content > .zdc-text-display .zdc-md-codeblock {
	font-size: 14px;
	line-height: 18px;
	padding: 7px;
	margin-top: 6px;
	overflow-wrap: anywhere;
}
.zdc-message-content > .zdc-text-display .zdc-md-codeblock {
	max-width: min(100%, 701px);
}

.zdc-text-display a {
	color: var(--zdc-link);
	text-decoration: none;
}

.zdc-text-display .zdc-md-line {
	display: block;
}

.zdc-text-display strong {
	color: var(--zdc-text-strong);
	font-weight: 700;
}

.zdc-section {
	align-items: flex-start;
	display: grid;
	gap: 12px;
	grid-template-columns: minmax(0, 1fr) auto;
	min-width: 0;
	width: 100%;
}

.zdc-section-content {
	display: grid;
	gap: 4px;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
}

.zdc-section-accessory {
	align-self: flex-start;
	justify-self: end;
}

/* Thumbnail + exact live Discord ThumbnailSize pixels (40 / 60 / 85) */
.zdc-thumbnail {
	aspect-ratio: 1;
	border-radius: 8px;
	display: block;
	height: 85px;
	object-fit: cover;
	width: 85px;
}

.zdc-thumbnail-size-0 {
	height: 85px;
	width: 85px;
}

.zdc-thumbnail-size-1 {
	height: 85px;
	width: 85px;
}

.zdc-thumbnail-size-2 {
	height: 60px;
	width: 60px;
}

.zdc-thumbnail-size-3 {
	height: 60px;
	width: 60px;
}

.zdc-thumbnail-size-4 {
	border-radius: 6px;
	height: 40px;
	width: 40px;
}

/* Collapsible: Standalone card vs Flush inside Container */
.zdc-collapsible {
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	max-width: min(600px, 100%);
	min-width: 0;
	overflow: visible;
	padding: 16px;
	width: 100%;
}

.zdc-container .zdc-collapsible {
	background: transparent;
	border: 0;
	border-radius: 0;
	max-width: 100%;
	padding: 0;
}

.zdc-container > * + .zdc-collapsible {
	border-top: 1px solid var(--zdc-border-subtle);
	padding-top: 10px;
}

.zdc-collapsible-item {
	margin: 0;
	border-inline-start: 0;
	border-top: 1px solid var(--zdc-border-subtle);
	min-width: 0;
	padding: 2px 0;
}

.zdc-collapsible-item:first-child {
	border-top: 0;
	padding-top: 0;
}

.zdc-collapsible-item:last-child {
	padding-bottom: 0;
}

.zdc-collapsible-summary {
	margin: 0;
	font-weight: 600;
	align-items: center;
	cursor: pointer;
	display: flex;
	gap: 8px;
	justify-content: space-between;
	list-style: none;
	padding: 3px 0;
	user-select: none;
}

.zdc-collapsible-summary::-webkit-details-marker {
	display: none;
}

.zdc-collapsible-summary:focus-visible {
	border-radius: 4px;
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-collapsible-heading {
	display: grid;
	gap: 2px;
	min-width: 0;
}

.zdc-collapsible-label {
	color: var(--zdc-text-strong);
	font-size: 14px;
	font-weight: 600;
	line-height: 18px;
	overflow-wrap: anywhere;
}

.zdc-collapsible-summary:hover .zdc-collapsible-label {
	color: var(--zdc-text-strong);
}

.zdc-collapsible-description {
	color: var(--zdc-text-muted);
	font-size: 12px;
	font-weight: 400;
	line-height: 16px;
	overflow-wrap: anywhere;
}

.zdc-collapsible-chevron {
	border-bottom: 1.75px solid var(--zdc-text);
	border-right: 1.75px solid var(--zdc-text);
	flex-shrink: 0;
	height: 8px;
	margin-right: 4px;
	opacity: 0.82;
	transform: rotate(-45deg);
	transition: transform 150ms ease;
	width: 8px;
}

.zdc-collapsible-item[open] > .zdc-collapsible-summary .zdc-collapsible-chevron {
	transform: rotate(45deg);
}

.zdc-collapsible-body {
	display: grid;
	gap: 8px;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
	padding-top: 8px;
}

/* Overflow Menu (exact live Discord layout & tokens) */
.zdc-overflow-menu {
	display: inline-block;
	position: relative;
}

.zdc-overflow-menu-open {
	z-index: 40;
}

.zdc-overflow-trigger {
	align-items: center;
	background: var(--zdc-btn-secondary-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	color: var(--zdc-btn-secondary-text);
	cursor: pointer;
	display: inline-flex;
	height: 32px;
	justify-content: center;
	padding: 0;
	transition: background-color 150ms ease;
	user-select: none;
	width: 32px;
}

.zdc-overflow-trigger:hover {
	background: var(--zdc-btn-secondary-hover);
}

.zdc-overflow-trigger:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-overflow-dots {
	font-size: 11px;
	letter-spacing: 1px;
	line-height: 1;
}

.zdc-overflow-popover {
	background: var(--zdc-surface-floating);
	border: 1px solid var(--zdc-border-strong);
	border-radius: 8px;
	box-shadow: var(--zdc-shadow);
	display: grid;
	gap: 2px;
	left: 0;
	margin-top: 6px;
	max-width: 320px;
	min-width: 240px;
	padding: 8px;
	position: absolute;
	top: 100%;
	z-index: 50;
}

.zdc-overflow-group {
	border: 0;
	display: grid;
	gap: 2px;
	margin: 0;
	padding: 0;
}

.zdc-overflow-group + .zdc-overflow-group {
	border-top: 1px solid var(--zdc-border-subtle);
	margin-top: 6px;
	padding-top: 6px;
}

.zdc-overflow-group-label {
	color: var(--zdc-text-muted);
	font-size: 13px;
	font-weight: 500;
	line-height: 18px;
	padding: 6px 8px;
}

.zdc-overflow-item-text {
	display: grid;
	flex: 1 1 auto;
	gap: 2px;
	min-width: 0;
}

.zdc-overflow-item-label {
	font-size: 14px;
	font-weight: 500;
	line-height: 18px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.zdc-overflow-item-description {
	color: var(--zdc-text-muted);
	font-size: 12px;
	font-weight: 400;
	line-height: 16px;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.zdc-overflow-link-arrow {
	color: var(--zdc-text-muted);
	flex-shrink: 0;
	font-size: 15px;
	line-height: 1;
	margin-left: 6px;
}

.zdc-overflow-item {
	align-items: center;
	background: transparent;
	border: 0;
	border-radius: 4px;
	color: var(--zdc-text-strong);
	cursor: pointer;
	display: flex;
	font: inherit;
	gap: 10px;
	padding: 8px;
	text-align: left;
	text-decoration: none;
	transition: background-color 120ms ease;
	width: 100%;
}

.zdc-overflow-item:hover {
	background: var(--zdc-surface-hover);
}

.zdc-overflow-item:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: -2px;
}

.zdc-overflow-item-danger {
	color: var(--zdc-danger-text);
}

.zdc-overflow-item-danger:hover {
	background: rgb(210 45 57 / 14%);
}

.zdc-overflow-item:disabled,
.zdc-overflow-item[aria-disabled="true"] {
	cursor: not-allowed;
	opacity: 0.45;
	pointer-events: none;
}

/* Media Gallery (1-10 live Discord mosaic layouts) */
.zdc-media-gallery {
	border-radius: 8px;
	display: grid;
	gap: 4px;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	max-width: min(600px, 100%);
	overflow: hidden;
	width: 100%;
}

.zdc-gallery-item {
	aspect-ratio: var(--zdc-gallery-aspect, 1 / 1);
	background: var(--zdc-surface-muted);
	border-radius: 4px;
	margin: 0;
	min-height: 0;
	overflow: hidden;
	position: relative;
}

.zdc-gallery-image {
	display: block;
	height: 100%;
	object-fit: cover;
	width: 100%;
}

.zdc-media-gallery-count-1 {
	display: block;
	width: fit-content;
	max-width: min(540px, 100%);
}

.zdc-media-gallery-count-1 .zdc-gallery-item {
	aspect-ratio: var(--zdc-gallery-aspect, auto);
	border-radius: 8px;
	max-height: 350px;
	max-width: 100%;
}

.zdc-media-gallery-count-1 .zdc-gallery-image {
	width: auto;
	height: auto;
	max-width: 100%;
	max-height: 350px;
	object-fit: contain;
}

.zdc-media-gallery-count-2 .zdc-gallery-item {
	aspect-ratio: 1 / 1;
	max-height: 274px;
}

.zdc-media-gallery-count-3 {
	aspect-ratio: 3 / 2;
	grid-template-columns: 2fr 1fr;
	grid-template-rows: repeat(2, minmax(0, 1fr));
	max-height: 400px;
}

.zdc-media-gallery-count-3 .zdc-gallery-item {
	aspect-ratio: auto;
	height: 100%;
	width: 100%;
}

.zdc-media-gallery-count-6 .zdc-gallery-item,
.zdc-media-gallery-count-9 .zdc-gallery-item {
	aspect-ratio: 1 / 1;
}

.zdc-media-gallery-count-4 {
	grid-template-columns: repeat(2, minmax(0, 1fr));
}

.zdc-media-gallery-count-4 .zdc-gallery-item {
	aspect-ratio: 4 / 3;
}

.zdc-media-gallery-count-5 {
	grid-template-columns: repeat(6, minmax(0, 1fr));
}

.zdc-media-gallery-count-3 .zdc-gallery-item:first-child {
	grid-row: span 2;
}

.zdc-media-gallery-count-5 .zdc-gallery-item:nth-child(-n + 2) {
	aspect-ratio: 4 / 3;
	grid-column: span 3;
}

.zdc-media-gallery-count-5 .zdc-gallery-item:nth-child(n + 3) {
	aspect-ratio: 1 / 1;
	grid-column: span 2;
}

.zdc-media-gallery-count-6,
.zdc-media-gallery-count-9 {
	grid-template-columns: repeat(3, minmax(0, 1fr));
}

.zdc-media-gallery-count-7,
.zdc-media-gallery-count-10 {
	grid-template-columns: repeat(6, minmax(0, 1fr));
}

.zdc-media-gallery-count-7 .zdc-gallery-item:first-child,
.zdc-media-gallery-count-10 .zdc-gallery-item:first-child {
	aspect-ratio: 16 / 9;
	grid-column: span 6;
}

.zdc-media-gallery-count-7 .zdc-gallery-item:nth-child(n + 2),
.zdc-media-gallery-count-10 .zdc-gallery-item:nth-child(n + 2) {
	aspect-ratio: 1 / 1;
	grid-column: span 2;
}

.zdc-media-gallery-count-8 {
	grid-template-columns: repeat(6, minmax(0, 1fr));
}

.zdc-media-gallery-count-8 .zdc-gallery-item:nth-child(-n + 2) {
	aspect-ratio: 4 / 3;
	grid-column: span 3;
}

.zdc-media-gallery-count-8 .zdc-gallery-item:nth-child(n + 3) {
	aspect-ratio: 1 / 1;
	grid-column: span 2;
}

.zdc-gallery-alt {
	background: rgb(0 0 0 / 72%);
	border-radius: 4px;
	bottom: 6px;
	color: #fff;
	font-size: 11px;
	font-weight: 700;
	left: 6px;
	line-height: 16px;
	padding: 0 5px;
	position: absolute;
}

.zdc-media-fallback {
	align-items: center;
	color: var(--zdc-text-muted);
	display: flex;
	font-size: 12px;
	justify-content: center;
	padding: 12px;
	text-align: center;
}

/* File component */
.zdc-file.zdc-file-preview {
	display: grid;
	grid-template-columns: auto minmax(0, 1fr);
	gap: 8px;
	padding: 10px;
}
.zdc-file-preview pre {
	grid-column: 1 / -1;
	background: var(--zdc-code-bg);
	border-radius: 4px;
	padding: 8px;
	white-space: pre-wrap;
	overflow: auto;
	overflow-wrap: anywhere;
	margin: 0;
	max-height: 240px;
	min-height: 100px;
	font:
		14px / 18px "gg mono",
		"CordKit Mono Fallback",
		Consolas,
		monospace;
}
.zdc-file {
	align-items: center;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	display: flex;
	gap: 12px;
	max-width: 100%;
	min-width: 0;
	padding: 16px;
	width: 100%;
}

.zdc-file-icon {
	background: #d9e1ff;
	border-radius: 3px;
	display: block;
	flex-shrink: 0;
	height: 40px;
	position: relative;
	width: 30px;
}

.zdc-file-icon::before {
	background: linear-gradient(
		to bottom,
		#7b88cb 0 2px,
		transparent 2px 5px,
		#7b88cb 5px 7px,
		transparent 7px 10px,
		#7b88cb 10px 12px
	);
	content: "";
	height: 12px;
	left: 7px;
	position: absolute;
	top: 18px;
	width: 16px;
}

.zdc-file-icon::after {
	border-left: 10px solid transparent;
	border-top: 10px solid #aeb9e8;
	content: "";
	position: absolute;
	right: 0;
	top: 0;
}

.zdc-file:hover {
	border-color: var(--zdc-border-strong);
}

.zdc-file > a {
	color: inherit;
	min-width: 0;
	text-decoration: none;
}

.zdc-file-details {
	display: grid;
	gap: 2px;
	min-width: 0;
}

.zdc-file-details strong {
	color: var(--zdc-link);
	font-size: 15px;
	font-weight: 500;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.zdc-file-details small {
	color: var(--zdc-text-muted);
	font-size: 12px;
}

.zdc-separator {
	background: none;
	border: 0;
	height: 8px;
	margin: 0;
	min-height: 8px;
	padding: 0;
	width: 100%;
}

hr.zdc-separator {
	background:
		linear-gradient(var(--zdc-border-subtle), var(--zdc-border-subtle)) center / 100% 1px no-repeat;
}

.zdc-separator-large {
	height: 16px;
	min-height: 16px;
}

.zdc-action-row {
	align-items: center;
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
	max-width: 100%;
	min-width: 0;
	width: 100%;
}

/* Exact live Discord Buttons (height 32px, radius 8px, font 14px/500) */
.zdc-button {
	--zdc-button-active: var(--zdc-btn-secondary-active);
	--zdc-button-border: var(--zdc-border-subtle);
	--zdc-button-color: var(--zdc-btn-secondary-bg);
	--zdc-button-hover: var(--zdc-btn-secondary-hover);
	--zdc-button-text: var(--zdc-btn-secondary-text);
	align-items: center;
	background: var(--zdc-button-color);
	border: 1px solid var(--zdc-button-border);
	border-radius: var(--zdc-radius);
	color: var(--zdc-button-text);
	cursor: pointer;
	display: inline-flex;
	font: inherit;
	font-size: var(--zdc-font-size, 14px);
	font-weight: 500;
	gap: 6px;
	height: 32px;
	justify-content: center;
	line-height: 18px;
	max-width: 100%;
	min-width: 0;
	padding: 3px 12px;
	text-decoration: none;
	transition:
		background-color 150ms ease,
		opacity 150ms ease;
	white-space: nowrap;
}

.zdc-button:hover {
	background: var(--zdc-button-hover);
}

.zdc-button:active {
	background: var(--zdc-button-active);
}

.zdc-button-emoji {
	display: inline-flex;
	font-size: 1.1em;
	line-height: 1;
}

.zdc-button-custom-emoji {
	height: 1.25em;
	object-fit: contain;
	width: 1.25em;
}

.zdc-button-external {
	font-size: 0;
	height: 14px;
	line-height: 1;
	margin-left: 2px;
	position: relative;
	width: 14px;
}

.zdc-button-external::before {
	border: 1.5px solid currentcolor;
	border-radius: 2px;
	bottom: 0;
	content: "";
	height: 9px;
	left: 0;
	position: absolute;
	width: 9px;
}

.zdc-button-external::after {
	background: linear-gradient(135deg, transparent 46%, currentcolor 47% 53%, transparent 54%);
	border-right: 1.5px solid currentcolor;
	border-top: 1.5px solid currentcolor;
	content: "";
	height: 7px;
	position: absolute;
	right: 0;
	top: 0;
	width: 7px;
}

.zdc-button-1,
.zdc-shell-button-primary {
	--zdc-button-active: var(--zdc-brand-active);
	--zdc-button-border: rgb(255 255 255 / 8%);
	--zdc-button-color: var(--zdc-brand);
	--zdc-button-hover: var(--zdc-brand-hover);
	--zdc-button-text: #ffffff;
}

.zdc-button-2,
.zdc-shell-button-secondary {
	--zdc-button-active: var(--zdc-btn-secondary-active);
	--zdc-button-border: var(--zdc-border-subtle);
	--zdc-button-color: var(--zdc-btn-secondary-bg);
	--zdc-button-hover: var(--zdc-btn-secondary-hover);
	--zdc-button-text: var(--zdc-btn-secondary-text);
}

.zdc-button-3,
.zdc-shell-button-success {
	--zdc-button-active: var(--zdc-success-active);
	--zdc-button-border: rgb(255 255 255 / 8%);
	--zdc-button-color: var(--zdc-success);
	--zdc-button-hover: var(--zdc-success-hover);
	--zdc-button-text: #ffffff;
}

.zdc-button-4,
.zdc-shell-button-destructive {
	--zdc-button-active: var(--zdc-danger-active);
	--zdc-button-border: rgb(255 255 255 / 8%);
	--zdc-button-color: var(--zdc-danger);
	--zdc-button-hover: var(--zdc-danger-hover);
	--zdc-button-text: #ffffff;
}

.zdc-button-5 {
	--zdc-button-active: var(--zdc-btn-secondary-active);
	--zdc-button-border: var(--zdc-border-subtle);
	--zdc-button-color: var(--zdc-btn-secondary-bg);
	--zdc-button-hover: var(--zdc-btn-secondary-hover);
	--zdc-button-text: var(--zdc-btn-secondary-text);
}

.zdc-button-6 {
	--zdc-button-active: var(--zdc-brand-active);
	--zdc-button-border: rgb(255 255 255 / 8%);
	--zdc-button-color: var(--zdc-brand);
	--zdc-button-hover: var(--zdc-brand-hover);
	--zdc-button-text: #ffffff;
}

/* Inputs & Custom Discord Select Menu */
.zdc-select-wrap {
	max-width: 100%;
	min-width: 0;
	position: relative;
	width: 100%;
}

.zdc-select,
.zdc-input,
.zdc-file-upload {
	background: var(--zdc-input-bg);
	border: 1px solid var(--zdc-border);
	border-radius: 8px;
	color: var(--zdc-text-strong);
	font: inherit;
	max-width: 100%;
	min-height: 40px;
	min-width: 0;
	padding: 8px 12px;
	transition:
		border-color 120ms ease,
		background-color 120ms ease;
	width: 100%;
}

.zdc-select-trigger {
	align-items: center;
	cursor: pointer;
	display: flex;
	gap: 8px;
	justify-content: space-between;
	text-align: left;
}

.zdc-button:disabled,
.zdc-button[aria-disabled="true"],
.zdc-select:disabled {
	cursor: not-allowed;
	opacity: 0.5;
	pointer-events: none;
}

.zdc-select-open {
	border-color: var(--zdc-brand);
}

.zdc-input:hover,
.zdc-file-upload:hover {
	border-color: var(--zdc-border-strong);
}

.zdc-select:focus-visible,
.zdc-input:focus-visible,
.zdc-file-upload:focus-visible {
	border-color: var(--zdc-focus);
}

.zdc-select-value {
	align-items: center;
	display: flex;
	flex: 1 1 auto;
	min-width: 0;
}

.zdc-select-placeholder {
	color: var(--zdc-text-muted);
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.zdc-select-single {
	align-items: center;
	display: inline-flex;
	gap: 8px;
	min-width: 0;
}

.zdc-select-single-label {
	color: var(--zdc-text-strong);
	font-weight: 500;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.zdc-select-chips {
	display: flex;
	flex-wrap: wrap;
	gap: 4px;
}

.zdc-select-chip {
	align-items: center;
	background: var(--zdc-btn-secondary-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 6px;
	color: var(--zdc-text-strong);
	display: inline-flex;
	font-size: 12px;
	font-weight: 500;
	gap: 5px;
	padding: 2px 6px;
}

.zdc-select-chip-remove {
	align-items: center;
	border-radius: 4px;
	color: var(--zdc-text-muted);
	cursor: pointer;
	display: inline-flex;
	font-size: 13px;
	height: 16px;
	justify-content: center;
	line-height: 1;
	width: 16px;
}

.zdc-select-chip-remove:hover {
	background: var(--zdc-surface-hover);
	color: var(--zdc-text-strong);
}

.zdc-select-chevron {
	align-items: center;
	color: var(--zdc-text-muted);
	display: inline-flex;
	flex-shrink: 0;
	transition:
		color 120ms ease,
		transform 150ms ease;
}

.zdc-select-open .zdc-select-chevron,
.zdc-select-trigger:hover .zdc-select-chevron {
	color: var(--zdc-text-strong);
}

.zdc-select-chevron-open {
	transform: rotate(180deg);
}

.zdc-select-popover {
	background: var(--zdc-surface-floating);
	border: 1px solid var(--zdc-border-strong);
	border-radius: 8px;
	box-shadow: var(--zdc-shadow);
	display: grid;
	gap: 2px;
	max-height: 280px;
	overflow-y: auto;
	padding: 6px;
	width: 100%;
	z-index: 80;
}

.zdc-select-option {
	align-items: center;
	background: transparent;
	border: 0;
	border-radius: 6px;
	color: var(--zdc-text);
	cursor: pointer;
	display: flex;
	font: inherit;
	gap: 10px;
	padding: 8px 10px;
	text-align: left;
	transition: background-color 100ms ease;
	width: 100%;
}

.zdc-select-option:hover,
.zdc-select-option-active {
	background: var(--zdc-surface-hover);
}

.zdc-select-option-selected {
	background: rgb(88 101 242 / 14%);
}

.zdc-select-option-selected:hover {
	background: rgb(88 101 242 / 22%);
}

.zdc-select-opt-emoji {
	align-items: center;
	display: inline-flex;
	flex-shrink: 0;
	font-size: 16px;
	line-height: 1;
}

.zdc-select-opt-text {
	display: grid;
	flex: 1 1 auto;
	gap: 2px;
	min-width: 0;
}

.zdc-select-opt-label {
	color: var(--zdc-text-strong);
	font-size: 14px;
	font-weight: 500;
	line-height: 1.25;
}

.zdc-select-opt-desc {
	color: var(--zdc-text-muted);
	font-size: 12px;
	line-height: 1.3;
}

.zdc-select-check {
	align-items: center;
	background: var(--zdc-brand);
	border-radius: 50%;
	color: #ffffff;
	display: inline-flex;
	flex-shrink: 0;
	height: 20px;
	justify-content: center;
	width: 20px;
}

.zdc-select-empty {
	color: var(--zdc-text-muted);
	font-size: 13px;
	padding: 10px 12px;
	text-align: center;
}

.zdc-file-dropzone {
	background: var(--zdc-input-bg);
	border: 1px solid var(--zdc-border);
	border-radius: 8px;
	display: grid;
	gap: 8px;
	transition:
		border-color 120ms ease,
		background-color 120ms ease;
}

.zdc-file-dropzone:hover,
.zdc-file-dropzone-dragging {
	border-color: var(--zdc-brand);
}

.zdc-file-upload-input {
	height: 1px;
	opacity: 0;
	overflow: hidden;
	position: absolute;
	width: 1px;
}

.zdc-file-dropzone-trigger {
	align-items: center;
	background: transparent;
	border: 0;
	color: var(--zdc-text);
	cursor: pointer;
	display: grid;
	gap: 6px;
	justify-items: center;
	padding: 22px 16px;
	text-align: center;
	width: 100%;
}

.zdc-file-dropzone-icon {
	color: var(--zdc-text-strong);
	margin-bottom: 2px;
}

.zdc-file-dropzone-text {
	color: var(--zdc-text);
	font-size: 14px;
	font-weight: 500;
}

.zdc-file-dropzone-browse {
	color: var(--zdc-link);
}

.zdc-file-dropzone-trigger:hover .zdc-file-dropzone-browse {
	text-decoration: underline;
}

.zdc-file-dropzone-hint {
	color: var(--zdc-text-muted);
	font-size: 12px;
}

.zdc-file-dropzone-list {
	display: grid;
	gap: 8px;
	padding: 0 12px 12px;
}

.zdc-file-preview-item {
	align-items: center;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	display: flex;
	gap: 10px;
	min-width: 0;
	padding: 6px 8px;
	transition: border-color 120ms ease;
}

.zdc-file-preview-item:hover {
	border-color: var(--zdc-border);
}

.zdc-file-preview-thumb-btn {
	background: var(--zdc-surface-muted);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 6px;
	cursor: zoom-in;
	flex-shrink: 0;
	height: 44px;
	overflow: hidden;
	padding: 0;
	transition:
		border-color 120ms ease,
		transform 120ms ease;
	width: 44px;
}

.zdc-file-preview-thumb-btn:hover {
	border-color: var(--zdc-brand);
	transform: scale(1.03);
}

.zdc-file-preview-thumb-btn:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-file-preview-thumb {
	display: block;
	height: 100%;
	object-fit: cover;
	width: 100%;
}

.zdc-file-preview-doc {
	align-items: center;
	background: var(--zdc-surface-muted);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 6px;
	color: var(--zdc-text-muted);
	display: inline-flex;
	flex-shrink: 0;
	height: 44px;
	justify-content: center;
	width: 44px;
}

.zdc-file-preview-meta {
	display: grid;
	flex: 1 1 auto;
	gap: 2px;
	min-width: 0;
}

.zdc-file-preview-name {
	color: var(--zdc-text-strong);
	font-size: 13px;
	font-weight: 500;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.zdc-file-preview-size {
	color: var(--zdc-text-muted);
	font-size: 11px;
}

.zdc-file-preview-remove {
	align-items: center;
	background: transparent;
	border: 0;
	border-radius: 6px;
	color: var(--zdc-text-muted);
	cursor: pointer;
	display: inline-flex;
	flex-shrink: 0;
	font-size: 13px;
	height: 26px;
	justify-content: center;
	padding: 0;
	transition:
		color 120ms ease,
		background-color 120ms ease;
	width: 26px;
}

.zdc-file-preview-remove:hover {
	background: rgb(210 45 57 / 16%);
	color: var(--zdc-danger-text);
}

.zdc-lightbox-backdrop {
	align-items: center;
	background: rgb(0 0 0 / 78%);
	container-type: normal;
	display: flex;
	inset: 0;
	justify-content: center;
	padding: 24px;
	position: fixed;
	z-index: 1200;
}

.zdc-lightbox-dismiss {
	background: transparent;
	border: 0;
	cursor: zoom-out;
	inset: 0;
	padding: 0;
	position: absolute;
}

.zdc-lightbox-frame {
	display: grid;
	gap: 8px;
	margin: 0;
	max-height: 90vh;
	max-width: 90vw;
	position: relative;
	z-index: 1;
}

.zdc-lightbox-image {
	border-radius: 8px;
	box-shadow: 0 12px 36px rgb(0 0 0 / 60%);
	display: block;
	max-height: calc(90vh - 36px);
	max-width: 90vw;
	object-fit: contain;
}

.zdc-lightbox-caption {
	color: #f2f3f5;
	display: flex;
	font-size: 12px;
	gap: 12px;
	justify-content: space-between;
	opacity: 0.85;
}

/* ColorPicker (live Discord Visual Refresh full-width bar + collapsible presets) */
.zdc-color-picker {
	display: grid;
	gap: 8px;
	grid-template-columns: minmax(0, 1fr);
	max-width: 100%;
	min-width: 0;
	width: 100%;
}

.zdc-color-picker-row {
	align-items: center;
	background: var(--zdc-input-bg);
	border: 1px solid var(--zdc-border);
	border-radius: 8px;
	box-sizing: border-box;
	display: flex;
	gap: 10px;
	max-width: 100%;
	min-height: 44px;
	min-width: 0;
	padding: 6px 10px 6px 12px;
	transition: border-color 120ms ease;
	width: 100%;
}

.zdc-color-picker-row:hover {
	border-color: var(--zdc-border-strong);
}

.zdc-color-picker-row:focus-within {
	border-color: var(--zdc-brand);
}

.zdc-color-picker-swatch {
	appearance: none;
	background: transparent;
	border: 1px solid var(--zdc-border);
	border-radius: 4px;
	cursor: pointer;
	flex: 0 0 22px;
	height: 22px;
	padding: 0;
	width: 22px;
}

.zdc-color-picker-swatch::-webkit-color-swatch-wrapper {
	padding: 0;
}

.zdc-color-picker-swatch::-webkit-color-swatch {
	border: 0;
	border-radius: 3px;
}

.zdc-color-picker-hex-input {
	background: transparent;
	border: 0;
	color: var(--zdc-text-strong);
	flex: 1 1 auto;
	font-family: var(--zdc-font);
	font-size: 14px;
	font-weight: 500;
	min-width: 0;
	outline: none;
}

.zdc-color-picker-actions {
	align-items: center;
	display: inline-flex;
	gap: 6px;
}

.zdc-color-picker-clear {
	align-items: center;
	background: var(--zdc-text-muted);
	border: 0;
	border-radius: 50%;
	color: var(--zdc-surface);
	cursor: pointer;
	display: inline-flex;
	font-size: 13px;
	font-weight: 700;
	height: 18px;
	justify-content: center;
	line-height: 1;
	padding: 0;
	transition: background-color 120ms ease;
	width: 18px;
}

.zdc-color-picker-clear:hover {
	background: var(--zdc-text-strong);
}

.zdc-color-picker-chevron {
	align-items: center;
	background: transparent;
	border: 0;
	border-radius: 4px;
	color: var(--zdc-text-muted);
	cursor: pointer;
	display: inline-flex;
	height: 24px;
	justify-content: center;
	padding: 0;
	transition:
		color 120ms ease,
		transform 150ms ease;
	width: 24px;
}

.zdc-color-picker-chevron:hover {
	color: var(--zdc-text-strong);
}

.zdc-color-picker-chevron-open {
	transform: rotate(180deg);
}

.zdc-color-picker-presets {
	border: 0;
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	margin: 0;
	padding: 0;
}

.zdc-color-preset {
	border: 2px solid transparent;
	border-radius: 50%;
	box-shadow: inset 0 0 0 1px var(--zdc-border-strong);
	cursor: pointer;
	height: 22px;
	padding: 0;
	transition:
		transform 120ms ease,
		box-shadow 120ms ease;
	width: 22px;
}

.zdc-color-preset:hover {
	transform: scale(1.12);
}

.zdc-color-preset-active {
	border-color: var(--zdc-text-strong);
	box-shadow:
		0 0 0 2px var(--zdc-surface),
		inset 0 0 0 1px rgb(0 0 0 / 22%);
}

/* Modal preview shell (live Discord Visual Refresh parity) */
.zdc-modal {
	background: var(--zdc-surface-floating);
	border: 1px solid var(--zdc-border);
	border-radius: var(--zdc-custom-radius, 12px);
	box-sizing: border-box;
	box-shadow: var(--zdc-shadow);
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	max-width: min(460px, 100%);
	min-width: 0;
	overflow: hidden;
	width: 100%;
}

.zdc-modal-header {
	align-items: center;
	display: flex;
	gap: 12px;
	justify-content: space-between;
	padding: 18px 20px 10px;
}

.zdc-modal-header-title {
	align-items: center;
	display: flex;
	gap: 10px;
	min-width: 0;
}

.zdc-modal-app-icon {
	border-radius: 50%;
	flex-shrink: 0;
	height: 24px;
	object-fit: cover;
	width: 24px;
}

.zdc-modal-title {
	color: var(--zdc-text-strong);
	font-size: 20px;
	font-weight: 700;
	line-height: 1.25;
	margin: 0;
}

.zdc-modal-close {
	align-items: center;
	background: transparent;
	border: 0;
	border-radius: 6px;
	color: var(--zdc-text-muted);
	cursor: pointer;
	display: inline-flex;
	flex-shrink: 0;
	font-size: 16px;
	height: 28px;
	justify-content: center;
	padding: 0;
	transition:
		color 120ms ease,
		background-color 120ms ease;
	width: 28px;
}

.zdc-modal-close:hover {
	background: var(--zdc-surface-hover);
	color: var(--zdc-text-strong);
}

.zdc-modal-notice {
	align-items: flex-start;
	background: rgb(240 178 50 / 7%);
	border: 1px solid rgb(240 178 50 / 28%);
	border-radius: 8px;
	color: var(--zdc-text);
	display: flex;
	font-size: 13px;
	gap: 10px;
	line-height: 1.4;
	padding: 12px 14px;
}

.zdc-modal-notice strong {
	color: var(--zdc-text-strong);
}

.zdc-modal-notice-icon {
	color: #f0b232;
	flex-shrink: 0;
	font-size: 13px;
	line-height: 1.3;
}

.zdc-modal-body {
	display: grid;
	gap: 18px;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
	padding: 10px 20px 20px;
}

.zdc-modal-footer {
	background: var(--zdc-surface-floating);
	border-top: 1px solid var(--zdc-border-subtle);
	display: grid;
	gap: 12px;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	padding: 16px 20px;
}

.zdc-modal-btn {
	min-height: 40px;
	width: 100%;
}

.zdc-label {
	display: grid;
	gap: 6px;
	grid-template-columns: minmax(0, 1fr);
	max-width: 100%;
	min-width: 0;
}

.zdc-label-inline-checkbox {
	align-items: flex-start;
	display: flex;
	gap: 10px;
	min-width: 0;
}

.zdc-label-inline-checkbox > * {
	min-width: 0;
}

.zdc-label-inline-text {
	display: grid;
	gap: 3px;
	min-width: 0;
}

.zdc-label-title,
.zdc-choice-group legend {
	color: var(--zdc-text-strong);
	font-size: 15px;
	font-weight: 600;
	line-height: 1.3;
}

.zdc-label-required {
	color: #f23f43;
	margin-left: 4px;
}

.zdc-label-description,
.zdc-choice small {
	color: var(--zdc-text-muted);
	font-size: 13px;
	line-height: 1.35;
}

.zdc-choice-group {
	border: 0;
	display: grid;
	gap: 10px;
	margin: 4px 0 0;
	padding: 0;
}

.zdc-sr-only {
	border: 0;
	clip-path: inset(50%);
	height: 1px;
	margin: -1px;
	overflow: hidden;
	padding: 0;
	position: absolute;
	white-space: nowrap;
	width: 1px;
}

.zdc-choice {
	align-items: flex-start;
	border-radius: 6px;
	cursor: pointer;
	display: flex;
	gap: 10px;
	margin: -4px -6px;
	padding: 4px 6px;
	transition: background-color 120ms ease;
}

.zdc-choice:hover {
	background: var(--zdc-surface-hover);
}

.zdc-checkbox {
	align-items: center;
	border-radius: 6px;
	cursor: pointer;
	display: inline-flex;
	gap: 10px;
	padding: 4px 2px;
	transition: background-color 120ms ease;
	width: fit-content;
}

.zdc-label-inline-checkbox .zdc-checkbox {
	padding: 1px 0 0;
}

.zdc-checkbox:hover {
	background: var(--zdc-surface-hover);
}

.zdc-choice input[type="radio"] {
	appearance: none;
	background: transparent;
	border: 1.5px solid var(--zdc-border-strong);
	border-radius: 50%;
	cursor: pointer;
	flex: 0 0 20px;
	height: 20px;
	margin: 1px 0 0;
	position: relative;
	transition:
		border-color 120ms ease,
		background-color 120ms ease;
	width: 20px;
}

.zdc-choice input[type="radio"]::after {
	background: #ffffff;
	border-radius: 50%;
	content: "";
	height: 8px;
	left: 50%;
	opacity: 0;
	position: absolute;
	top: 50%;
	transform: translate(-50%, -50%) scale(0.4);
	transition:
		opacity 120ms ease,
		transform 120ms ease;
	width: 8px;
}

.zdc-choice input[type="radio"]:checked {
	background: var(--zdc-brand);
	border-color: var(--zdc-brand);
}

.zdc-choice input[type="radio"]:checked::after {
	opacity: 1;
	transform: translate(-50%, -50%) scale(1);
}

.zdc-choice input[type="checkbox"],
.zdc-checkbox input[type="checkbox"] {
	appearance: none;
	background: transparent;
	border: 1.5px solid var(--zdc-border-strong);
	border-radius: 5px;
	cursor: pointer;
	flex: 0 0 20px;
	height: 20px;
	margin: 1px 0 0;
	position: relative;
	transition:
		border-color 120ms ease,
		background-color 120ms ease;
	width: 20px;
}

.zdc-choice input[type="checkbox"]::after,
.zdc-checkbox input[type="checkbox"]::after {
	border-bottom: 2.2px solid #ffffff;
	border-right: 2.2px solid #ffffff;
	content: "";
	height: 10px;
	left: 50%;
	opacity: 0;
	position: absolute;
	top: 46%;
	transform: translate(-50%, -50%) rotate(40deg) scale(0.6);
	transition:
		opacity 120ms ease,
		transform 120ms ease;
	width: 5px;
}

.zdc-choice input[type="checkbox"]:checked,
.zdc-checkbox input[type="checkbox"]:checked {
	background: var(--zdc-brand);
	border-color: var(--zdc-brand);
}

.zdc-choice input[type="checkbox"]:checked::after,
.zdc-checkbox input[type="checkbox"]:checked::after {
	opacity: 1;
	transform: translate(-50%, -50%) rotate(40deg) scale(1);
}

.zdc-choice-text {
	display: grid;
	gap: 2px;
	min-width: 0;
}

.zdc-choice-text strong {
	color: var(--zdc-text-strong);
	font-size: 15px;
	font-weight: 500;
}

/* Click-to-reveal Spoilers (exact live Discord pill) */
.zdc-spoiler-toggle {
	height: 1px;
	opacity: 0;
	overflow: hidden;
	position: absolute;
	width: 1px;
}

.zdc-spoiler-box {
	background: var(--zdc-spoiler-mask);
	border-radius: 8px;
	display: inline-block;
	overflow: hidden;
	position: relative;
}

.zdc-spoiler-fill,
.zdc-spoiler-file,
.zdc-spoiler-container {
	display: block;
	width: 100%;
}

.zdc-spoiler-fill {
	height: 100%;
}

.zdc-spoiler-content {
	display: block;
	filter: blur(28px) opacity(0.18);
	height: 100%;
	transition: filter 180ms ease;
	width: 100%;
}

.zdc-spoiler-overlay {
	align-items: center;
	background: transparent;
	border: 0;
	cursor: pointer;
	display: flex;
	inset: 0;
	justify-content: center;
	padding: 0;
	position: absolute;
	width: 100%;
	z-index: 2;
}

.zdc-spoiler-overlay:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: -2px;
}

.zdc-spoiler-badge {
	background: rgb(0 0 0 / 60%);
	border-radius: 20px;
	color: #e4e4e6;
	font-size: 15px;
	font-weight: 600;
	letter-spacing: 0.04em;
	line-height: 15px;
	padding: 8px 12px;
	pointer-events: none;
	transition: opacity 150ms ease;
}

.zdc-spoiler-thumbnail .zdc-spoiler-badge {
	font-size: 9px;
	letter-spacing: 0.03em;
	line-height: 1;
	padding: 3px 6px;
	white-space: nowrap;
}

.zdc-spoiler-revealed {
	background: transparent;
	overflow: visible;
}

.zdc-spoiler-revealed > .zdc-spoiler-content,
.zdc-spoiler-toggle:checked + .zdc-spoiler-content {
	filter: none;
}

.zdc-spoiler-toggle:checked ~ .zdc-spoiler-badge {
	opacity: 0;
}

.zdc-spoiler-box:has(.zdc-spoiler-toggle:checked) {
	background: transparent;
	cursor: default;
	overflow: visible;
}

.zdc-spoiler-box:has(.zdc-spoiler-toggle:focus-visible) {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-inline-spoiler-box {
	cursor: pointer;
	display: inline;
	position: relative;
}

.zdc-inline-spoiler {
	background: var(--zdc-spoiler-mask);
	border-radius: 3px;
	color: transparent;
	cursor: pointer;
	padding: 0 3px;
	transition:
		background-color 140ms ease,
		color 140ms ease;
}

.zdc-inline-spoiler-box .zdc-spoiler-toggle:not(:checked) + .zdc-inline-spoiler > * {
	visibility: hidden;
}

.zdc-unknown-component {
	background: rgb(210 45 57 / 12%);
	border: 1px solid var(--zdc-danger);
	border-radius: var(--zdc-radius);
	color: var(--zdc-danger-text);
	font-size: 12px;
	padding: 6px 8px;
}

/* Message Shell */
.zdc-messages {
	background: var(--zdc-surface);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: var(--zdc-custom-radius, 10px);
	color: var(--zdc-text);
	max-width: 100%;
	overflow: visible;
	padding: 16px 0;
}

.zdc-message {
	display: grid;
	gap: 4px 14px;
	grid-template-columns: 40px minmax(0, 1fr);
	max-width: 100%;
	padding: 4px var(--zdc-padding, 16px);
	position: relative;
	scroll-margin-block: 96px;
	transition: background-color 220ms ease;
}

.zdc-message + .zdc-message {
	margin-top: var(--zdc-message-gap, 12px);
}

.zdc-message:hover {
	background: var(--zdc-surface-hover);
}

.zdc-message-reply-slot {
	grid-column: 1 / -1;
	margin-bottom: 2px;
	min-width: 0;
}

.zdc-message-ephemeral {
	background: rgb(88 101 242 / 7%);
	border-left: 2px solid var(--zdc-brand);
	padding-left: 14px;
}

.zdc-message-highlighted {
	background: rgb(88 101 242 / 14%);
	border-left: 2px solid var(--zdc-brand);
	padding-left: 14px;
}

.zdc-message-mentioned {
	background: rgb(240 178 50 / 10%);
	border-left: 2px solid #f0b232;
	padding-left: 14px;
}

.zdc-message-mentioned:hover {
	background: rgb(240 178 50 / 14%);
}

@keyframes zdc-message-jump-flash {
	0% {
		background-color: rgb(88 101 242 / 30%);
		box-shadow: inset 3px 0 0 var(--zdc-brand);
	}
	45% {
		background-color: rgb(88 101 242 / 22%);
		box-shadow: inset 3px 0 0 var(--zdc-brand);
	}
	100% {
		background-color: transparent;
		box-shadow: inset 3px 0 0 transparent;
	}
}

.zdc-message-jump-highlight {
	animation: zdc-message-jump-flash 2s ease-out forwards;
}

@media (prefers-reduced-motion: reduce) {
	.zdc-message-jump-highlight {
		animation: none;
		background-color: rgb(88 101 242 / 20%);
		box-shadow: inset 3px 0 0 var(--zdc-brand);
	}
}

.zdc-ephemeral-bar {
	align-items: center;
	color: var(--zdc-text-muted);
	display: flex;
	flex-wrap: wrap;
	font-size: 12px;
	gap: 6px;
	margin-top: 6px;
}

.zdc-ephemeral-dismiss {
	background: transparent;
	border: 0;
	color: var(--zdc-link);
	cursor: pointer;
	font: inherit;
	font-weight: 500;
	padding: 0;
}

.zdc-ephemeral-dismiss:hover {
	text-decoration: underline;
}

.zdc-avatar {
	align-items: center;
	background: var(--zdc-surface-muted);
	border-radius: 50%;
	display: flex;
	height: 40px;
	justify-content: center;
	overflow: hidden;
	width: 40px;
}

.zdc-avatar img {
	height: 100%;
	object-fit: cover;
	width: 100%;
}

.zdc-message-body,
.zdc-message-content {
	min-width: 0;
}

.zdc-message-header {
	align-items: center;
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	margin-bottom: 4px;
	min-height: 22px;
}

.zdc-author {
	color: var(--zdc-text-strong);
	font-size: 16px;
	font-weight: 500;
	line-height: 22px;
}

.zdc-author-trigger {
	background: transparent;
	border: 0;
	color: inherit;
	cursor: pointer;
	font: inherit;
	padding: 0;
	text-align: left;
}

.zdc-avatar-trigger {
	border-radius: 50%;
	display: block;
	line-height: 0;
}

.zdc-avatar-trigger:hover .zdc-avatar {
	filter: brightness(1.08);
}

.zdc-popout-anchor {
	display: inline-block;
	position: relative;
}

.zdc-user-popout {
	background: var(--zdc-surface-floating);
	border: 1px solid var(--zdc-border-strong);
	border-radius: 10px;
	box-shadow: var(--zdc-shadow);
	left: 0;
	margin-top: 8px;
	overflow: hidden;
	position: absolute;
	top: 100%;
	width: min(340px, calc(100vw - 24px));
	z-index: 60;
}

.zdc-user-popout-banner {
	display: flex;
	height: 120px;
	justify-content: flex-end;
	padding: 10px;
	position: relative;
	width: 100%;
}

.zdc-user-popout-more {
	align-items: center;
	background: rgb(0 0 0 / 50%);
	border-radius: 50%;
	color: #fff;
	display: inline-flex;
	font-size: 10px;
	height: 28px;
	justify-content: center;
	letter-spacing: 1px;
	width: 28px;
}

.zdc-user-popout-body {
	display: grid;
	gap: 14px;
	padding: 0 16px 16px;
}

.zdc-user-popout-avatar-wrap {
	display: inline-block;
	margin-top: -46px;
	position: relative;
	width: 92px;
}

.zdc-user-popout-avatar {
	align-items: center;
	background: var(--zdc-surface-muted);
	border: 6px solid var(--zdc-surface-floating);
	border-radius: 50%;
	display: flex;
	font-size: 28px;
	font-weight: 700;
	height: 92px;
	justify-content: center;
	overflow: hidden;
	width: 92px;
}

.zdc-user-popout-avatar img {
	height: 100%;
	object-fit: cover;
	width: 100%;
}

.zdc-status-dot {
	border: 4px solid var(--zdc-surface-floating);
	border-radius: 50%;
	bottom: 2px;
	height: 24px;
	position: absolute;
	right: 2px;
	width: 24px;
}

.zdc-status-online {
	background: #23a55a;
}

.zdc-status-idle {
	background: #f0b232;
}

.zdc-status-dnd {
	background: #f23f43;
}

.zdc-status-offline {
	background: #80848e;
}

.zdc-user-popout-identity {
	display: grid;
	gap: 4px;
}

.zdc-user-popout-name-row {
	align-items: center;
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
}

.zdc-user-popout-displayname {
	color: var(--zdc-text-strong);
	font-size: 20px;
	font-weight: 700;
	line-height: 1.2;
}

.zdc-user-popout-badges {
	display: flex;
	gap: 6px;
}

.zdc-user-popout-handle-row {
	align-items: center;
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
}

.zdc-user-popout-username {
	color: var(--zdc-text);
	font-size: 14px;
}

.zdc-command-badge {
	color: #57f287;
	font-family: "gg mono", "CordKit Mono Fallback", "Consolas", "Menlo", monospace;
	font-size: 13px;
	font-weight: 700;
}

.zdc-user-popout-mutual {
	color: var(--zdc-text-muted);
	font-size: 12px;
	margin-top: 2px;
}

.zdc-user-popout-cta {
	align-items: center;
	background: var(--zdc-brand);
	border: 0;
	border-radius: 8px;
	color: #ffffff;
	cursor: pointer;
	display: flex;
	font: inherit;
	font-size: 14px;
	font-weight: 500;
	height: 36px;
	justify-content: center;
	padding: 0 16px;
	transition: background-color 140ms ease;
	width: 100%;
}

.zdc-user-popout-cta:hover {
	background: var(--zdc-brand-hover);
}

.zdc-user-popout-cta:active {
	background: var(--zdc-brand-active);
}

.zdc-link,
.zdc-link:visited {
	color: var(--zdc-link);
	text-decoration: none;
}

.zdc-link:hover,
.zdc-link:focus-visible {
	color: var(--zdc-link);
	text-decoration: underline;
}

.zdc-user-popout-card {
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	display: grid;
	gap: 4px;
	padding: 10px 12px;
}

.zdc-user-popout-card-title {
	color: var(--zdc-text-muted);
	font-size: 12px;
	font-weight: 600;
}

.zdc-user-popout-activity-row {
	align-items: center;
	color: var(--zdc-text-strong);
	display: flex;
	font-size: 13px;
	font-weight: 500;
	gap: 6px;
}

.zdc-user-popout-section {
	display: grid;
	gap: 6px;
}

.zdc-user-popout-heading {
	color: var(--zdc-text-muted);
	font-size: 12px;
	font-weight: 600;
}

.zdc-user-popout-bio,
.zdc-user-popout-meta {
	color: var(--zdc-text);
	font-size: 14px;
	line-height: 1.375;
	margin: 0;
}

.zdc-user-popout-bio {
	white-space: pre-line;
	word-break: break-word;
}

.zdc-user-popout-roles {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
}

.zdc-role-pill {
	align-items: center;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 4px;
	color: var(--zdc-text-strong);
	display: inline-flex;
	font-size: 12px;
	font-weight: 500;
	gap: 6px;
	padding: 3px 8px;
	transition:
		background-color 120ms ease,
		border-color 120ms ease;
}

.zdc-role-pill:hover {
	background: var(--zdc-surface-hover);
	border-color: var(--zdc-border-strong);
}

.zdc-role-dot {
	border-radius: 50%;
	display: inline-block;
	height: 10px;
	width: 10px;
}

.zdc-user-popout-message-box {
	margin-top: 2px;
}

.zdc-user-popout-input {
	background: var(--zdc-input-bg);
	border: 1px solid var(--zdc-border);
	border-radius: 8px;
	color: var(--zdc-text-strong);
	font: inherit;
	font-size: 13px;
	padding: 9px 12px;
	width: 100%;
}

.zdc-user-popout-input::placeholder {
	color: var(--zdc-text-muted);
}

.zdc-app-badge {
	align-items: center;
	background: var(--zdc-brand);
	border-radius: 4px;
	color: #fff;
	display: inline-flex;
	font-size: 10px;
	font-weight: 600;
	gap: 2px;
	height: 16px;
	line-height: 1;
	padding: 0 5px;
}

.zdc-app-check {
	font-size: 9px;
}

.zdc-message-header time {
	font-weight: 500;
	line-height: 22px;
}
.zdc-message-header time,
.zdc-edited-label {
	color: var(--zdc-text-muted);
	font-size: 12px;
}

.zdc-message-content > .zdc-text-display {
	font-size: 16px;
	line-height: 22px;
}
.zdc-message-content {
	display: grid;
	gap: 6px;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
	overflow-wrap: anywhere;
}

/* Date Divider */
.zdc-date-divider {
	align-items: center;
	color: var(--zdc-text-muted);
	display: flex;
	font-size: 12px;
	font-weight: 600;
	gap: 8px;
	margin: 12px 16px;
}

.zdc-date-divider::before,
.zdc-date-divider::after {
	background: var(--zdc-border-subtle);
	content: "";
	flex: 1 1 auto;
	height: 1px;
}

/* System Message */
.zdc-system-message {
	align-items: baseline;
	color: var(--zdc-text-muted);
	display: flex;
	flex-wrap: wrap;
	font-size: 14px;
	gap: 8px;
	padding: 4px 16px;
}

.zdc-system-icon {
	display: inline-flex;
	justify-content: center;
	width: 40px;
}

.zdc-system-join .zdc-system-icon {
	color: #23a55a;
}

.zdc-system-leave .zdc-system-icon {
	color: var(--zdc-danger-text);
}

.zdc-system-boost .zdc-system-icon {
	color: #ff73fa;
}

.zdc-system-body strong {
	color: var(--zdc-text-strong);
}

.zdc-system-time {
	font-size: 12px;
}

/* Forwarded Message */
.zdc-forwarded {
	border-left: 4px solid var(--zdc-border-strong);
	display: grid;
	gap: 6px;
	grid-template-columns: minmax(0, 1fr);
	max-width: min(600px, 100%);
	min-width: 0;
	padding: 2px 0 2px 12px;
	width: 100%;
}

.zdc-forwarded-header {
	align-items: center;
	color: var(--zdc-text-muted);
	display: flex;
	font-size: 12px;
	font-style: italic;
	gap: 6px;
}

.zdc-forwarded-footer {
	color: var(--zdc-text-muted);
	font-size: 12px;
}

/* Poll */
.zdc-poll {
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	display: grid;
	gap: 10px;
	grid-template-columns: minmax(0, 1fr);
	max-width: min(440px, 100%);
	min-width: 0;
	padding: 16px;
	width: 100%;
}

.zdc-poll-question {
	color: var(--zdc-text-strong);
	font-size: 16px;
	font-weight: 600;
}

.zdc-poll-subtitle {
	color: var(--zdc-text-muted);
	font-size: 12px;
	margin-top: -6px;
}

.zdc-poll-answers {
	display: grid;
	gap: 6px;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
}

.zdc-poll-answer {
	align-items: center;
	background: var(--zdc-surface-muted);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	color: inherit;
	cursor: pointer;
	display: flex;
	font: inherit;
	gap: 8px;
	justify-content: space-between;
	overflow: hidden;
	padding: 9px 12px;
	position: relative;
	text-align: left;
	transition:
		background-color 120ms ease,
		border-color 120ms ease;
	width: 100%;
}

.zdc-poll-answer:hover {
	background: var(--zdc-surface-hover);
	border-color: var(--zdc-border-strong);
}

.zdc-poll-answer-selected {
	border-color: var(--zdc-brand);
}

.zdc-poll-answer-selected:hover {
	background: rgb(88 101 242 / 14%);
	border-color: var(--zdc-brand-hover);
}

.zdc-poll-bar {
	background: rgb(88 101 242 / 22%);
	bottom: 0;
	left: 0;
	position: absolute;
	top: 0;
	transition: width 200ms ease;
}

.zdc-poll-answer-label,
.zdc-poll-answer-stats {
	position: relative;
	z-index: 1;
}

.zdc-poll-answer-label {
	align-items: center;
	color: var(--zdc-text-strong);
	display: inline-flex;
	font-weight: 500;
	gap: 6px;
}

.zdc-poll-answer-stats {
	color: var(--zdc-text-muted);
	font-size: 12px;
	font-weight: 600;
}

.zdc-poll-footer {
	color: var(--zdc-text-muted);
	font-size: 12px;
}

/* Thread Card & Expandable Thread Panel */
.zdc-thread-wrap {
	display: grid;
	gap: 8px;
	grid-template-columns: minmax(0, 1fr);
	max-width: min(480px, 100%);
	min-width: 0;
	width: 100%;
}

.zdc-thread-card {
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	color: inherit;
	display: grid;
	font: inherit;
	gap: 4px;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
	padding: 10px 12px;
	text-align: left;
	transition:
		background-color 120ms ease,
		border-color 120ms ease;
	width: 100%;
}

.zdc-thread-card-interactive {
	cursor: pointer;
}

.zdc-thread-card-interactive:hover {
	background: var(--zdc-surface-hover);
	border-color: var(--zdc-border-strong);
}

.zdc-thread-card-interactive:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-thread-top {
	align-items: center;
	display: flex;
	gap: 7px;
}

.zdc-thread-hash {
	align-items: center;
	color: var(--zdc-text-muted);
	display: inline-flex;
	flex-shrink: 0;
}

.zdc-thread-name {
	color: var(--zdc-text-strong);
	font-size: 14px;
}

.zdc-thread-card-interactive:hover .zdc-thread-name {
	text-decoration: underline;
}

.zdc-thread-count {
	color: var(--zdc-link);
	font-size: 12px;
	font-weight: 600;
}

.zdc-thread-chevron {
	color: var(--zdc-text-muted);
	font-size: 16px;
	font-weight: 600;
	line-height: 1;
	margin-left: auto;
	transition: transform 140ms ease;
}

.zdc-thread-chevron-open {
	transform: rotate(90deg);
}

.zdc-thread-preview {
	align-items: center;
	color: var(--zdc-text-muted);
	display: flex;
	flex-wrap: wrap;
	font-size: 12px;
	gap: 6px;
}

.zdc-thread-avatar {
	border-radius: 50%;
	flex-shrink: 0;
	height: 16px;
	object-fit: cover;
	width: 16px;
}

.zdc-thread-preview-text {
	overflow: hidden;
	text-overflow: ellipsis;
}

.zdc-thread-panel {
	background: var(--zdc-surface-raised);
	border: 1px solid var(--zdc-border);
	border-left: 3px solid var(--zdc-brand);
	border-radius: 8px;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
	overflow: hidden;
}

.zdc-thread-panel-header {
	align-items: center;
	background: var(--zdc-card-bg);
	border-bottom: 1px solid var(--zdc-border-subtle);
	display: flex;
	gap: 8px;
	justify-content: space-between;
	padding: 8px 12px;
}

.zdc-thread-panel-title {
	align-items: center;
	color: var(--zdc-text-strong);
	display: flex;
	font-size: 13px;
	gap: 6px;
	min-width: 0;
}

.zdc-thread-panel-count {
	color: var(--zdc-text-muted);
	font-size: 12px;
	font-weight: 500;
}

.zdc-thread-panel-close {
	align-items: center;
	background: transparent;
	border: 0;
	border-radius: 6px;
	color: var(--zdc-text-muted);
	cursor: pointer;
	display: inline-flex;
	font-size: 13px;
	height: 24px;
	justify-content: center;
	padding: 0;
	transition:
		color 120ms ease,
		background-color 120ms ease;
	width: 24px;
}

.zdc-thread-panel-close:hover {
	background: var(--zdc-surface-hover);
	color: var(--zdc-text-strong);
}

.zdc-thread-panel-messages {
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
	padding: 10px 0;
}

/* Voice Message */
.zdc-voice-message {
	align-items: center;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 12px;
	display: inline-flex;
	gap: 10px;
	max-width: min(400px, 100%);
	min-width: 0;
	padding: 10px 12px;
	transition: border-color 140ms ease;
	width: 100%;
}

.zdc-voice-message:hover,
.zdc-voice-message-playing {
	border-color: var(--zdc-border);
}

.zdc-voice-play {
	align-items: center;
	background: var(--zdc-brand);
	border: 0;
	border-radius: 50%;
	color: #fff;
	cursor: pointer;
	display: inline-flex;
	flex-shrink: 0;
	height: 32px;
	justify-content: center;
	padding: 0;
	transition:
		background-color 120ms ease,
		transform 100ms ease;
	width: 32px;
}

.zdc-voice-play:hover {
	background: var(--zdc-brand-hover);
}

.zdc-voice-play:active {
	transform: scale(0.95);
}

.zdc-voice-wave {
	align-items: center;
	border-radius: 4px;
	cursor: pointer;
	display: flex;
	flex: 1 1 auto;
	gap: 3px;
	height: 28px;
	min-width: 80px;
	touch-action: none;
	user-select: none;
}

.zdc-voice-wave:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-voice-bar {
	background: var(--zdc-text-muted);
	border-radius: 2px;
	flex: 1 1 3px;
	opacity: 0.42;
	transition:
		background-color 90ms ease,
		opacity 90ms ease;
}

.zdc-voice-message:hover .zdc-voice-bar {
	opacity: 0.62;
}

.zdc-voice-message .zdc-voice-bar.zdc-voice-bar-played,
.zdc-voice-message:hover .zdc-voice-bar.zdc-voice-bar-played {
	background: var(--zdc-text-strong);
	opacity: 1;
}

.zdc-voice-message-playing .zdc-voice-bar-played,
.zdc-voice-wave-scrubbing .zdc-voice-bar-played {
	background: var(--zdc-brand);
}

.zdc-root[data-theme="dark"] .zdc-voice-message-playing .zdc-voice-bar-played,
.zdc-root[data-theme="darker"] .zdc-voice-message-playing .zdc-voice-bar-played,
.zdc-root[data-theme="onyx"] .zdc-voice-message-playing .zdc-voice-bar-played,
.zdc-root[data-theme="ash"] .zdc-voice-message-playing .zdc-voice-bar-played {
	background: #ffffff;
}

.zdc-voice-duration {
	color: var(--zdc-text-muted);
	flex-shrink: 0;
	font-family: "gg mono", "CordKit Mono Fallback", "Consolas", "Menlo", monospace;
	font-size: 12px;
	font-variant-numeric: tabular-nums;
	min-width: 34px;
	text-align: right;
}

.zdc-voice-speed {
	align-items: center;
	background: var(--zdc-btn-secondary-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 999px;
	color: var(--zdc-text-strong);
	cursor: pointer;
	display: inline-flex;
	flex-shrink: 0;
	font: inherit;
	font-size: 11px;
	font-weight: 700;
	height: 22px;
	justify-content: center;
	min-width: 34px;
	padding: 0 7px;
	transition:
		background-color 120ms ease,
		border-color 120ms ease;
}

.zdc-voice-speed:hover {
	background: var(--zdc-btn-secondary-hover);
	border-color: var(--zdc-border-strong);
}

.zdc-voice-mute {
	align-items: center;
	background: transparent;
	border: 0;
	border-radius: 6px;
	color: var(--zdc-text-muted);
	cursor: pointer;
	display: inline-flex;
	flex-shrink: 0;
	height: 26px;
	justify-content: center;
	padding: 0;
	transition:
		color 120ms ease,
		background-color 120ms ease;
	width: 26px;
}

.zdc-voice-mute:hover {
	background: var(--zdc-surface-hover);
	color: var(--zdc-text-strong);
}

.zdc-voice-mute-active {
	color: var(--zdc-danger-text);
}

/* Reply, Embeds, Formatting, Reactions */
.zdc-reply {
	align-items: center;
	color: var(--zdc-text-muted);
	display: flex;
	font-size: 13px;
	gap: 5px;
	margin-bottom: 3px;
	max-width: 100%;
	min-height: 18px;
	overflow: visible;
	position: relative;
}

.zdc-message-reply-slot .zdc-reply {
	margin-bottom: 0;
	padding-left: 54px;
}

.zdc-reply-line {
	border-left: 2px solid var(--zdc-text-muted);
	border-top: 2px solid var(--zdc-text-muted);
	border-radius: 6px 0 0;
	flex-shrink: 0;
	height: 12px;
	opacity: 0.65;
	transition:
		border-color 120ms ease,
		opacity 120ms ease;
	width: 28px;
}

.zdc-message-reply-slot .zdc-reply-line {
	height: 13px;
	left: 19px;
	position: absolute;
	top: 9px;
	width: 31px;
}

.zdc-reply-interactive:hover .zdc-reply-line {
	border-color: var(--zdc-text-strong);
	opacity: 1;
}

.zdc-reply > .zdc-reply-author {
	flex-shrink: 0;
	max-width: 50%;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.zdc-author-trigger:hover .zdc-author,
.zdc-author-trigger:hover .zdc-system-author,
.zdc-author-trigger:hover .zdc-reply-author {
	text-decoration: underline;
}

.zdc-reply-snippet {
	align-items: center;
	display: inline-flex;
	gap: 5px;
	min-width: 0;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.zdc-reply-jump {
	appearance: none;
	background: transparent;
	border: 0;
	border-radius: 4px;
	color: inherit;
	cursor: pointer;
	font: inherit;
	margin: -2px -4px;
	max-width: 100%;
	padding: 2px 4px;
	text-align: left;
	transition:
		color 120ms ease,
		background-color 120ms ease;
}

.zdc-reply-jump:hover {
	color: var(--zdc-text-strong);
}

.zdc-reply-jump:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 1px;
}

.zdc-reply-command .zdc-reply-snippet {
	overflow: visible;
}

.zdc-reply-deleted {
	font-style: italic;
}

.zdc-reply-deleted-icon {
	align-items: center;
	background: var(--zdc-btn-secondary-bg);
	border-radius: 50%;
	color: var(--zdc-text-muted);
	display: inline-flex;
	flex-shrink: 0;
	height: 16px;
	justify-content: center;
	width: 16px;
}

/* Guild Tag / Clan Badge (e.g. ⚡ DEV, 🍃 NODE) */
.zdc-guild-tag {
	align-items: center;
	background: var(--zdc-btn-secondary-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 4px;
	color: var(--zdc-text-strong);
	display: inline-flex;
	font-family: inherit;
	font-size: 11px;
	font-weight: 700;
	gap: 3px;
	height: 18px;
	letter-spacing: 0.01em;
	line-height: 1;
	padding: 0 5px;
	transition:
		background-color 120ms ease,
		border-color 120ms ease,
		transform 80ms ease;
	vertical-align: middle;
}

.zdc-guild-tag:hover {
	background: var(--zdc-btn-secondary-hover);
	border-color: var(--zdc-border-strong);
}

.zdc-guild-tag-interactive {
	cursor: pointer;
}

.zdc-guild-tag-interactive:active {
	transform: scale(0.97);
}

.zdc-guild-tag-interactive:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-guild-tag-icon {
	display: inline-flex;
	font-size: 10px;
	line-height: 1;
}

/* Server Tag Popout (live Discord Visual Refresh Server Tag Card) */
.zdc-guild-popout {
	background: var(--zdc-surface-floating);
	border: 1px solid var(--zdc-border-strong);
	border-radius: 14px;
	box-shadow: var(--zdc-shadow);
	color: var(--zdc-text);
	left: 0;
	margin-top: 8px;
	overflow: hidden;
	position: absolute;
	top: 100%;
	width: 300px;
	z-index: 65;
}

.zdc-guild-popout-banner {
	background:
		radial-gradient(ellipse at 50% 100%, rgb(255 255 255 / 12%), transparent 72%),
		linear-gradient(180deg, #101216 0%, #262930 100%);
	height: 82px;
	width: 100%;
}

.zdc-root[data-theme="light"] .zdc-guild-popout-banner {
	background:
		radial-gradient(ellipse at 50% 100%, rgb(255 255 255 / 40%), transparent 72%),
		linear-gradient(180deg, #d7dce4 0%, #c1c7d3 100%);
}

.zdc-guild-popout-body {
	display: grid;
	gap: 8px;
	padding: 0 16px 16px;
}

.zdc-guild-popout-icon-wrap {
	margin-top: -36px;
}

.zdc-guild-popout-icon {
	align-items: center;
	background: var(--zdc-surface-muted);
	border: 5px solid var(--zdc-surface-floating);
	border-radius: 18px;
	display: flex;
	height: 64px;
	justify-content: center;
	overflow: hidden;
	width: 64px;
}

.zdc-guild-popout-icon img {
	height: 100%;
	object-fit: cover;
	width: 100%;
}

.zdc-guild-popout-icon-glyph {
	color: var(--zdc-text-strong);
	font-size: 28px;
	font-weight: 700;
	line-height: 1;
}

.zdc-guild-popout-header {
	align-items: center;
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	margin-top: 2px;
}

.zdc-guild-popout-name {
	color: var(--zdc-text-strong);
	font-size: 18px;
	font-weight: 700;
	line-height: 1.2;
}

.zdc-guild-verified-badge {
	align-items: center;
	display: inline-flex;
	flex-shrink: 0;
}

.zdc-guild-popout-stats {
	align-items: center;
	color: var(--zdc-text-muted);
	display: flex;
	flex-wrap: wrap;
	font-size: 13px;
	gap: 12px;
}

.zdc-guild-stat {
	align-items: center;
	display: inline-flex;
	gap: 6px;
}

.zdc-guild-stat-dot {
	border-radius: 50%;
	display: inline-block;
	flex-shrink: 0;
	height: 8px;
	width: 8px;
}

.zdc-guild-stat-online {
	background: #23a55a;
}

.zdc-guild-stat-members {
	background: #80848e;
}

.zdc-guild-popout-established {
	color: var(--zdc-text-muted);
	font-size: 13px;
}

.zdc-guild-popout-desc {
	color: var(--zdc-text);
	font-size: 14px;
	line-height: 1.4;
	margin: 2px 0 0;
}

.zdc-guild-popout-traits {
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
	margin-top: 2px;
}

.zdc-guild-trait {
	align-items: center;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 999px;
	color: var(--zdc-text-strong);
	display: inline-flex;
	font-size: 13px;
	font-weight: 500;
	gap: 5px;
	padding: 4px 10px;
}

.zdc-guild-trait-emoji {
	font-size: 13px;
	line-height: 1;
}

.zdc-guild-popout-cta {
	align-items: center;
	border: 0;
	border-radius: 8px;
	cursor: pointer;
	display: inline-flex;
	font: inherit;
	font-size: 14px;
	font-weight: 600;
	height: 38px;
	justify-content: center;
	margin-top: 6px;
	padding: 0 14px;
	text-decoration: none;
	transition:
		background-color 140ms ease,
		transform 80ms ease;
	width: 100%;
}

.zdc-guild-popout-cta:active {
	transform: scale(0.99);
}

.zdc-guild-popout-cta-success {
	background: var(--zdc-success);
	color: #ffffff;
}

.zdc-guild-popout-cta-success:hover {
	background: var(--zdc-success-hover);
}

.zdc-guild-popout-cta-primary {
	background: var(--zdc-brand);
	color: #ffffff;
}

.zdc-guild-popout-cta-primary:hover {
	background: var(--zdc-brand-hover);
}

.zdc-guild-popout-cta-secondary {
	background: var(--zdc-btn-secondary-bg);
	border: 1px solid var(--zdc-border-subtle);
	color: var(--zdc-btn-secondary-text);
}

.zdc-guild-popout-cta-secondary:hover {
	background: var(--zdc-btn-secondary-hover);
}

.zdc-command-used {
	color: var(--zdc-text-muted);
}

.zdc-command-wrap {
	display: inline-flex;
	position: relative;
}

.zdc-command-icon {
	flex-shrink: 0;
	opacity: 0.9;
}

.zdc-command-tooltip {
	background: #111214;
	border: 1px solid var(--zdc-border-strong);
	border-radius: 8px;
	bottom: calc(100% + 8px);
	box-shadow: var(--zdc-shadow);
	color: #f2f3f5;
	font-family: var(--zdc-font);
	font-size: 13px;
	font-weight: 500;
	left: 50%;
	opacity: 0;
	padding: 7px 11px;
	pointer-events: none;
	position: absolute;
	transform: translate(-50%, 4px);
	transition:
		opacity 120ms ease,
		transform 120ms ease;
	white-space: nowrap;
	z-index: 70;
}

.zdc-command-tooltip::after {
	border: 6px solid transparent;
	border-top-color: #111214;
	content: "";
	left: 50%;
	position: absolute;
	top: 100%;
	transform: translateX(-50%);
}

.zdc-command-wrap-open .zdc-command-tooltip,
.zdc-command-wrap:focus-within .zdc-command-tooltip,
.zdc-command-wrap:hover .zdc-command-tooltip {
	opacity: 1;
	transform: translate(-50%, 0);
}

.zdc-root[data-theme="light"] .zdc-command-tooltip {
	background: #1e1f22;
	color: #ffffff;
}

.zdc-reply img {
	border-radius: 50%;
	height: 16px;
	width: 16px;
}

.zdc-command,
.zdc-mention {
	background: rgb(88 101 242 / 22%);
	border-radius: 4px;
	color: #dfe2ff;
	font-weight: 500;
	padding: 0 2px;
}

.zdc-command {
	align-items: center;
	border: 0;
	border-radius: 4px;
	display: inline-flex;
	font: inherit;
	font-weight: 500;
	gap: 4px;
	line-height: 1.35;
	padding: 1px 6px;
	transition:
		background-color 100ms ease,
		color 100ms ease;
}

.zdc-command-interactive {
	cursor: pointer;
}

.zdc-command-interactive:hover,
.zdc-command-wrap-open .zdc-command-interactive {
	background: var(--zdc-brand);
	color: #fff;
}

.zdc-mention-interactive {
	border: 0;
	cursor: pointer;
	display: inline;
	font: inherit;
	font-weight: 500;
	line-height: inherit;
	text-decoration: none;
	transition:
		background-color 100ms ease,
		color 100ms ease;
}

.zdc-mention-interactive:hover {
	background: var(--zdc-brand);
	color: #fff;
}

.zdc-root[data-theme="light"] .zdc-command,
.zdc-root[data-theme="light"] .zdc-mention,
.zdc-components[data-theme="light"] .zdc-mention {
	background: rgb(88 101 242 / 15%);
	color: #4752c4;
}

.zdc-root[data-theme="light"] .zdc-mention-interactive:hover,
.zdc-components[data-theme="light"] .zdc-mention-interactive:hover,
.zdc-root[data-theme="light"] .zdc-command-interactive:hover,
.zdc-root[data-theme="light"] .zdc-command-wrap-open .zdc-command-interactive {
	background: var(--zdc-brand);
	color: #fff;
}

.zdc-mention-popover {
	background: var(--zdc-surface-floating);
	border: 1px solid var(--zdc-border-strong);
	border-radius: 8px;
	box-shadow: var(--zdc-shadow);
	color: var(--zdc-text);
	display: grid;
	gap: 4px;
	left: 0;
	margin-top: 6px;
	min-width: 220px;
	padding: 10px 12px;
	position: absolute;
	top: 100%;
	width: max-content;
	max-width: 280px;
	z-index: 60;
}

.zdc-mention-popover-kicker {
	color: var(--zdc-text-muted);
	font-size: 11px;
	font-weight: 700;
	letter-spacing: 0.03em;
	text-transform: uppercase;
}

.zdc-mention-popover-title {
	align-items: center;
	color: var(--zdc-text-strong);
	display: flex;
	font-size: 14px;
	gap: 6px;
}

.zdc-mention-popover-desc {
	color: var(--zdc-text-muted);
	font-size: 12px;
	margin: 0;
}

.zdc-mention-popover-id {
	color: var(--zdc-text-muted);
	font-family: "gg mono", "CordKit Mono Fallback", "Consolas", "Menlo", monospace;
	font-size: 11px;
}

.zdc-embed {
	--zdc-embed-accent: #1e1f22;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-left: 4px solid var(--zdc-embed-accent);
	border-radius: 4px;
	display: grid;
	gap: 8px 16px;
	grid-template-columns: minmax(0, 1fr);
	margin-top: 2px;
	max-width: min(521px, 100%);
	min-width: 0;
	overflow: visible;
	padding: 10px 16px 16px 12px;
	width: fit-content;
}
.zdc-embed:has(> .zdc-embed-thumbnail) {
	grid-template-columns: minmax(0, 1fr) auto;
}
.zdc-embed > :is(.zdc-embed-footer, .zdc-embed-image) {
	grid-column: 1 / -1;
}
.zdc-embed :is(.zdc-md-line, .zdc-md-break) {
	display: block;
}
.zdc-embed .zdc-md-break {
	height: 1em;
}

.zdc-root[data-theme="light"] .zdc-embed {
	--zdc-embed-accent: #c4c9ce;
}

.zdc-embed-main {
	align-content: start;
	display: grid;
	gap: 8px;
	grid-template-columns: minmax(0, 1fr);
	min-width: 0;
}

.zdc-embed-author,
.zdc-embed-footer {
	align-items: center;
	display: flex;
	flex-wrap: wrap;
	gap: 6px;
}

.zdc-embed-author {
	color: var(--zdc-text-strong);
	font-size: 12px;
}

.zdc-embed-author a {
	color: inherit;
	text-decoration: none;
}

.zdc-embed-author img,
.zdc-embed-footer img {
	border-radius: 50%;
	height: 24px;
	object-fit: cover;
	width: 24px;
}

.zdc-embed-footer img {
	height: 20px;
	width: 20px;
}

.zdc-embed-title {
	line-height: 22px;
	color: var(--zdc-text-strong);
	font-size: 16px;
	font-weight: 600;
}

.zdc-embed-title a {
	color: var(--zdc-link);
	text-decoration: none;
}

.zdc-embed-description,
.zdc-embed-field {
	line-height: 18px;
}
.zdc-embed-description,
.zdc-embed-field > div {
	color: var(--zdc-text);
	white-space: pre-wrap;
}

.zdc-embed-description a,
.zdc-embed-field a {
	color: var(--zdc-link);
	text-decoration: none;
}

.zdc-text-display a:hover,
.zdc-embed-author a:hover,
.zdc-embed-title a:hover,
.zdc-embed-description a:hover,
.zdc-embed-field a:hover {
	text-decoration: underline;
}

.zdc-embed-fields {
	display: grid;
	gap: 8px;
	grid-template-columns: repeat(3, minmax(0, auto));
}

.zdc-embed-field {
	grid-column: 1 / -1;
	min-width: 0;
	overflow-wrap: anywhere;
}

.zdc-embed-field-inline {
	grid-column: span 1;
}

.zdc-embed-field > div {
	min-height: 19px;
}

.zdc-embed-field > strong {
	color: var(--zdc-text-strong);
	display: block;
	font-weight: 600;
	margin-bottom: 2px;
}

.zdc-file > a:hover .zdc-file-details strong {
	text-decoration: underline;
}

.zdc-embed-footer {
	color: var(--zdc-text-muted);
	font-size: 12px;
	font-weight: 500;
	line-height: 16px;
	margin-top: 0;
}

.zdc-embed-thumbnail {
	border-radius: 4px;
	max-height: 80px;
	max-width: 80px;
	object-fit: cover;
}

.zdc-embed-image {
	justify-self: start;
	margin-top: 8px;
	border-radius: 4px;
	max-height: 300px;
	max-width: 100%;
	object-fit: contain;
}

.zdc-time {
	background: var(--zdc-btn-secondary-bg);
	border-radius: 3px;
	padding: 0 3px;
}

.zdc-attachments {
	display: grid;
	gap: 8px;
	max-width: 100%;
}

.zdc-custom-emoji {
	display: inline-block;
	height: 1.375em;
	object-fit: contain;
	vertical-align: bottom;
	width: 1.375em;
}

.zdc-reactions {
	display: flex;
	flex-wrap: wrap;
	gap: 4px;
}

.zdc-reaction {
	align-items: center;
	background: var(--zdc-card-bg);
	border: 1px solid var(--zdc-border-subtle);
	border-radius: 8px;
	color: var(--zdc-text);
	cursor: pointer;
	display: inline-flex;
	font: inherit;
	gap: 5px;
	min-height: 30px;
	padding: 2px 8px;
	transition:
		background-color 120ms ease,
		border-color 120ms ease,
		transform 80ms ease;
}

.zdc-reaction:hover {
	background: var(--zdc-surface-hover);
	border-color: var(--zdc-border-strong);
}

.zdc-reaction:active {
	transform: scale(0.96);
}

.zdc-reaction-active {
	background: rgb(88 101 242 / 15%);
	border-color: var(--zdc-brand);
}

.zdc-reaction-active:hover {
	background: rgb(88 101 242 / 24%);
	border-color: var(--zdc-brand-hover);
}

.zdc-shell-action-row {
	margin-top: 2px;
}

.zdc-portal-layer > .zdc-user-popout,
.zdc-portal-layer > .zdc-guild-popout,
.zdc-portal-layer > .zdc-mention-popover,
.zdc-portal-layer > .zdc-overflow-popover,
.zdc-portal-layer > .zdc-select-popover {
	left: auto;
	margin: 0;
	max-height: calc(100vh - 24px);
	overflow-y: auto;
	position: relative;
	right: auto;
	top: auto;
}

.zdc-section-accessory .zdc-overflow-popover {
	left: auto;
	right: 0;
}

.zdc-portal-layer > .zdc-command-tooltip-portal {
	bottom: auto;
	left: auto;
	opacity: 1;
	position: relative;
	transform: none;
}

.zdc-portal-layer > .zdc-command-tooltip-portal::after {
	display: none;
}

.zdc-button:focus-visible,
.zdc-select:focus-visible,
.zdc-input:focus-visible,
.zdc-file-upload:focus-visible,
.zdc-color-picker-swatch:focus-visible,
.zdc-reaction:focus-visible,
.zdc-inline-spoiler:focus-visible,
.zdc-author-trigger:focus-visible,
.zdc-user-popout-cta:focus-visible {
	outline: 2px solid var(--zdc-focus);
	outline-offset: 2px;
}

.zdc-author-trigger:focus:not(:focus-visible) {
	outline: none;
}

.zdc-select:hover:not(:disabled) {
	border-color: var(--zdc-border-strong);
}

.zdc-inline-spoiler:focus,
.zdc-inline-spoiler-box .zdc-spoiler-toggle:checked + .zdc-inline-spoiler {
	background: var(--zdc-surface-hover);
	color: var(--zdc-text);
}

@container (max-width: 520px) {
	.zdc-spoiler-thumbnail .zdc-spoiler-badge {
		font-size: 7.68px;
		letter-spacing: 0;
		padding-inline: 2px;
	}

	.zdc-message {
		gap: 4px 10px;
		grid-template-columns: 32px minmax(0, 1fr);
		padding-inline: 10px;
	}

	.zdc-avatar {
		height: 32px;
		width: 32px;
	}

	.zdc-message-reply-slot .zdc-reply {
		padding-left: 42px;
	}

	.zdc-message-reply-slot .zdc-reply-line {
		left: 15px;
		width: 23px;
	}

	.zdc-container,
	.zdc-embed {
		max-width: 100%;
	}

	.zdc-container {
		padding: 12px;
	}

	.zdc-container-accented {
		padding-left: 10px;
	}

	.zdc-section {
		gap: 10px;
	}

	.zdc-file {
		gap: 10px;
		padding: 12px;
	}

	.zdc-poll {
		padding: 12px;
	}

	.zdc-voice-message {
		gap: 8px;
		padding: 8px 10px;
	}

	.zdc-voice-wave {
		min-width: 40px;
	}

	.zdc-thumbnail-size-0 {
		height: 60px;
		width: 60px;
	}

	.zdc-thumbnail-size-2 {
		height: 40px;
		width: 40px;
	}

	.zdc-embed:has(> .zdc-embed-thumbnail) {
		grid-template-columns: minmax(0, 1fr);
	}

	.zdc-embed-thumbnail {
		grid-row: 1;
	}

	.zdc-embed-field-inline {
		grid-column: 1 / -1;
	}
}

@container (max-width: 400px) {
	.zdc-message {
		align-items: center;
		gap: 6px 8px;
		grid-template-columns: 28px minmax(0, 1fr);
		padding-inline: 10px;
	}

	.zdc-avatar {
		height: 28px;
		width: 28px;
	}

	.zdc-message-body {
		display: contents;
	}

	.zdc-message-header {
		grid-column: 2;
		margin-bottom: 0;
	}

	.zdc-message-content,
	.zdc-ephemeral-bar {
		grid-column: 1 / -1;
	}

	.zdc-message-reply-slot .zdc-reply {
		flex-wrap: wrap;
		padding-left: 28px;
	}

	.zdc-message-reply-slot .zdc-reply-line {
		left: 13px;
		width: 11px;
	}

	.zdc-reply-snippet {
		flex-wrap: wrap;
		white-space: normal;
	}

	.zdc-system-message {
		align-items: start;
		display: grid;
		gap: 4px 8px;
		grid-template-columns: 20px minmax(0, 1fr);
		padding: 4px 10px;
	}

	.zdc-system-icon {
		width: 20px;
	}

	.zdc-system-time {
		grid-column: 2;
	}

	.zdc-section:has(> .zdc-section-accessory > .zdc-button) {
		grid-template-columns: minmax(0, 1fr);
	}

	.zdc-section:has(> .zdc-section-accessory > .zdc-button) > .zdc-section-accessory {
		justify-self: start;
	}

	.zdc-voice-message {
		gap: 6px;
		padding: 8px;
	}

	.zdc-voice-play {
		height: 28px;
		width: 28px;
	}

	.zdc-voice-wave {
		min-width: 28px;
	}

	.zdc-voice-speed {
		min-width: 28px;
		padding: 0 5px;
	}

	.zdc-voice-mute {
		height: 22px;
		width: 22px;
	}
}

@media (max-width: 520px) {
	.zdc-message {
		gap: 4px 10px;
		grid-template-columns: 32px minmax(0, 1fr);
		padding-inline: 10px;
	}

	.zdc-avatar {
		height: 32px;
		width: 32px;
	}

	.zdc-message-reply-slot .zdc-reply {
		padding-left: 42px;
	}

	.zdc-message-reply-slot .zdc-reply-line {
		left: 15px;
		width: 23px;
	}

	.zdc-container,
	.zdc-embed {
		max-width: 100%;
	}

	.zdc-container {
		padding: 12px;
	}

	.zdc-container-accented {
		padding-left: 10px;
	}

	.zdc-section {
		gap: 10px;
	}

	.zdc-file {
		gap: 10px;
		padding: 12px;
	}

	.zdc-poll {
		padding: 12px;
	}

	.zdc-voice-message {
		gap: 8px;
		padding: 8px 10px;
	}

	.zdc-voice-wave {
		min-width: 40px;
	}

	.zdc-user-popout,
	.zdc-guild-popout {
		max-width: calc(100vw - 24px);
	}

	.zdc-thumbnail-size-0 {
		height: 60px;
		width: 60px;
	}

	.zdc-thumbnail-size-2 {
		height: 40px;
		width: 40px;
	}

	.zdc-embed:has(> .zdc-embed-thumbnail) {
		grid-template-columns: minmax(0, 1fr);
	}

	.zdc-embed-thumbnail {
		grid-row: 1;
	}

	.zdc-embed-field-inline {
		grid-column: 1 / -1;
	}
}

@media (max-width: 420px) {
	.zdc-message {
		align-items: center;
		gap: 6px 8px;
		grid-template-columns: 28px minmax(0, 1fr);
		padding-inline: 10px;
	}

	.zdc-avatar {
		height: 28px;
		width: 28px;
	}

	.zdc-message-body {
		display: contents;
	}

	.zdc-message-header {
		grid-column: 2;
		margin-bottom: 0;
	}

	.zdc-message-content,
	.zdc-ephemeral-bar {
		grid-column: 1 / -1;
	}

	.zdc-message-reply-slot .zdc-reply {
		flex-wrap: wrap;
		padding-left: 28px;
	}

	.zdc-message-reply-slot .zdc-reply-line {
		left: 13px;
		width: 11px;
	}

	.zdc-reply-snippet {
		flex-wrap: wrap;
		white-space: normal;
	}

	.zdc-system-message {
		align-items: start;
		display: grid;
		gap: 4px 8px;
		grid-template-columns: 20px minmax(0, 1fr);
		padding: 4px 10px;
	}

	.zdc-system-icon {
		width: 20px;
	}

	.zdc-system-time {
		grid-column: 2;
	}

	.zdc-section:has(> .zdc-section-accessory > .zdc-button) {
		grid-template-columns: minmax(0, 1fr);
	}

	.zdc-section:has(> .zdc-section-accessory > .zdc-button) > .zdc-section-accessory {
		justify-self: start;
	}

	.zdc-voice-message {
		gap: 6px;
		padding: 8px;
	}

	.zdc-voice-play {
		height: 28px;
		width: 28px;
	}

	.zdc-voice-wave {
		min-width: 28px;
	}

	.zdc-voice-speed {
		min-width: 28px;
		padding: 0 5px;
	}

	.zdc-voice-mute {
		height: 22px;
		width: 22px;
	}
}
`),t4,n4=new Set,r4=new Set([`dark`,`ash`,`darker`,`onyx`,`light`]),i4=typeof HTMLElement<`u`?HTMLElement:class{},a4={author:`author`,avatar:`avatar`,timestamp:`timestamp`,"bot-badge-label":`botBadgeLabel`,"timestamp-title":`timestampTitle`,"role-color":`roleColor`,"guild-tag":`guildTag`,"message-id":`messageId`,"edited-label":`editedLabel`,"silent-label":`silentLabel`,"ephemeral-notice":`ephemeralNotice`,"ephemeral-dismiss-label":`ephemeralDismissLabel`,"modal-title":`modalTitle`,"app-name":`appName`,"app-icon":`appIcon`,"submit-label":`submitLabel`,"cancel-label":`cancelLabel`,"submission-notice":`submissionNotice`,locale:`locale`,"time-zone":`timeZone`,"components-class":`className`},o4={bot:`bot`,verified:`verified`,"show-header":`showHeader`,edited:`edited`,ephemeral:`ephemeral`,"show-close-button":`showCloseButton`},s4=class extends i4{static observedAttributes=[`theme`,`mode`,`payload`,`preset`,`highlighted`,`playground`,`editable`,`show-json`,`show-event-log`,`app-icon-loading`,...Object.keys(a4),...Object.keys(o4)];#e=null;#t={};#n;#r=null;#i=null;#a=!1;#o=!1;get payload(){return this.#e}set payload(e){this.#e=typeof e==`string`?function(e){try{let t=JSON.parse(e);return uy(t)?t:null}catch{return null}}(e):e,this.#a=e!==null&&this.#e===null,this.render()}get options(){return this.#t}set options(e){this.#t=e,this.render()}get presets(){return this.#n??[]}set presets(e){this.#n=e,this.render()}get theme(){let e=this.getAttribute(`theme`);return e&&r4.has(e)?e:d(this.#t.theme)??`dark`}set theme(e){this.setAttribute(`theme`,e)}get mode(){let e=this.getAttribute(`mode`);return e===`modal`||e===`message`?e:this.#t.mode}set mode(e){e===void 0?this.removeAttribute(`mode`):this.setAttribute(`mode`,e)}get preset(){return this.getAttribute(`preset`)}set preset(e){e===null?this.removeAttribute(`preset`):this.setAttribute(`preset`,e)}connectedCallback(){for(let e of[`options`,`presets`,`theme`,`mode`,`preset`,`payload`]){let t=Object.getOwnPropertyDescriptor(this,e);if(!t||!(`value`in t))continue;let n=t.value;Reflect.deleteProperty(this,e),(e!==`payload`||uy(n)||typeof n==`string`||n===null)&&Reflect.set(this,e,n)}if(!this.shadowRoot){let e=this.attachShadow({mode:`open`});e4(e),this.#r=this.ownerDocument.createElement(`div`),e.append(this.#r)}this.render()}disconnectedCallback(){this.#s()}attributeChangedCallback(e,t,n){if(t!==n||e===`preset`||e===`payload`){if(e===`theme`){if(this.hasAttribute(`playground`)){this.#r?.querySelector(`[data-preview-theme="${this.theme}"]`)?.click();return}for(let e of this.shadowRoot?.querySelectorAll(`[data-theme]`)??[])e.dataset.theme=this.theme}else e===`payload`?this.payload=n:e===`preset`&&n?this.payload=null:this.render()}}#s(){n4.delete(this),this.#i&&function(e){l2.delete(e)&&si(null,e)}(this.#i),this.#i=null}render(){if(!this.isConnected||!this.#r)return;this.#s();let e=this.hasAttribute(`playground`)?t4:void 0,t=this.#e===null&&!this.#a?this.presets.find(e=>e.id===this.preset):void 0,n=this.#e??(t&&function(e){return e.mode===`modal`?e.modal:{...oe(e.components),...e.message}}(t));if(!e&&(!n||this.hasAttribute(`playground`))){let e=this.hasAttribute(`playground`)||this.preset&&!this.#n&&!this.#a;e&&n4.add(this);let t=this.ownerDocument.createElement(`div`);t.className=`zdc-root zdc-unknown-component`,t.dataset.theme=this.theme,t.textContent=this.#a?`Invalid CordKit payload.`:e?`Import @cordkit/web/playground to use the editor or built-in presets.`:`Set a CordKit payload or choose a preset.`,this.#r.replaceChildren(t);return}let r={...t&&!e&&function(e){if(e.mode===`modal`){let{appName:t,appIcon:n}=e;return{mode:e.mode,...n&&{appIcon:n},...t&&{appName:t}}}let{components:t,message:n,id:r,label:i,...a}=e;return a}(t),...this.#t,theme:typeof this.#t.theme==`object`?{...this.#t.theme,extends:this.theme}:this.theme,...this.mode&&{mode:this.mode}};for(let[e,t]of Object.entries(a4)){let n=this.getAttribute(e);n!==null&&(r[t]=n)}for(let[e,t]of Object.entries(o4)){let n=this.getAttribute(e);n!==null&&(r[t]=n!==`false`)}let i=this.getAttribute(`highlighted`);i!==null&&(r.highlighted=i===`jump`||i===`mention`?i:i!==`false`);let a=this.getAttribute(`app-icon-loading`);if((a===`lazy`||a===`eager`)&&(r.appIconLoading=a),r.onInteraction=e=>{this.#t.onInteraction?.(e),this.dispatchEvent(new CustomEvent(`cordkit-interaction`,{detail:e,bubbles:!0,composed:!0}))},e)this.shadowRoot&&!this.#o&&(e.applyStyles(this.shadowRoot),this.#o=!0),this.#i=e.render({options:r,presets:this.presets,...t&&{initialPreset:t.id},...this.#e&&{initialPayload:this.#e},initialTheme:this.theme,editable:this.getAttribute(`editable`)!==`false`,showJson:this.getAttribute(`show-json`)!==`false`,showEventLog:this.getAttribute(`show-event-log`)!==`false`},this.ownerDocument);else if(n)this.#i=d2(n,r,this.ownerDocument);else return;this.#r.replaceChildren(this.#i)}};(function(e=`cordkit-preview`){typeof customElements>`u`||customElements.get(e)||customElements.define(e,e===`cordkit-preview`?s4:class extends s4{})})();