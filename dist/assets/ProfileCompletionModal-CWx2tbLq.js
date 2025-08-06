import{r as p,K as q,D as O,k as s,O as M,ad as R,ap as T,R as L,ai as U,aI as N}from"./index-BoGx4_YI.js";let J={data:""},Y=e=>typeof window=="object"?((e?e.querySelector("#_goober"):window._goober)||Object.assign((e||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:e||J,H=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,K=/\/\*[^]*?\*\/|  +/g,C=/\n+/g,b=(e,t)=>{let a="",o="",i="";for(let r in e){let n=e[r];r[0]=="@"?r[1]=="i"?a=r+" "+n+";":o+=r[1]=="f"?b(n,r):r+"{"+b(n,r[1]=="k"?"":t)+"}":typeof n=="object"?o+=b(n,t?t.replace(/([^,])+/g,l=>r.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,d=>/&/.test(d)?d.replace(/&/g,l):l?l+" "+d:d)):r):n!=null&&(r=/^--/.test(r)?r:r.replace(/[A-Z]/g,"-$&").toLowerCase(),i+=b.p?b.p(r,n):r+":"+n+";")}return a+(t&&i?t+"{"+i+"}":i)+o},g={},S=e=>{if(typeof e=="object"){let t="";for(let a in e)t+=a+S(e[a]);return t}return e},V=(e,t,a,o,i)=>{let r=S(e),n=g[r]||(g[r]=(d=>{let c=0,m=11;for(;c<d.length;)m=101*m+d.charCodeAt(c++)>>>0;return"go"+m})(r));if(!g[n]){let d=r!==e?e:(c=>{let m,f,h=[{}];for(;m=H.exec(c.replace(K,""));)m[4]?h.shift():m[3]?(f=m[3].replace(C," ").trim(),h.unshift(h[0][f]=h[0][f]||{})):h[0][m[1]]=m[2].replace(C," ").trim();return h[0]})(e);g[n]=b(i?{["@keyframes "+n]:d}:d,a?"":"."+n)}let l=a&&g.g?g.g:null;return a&&(g.g=g[n]),((d,c,m,f)=>{f?c.data=c.data.replace(f,d):c.data.indexOf(d)===-1&&(c.data=m?d+c.data:c.data+d)})(g[n],t,o,l),n},W=(e,t,a)=>e.reduce((o,i,r)=>{let n=t[r];if(n&&n.call){let l=n(a),d=l&&l.props&&l.props.className||/^go/.test(l)&&l;n=d?"."+d:l&&typeof l=="object"?l.props?"":b(l,""):l===!1?"":l}return o+i+(n??"")},"");function E(e){let t=this||{},a=e.call?e(t.p):e;return V(a.unshift?a.raw?W(a,[].slice.call(arguments,1),t.p):a.reduce((o,i)=>Object.assign(o,i&&i.call?i(t.p):i),{}):a,Y(t.target),t.g,t.o,t.k)}let A,D,F;E.bind({g:1});let x=E.bind({k:1});function X(e,t,a,o){b.p=t,A=e,D=a,F=o}function y(e,t){let a=this||{};return function(){let o=arguments;function i(r,n){let l=Object.assign({},r),d=l.className||i.className;a.p=Object.assign({theme:D&&D()},l),a.o=/ *go\d+/.test(d),l.className=E.apply(a,o)+(d?" "+d:"");let c=e;return e[0]&&(c=l.as||e,delete l.as),F&&c[0]&&F(l),A(c,l)}return i}}var Z=e=>typeof e=="function",P=(e,t)=>Z(e)?e(t):e,B=(()=>{let e=0;return()=>(++e).toString()})(),G=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),Q=20,_=(e,t)=>{switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,Q)};case 1:return{...e,toasts:e.toasts.map(r=>r.id===t.toast.id?{...r,...t.toast}:r)};case 2:let{toast:a}=t;return _(e,{type:e.toasts.find(r=>r.id===a.id)?1:0,toast:a});case 3:let{toastId:o}=t;return{...e,toasts:e.toasts.map(r=>r.id===o||o===void 0?{...r,dismissed:!0,visible:!1}:r)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(r=>r.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(r=>({...r,pauseDuration:r.pauseDuration+i}))}}},ee=[],k={toasts:[],pausedAt:void 0},z=e=>{k=_(k,e),ee.forEach(t=>{t(k)})},te=(e,t="blank",a)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...a,id:(a==null?void 0:a.id)||B()}),w=e=>(t,a)=>{let o=te(t,e,a);return z({type:2,toast:o}),o.id},u=(e,t)=>w("blank")(e,t);u.error=w("error");u.success=w("success");u.loading=w("loading");u.custom=w("custom");u.dismiss=e=>{z({type:3,toastId:e})};u.remove=e=>z({type:4,toastId:e});u.promise=(e,t,a)=>{let o=u.loading(t.loading,{...a,...a==null?void 0:a.loading});return typeof e=="function"&&(e=e()),e.then(i=>{let r=t.success?P(t.success,i):void 0;return r?u.success(r,{id:o,...a,...a==null?void 0:a.success}):u.dismiss(o),i}).catch(i=>{let r=t.error?P(t.error,i):void 0;r?u.error(r,{id:o,...a,...a==null?void 0:a.error}):u.dismiss(o)}),e};var ae=x`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,re=x`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,se=x`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,oe=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${ae} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${re} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${se} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,ie=x`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,ne=y("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${ie} 1s linear infinite;
`,le=x`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,ce=x`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,de=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${le} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${ce} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,pe=y("div")`
  position: absolute;
`,ue=y("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,me=x`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,fe=y("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${me} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,ge=({toast:e})=>{let{icon:t,type:a,iconTheme:o}=e;return t!==void 0?typeof t=="string"?p.createElement(fe,null,t):t:a==="blank"?null:p.createElement(ue,null,p.createElement(ne,{...o}),a!=="loading"&&p.createElement(pe,null,a==="error"?p.createElement(oe,{...o}):p.createElement(de,{...o})))},xe=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,he=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,be="0%{opacity:0;} 100%{opacity:1;}",ye="0%{opacity:1;} 100%{opacity:0;}",ve=y("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,je=y("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,we=(e,t)=>{let a=e.includes("top")?1:-1,[o,i]=G()?[be,ye]:[xe(a),he(a)];return{animation:t?`${x(o)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${x(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}};p.memo(({toast:e,position:t,style:a,children:o})=>{let i=e.height?we(e.position||t||"top-center",e.visible):{opacity:0},r=p.createElement(ge,{toast:e}),n=p.createElement(je,{...e.ariaProps},P(e.message,e));return p.createElement(ve,{className:e.className,style:{...i,...a,...e.style}},typeof o=="function"?o({icon:r,message:n}):p.createElement(p.Fragment,null,r,n))});X(p.createElement);E`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`;const Ne=({isOpen:e,onClose:t,onComplete:a,redirectUrl:o})=>{const{user:i,updateProfile:r}=q(),[n,l]=p.useState(!1),d=O(),[c,m]=p.useState({name:"",email:"",phone:"",location:""});if(p.useEffect(()=>{i&&m({name:i.name||"",email:i.email||"",phone:i.phone||"",location:i.location||""})},[i]),!e)return null;const f=$=>{const{name:j,value:v}=$.target;m(I=>({...I,[j]:v}))},h=async $=>{$.preventDefault(),l(!0);try{if(!c.name||!c.phone||!c.location){u.error("Please fill in all required fields"),l(!1);return}const j=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;if(c.email&&!j.test(c.email)){u.error("Please enter a valid email address"),l(!1);return}const v=await r(c);v&&(localStorage.setItem(`user_${v._id}`,JSON.stringify(v)),localStorage.setItem(`user_${v._id}_timestamp`,Date.now().toString()),u.success("Profile updated successfully!"),t(),a&&a(v),o&&d(o))}catch(j){console.error("Failed to update profile:",j),u.error(j.message||"Failed to update profile")}finally{l(!1)}};return s.jsx("div",{className:"fixed inset-0 z-[999999] flex items-center justify-center bg-black bg-opacity-50",children:s.jsxs("div",{className:"bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative animate-fadeIn",children:[s.jsx("button",{onClick:t,className:"absolute top-4 right-4 text-gray-500 hover:text-gray-700",children:s.jsx(M,{size:24})}),s.jsx("h2",{className:"text-2xl font-bold text-gray-800 mb-6",children:"Complete Your Profile"}),s.jsx("p",{className:"text-gray-600 mb-6",children:"Please provide your details to continue with your booking."}),s.jsxs("form",{onSubmit:h,className:"space-y-4",children:[s.jsxs("div",{children:[s.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:["Full Name ",s.jsx("span",{className:"text-red-500",children:"*"})]}),s.jsxs("div",{className:"relative",children:[s.jsx("div",{className:"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",children:s.jsx(R,{className:"text-gray-400"})}),s.jsx("input",{type:"text",name:"name",value:c.name,onChange:f,required:!0,className:"pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]",placeholder:"Enter your full name"})]})]}),s.jsxs("div",{children:[s.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:["Email Address ",s.jsx("span",{className:"text-red-500",children:"*"})]}),s.jsxs("div",{className:"relative",children:[s.jsx("div",{className:"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",children:s.jsx(T,{className:"text-gray-400"})}),s.jsx("input",{type:"email",name:"email",value:c.email,onChange:f,required:!0,className:"pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]",placeholder:"Enter your email",pattern:"[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$"})]})]}),s.jsxs("div",{children:[s.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:["Phone Number ",s.jsx("span",{className:"text-red-500",children:"*"})]}),s.jsxs("div",{className:"relative",children:[s.jsx("div",{className:"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",children:s.jsx(L,{className:"text-gray-400"})}),s.jsx("input",{type:"tel",name:"phone",value:c.phone,onChange:f,required:!0,className:"pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]",placeholder:"Enter your phone number",pattern:"[0-9]{10}"})]})]}),s.jsxs("div",{children:[s.jsxs("label",{className:"block text-sm font-medium text-gray-700 mb-1",children:["Location ",s.jsx("span",{className:"text-red-500",children:"*"})]}),s.jsxs("div",{className:"relative",children:[s.jsx("div",{className:"absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none",children:s.jsx(U,{className:"text-gray-400"})}),s.jsx("input",{type:"text",name:"location",value:c.location,onChange:f,required:!0,className:"pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0E2D33] focus:border-[#0E2D33]",placeholder:"Enter your location"})]})]}),s.jsx("button",{type:"submit",disabled:n,className:`w-full py-3 rounded-lg text-white font-medium transition-all duration-300 ${n?"bg-gray-400 cursor-not-allowed":"bg-[#0E2D33] hover:bg-[#FF8744]"}`,children:n?s.jsxs("div",{className:"flex items-center justify-center",children:[s.jsx("div",{className:"animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"}),s.jsx("span",{children:"Updating..."})]}):"Save & Continue"})]})]})})};Ne.propTypes={isOpen:N.bool.isRequired,onClose:N.func.isRequired,onComplete:N.func,redirectUrl:N.string};export{Ne as P};
