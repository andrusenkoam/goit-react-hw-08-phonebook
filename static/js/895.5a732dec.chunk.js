"use strict";(self.webpackChunkgoit_react_hw_08_phonebook=self.webpackChunkgoit_react_hw_08_phonebook||[]).push([[895],{95:(e,t,n)=>{n.d(t,{w:()=>a});n(43);var r=n(464);const i=r.Ay.section`
  padding-top: 20px;
`,o=r.Ay.h2`
  margin-bottom: 20px;
  text-align: center;
  font-size: 24px;
  color: rgb(5, 95, 8);
`;var s=n(579);const a=e=>{let{title:t,children:n}=e;return(0,s.jsxs)(i,{children:[t&&(0,s.jsx)(o,{children:t}),n]})}},696:(e,t,n)=>{n.d(t,{K:()=>a});n(43);var r=n(3),i=n(470);const o=n(464).Ay.div`
  height: 100vh;
  padding-top: 30%;
  color: red;
  text-align: center;
  font-weight: 700;
  font-size: 28px;
`;var s=n(579);const a=()=>{const e=(0,r.d4)(i.ZB),t=(0,r.d4)(i.aF);return(0,s.jsx)(s.Fragment,{children:e?(0,s.jsxs)(o,{children:[(0,s.jsx)("p",{children:e.code}),(0,s.jsx)("p",{children:e.message})]}):(0,s.jsxs)(o,{children:[(0,s.jsx)("p",{children:t.code}),(0,s.jsx)("p",{children:t.message})]})})}},895:(e,t,n)=>{n.r(t),n.d(t,{default:()=>O});var r=n(43),i=n(3),o=n(95),s=n(892),a=n(899),l=n(712),d=n(115),c=n(804),x=n(464);const p=x.Ay.p`
  color: red;
`;var u=n(579);const m=e=>{let{name:t}=e;return(0,u.jsx)(s.Kw,{name:t,render:e=>(0,u.jsx)(p,{children:e})})};var g=n(470),h=n(123);const b=(0,x.Ay)(s.lV)`
  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: auto;
    margin-left: auto;
    width: 30%;
    color: yellowGreen;
    cursor: pointer;
    transition: color 500ms ease;

    &:hover,
    &:focus {
      color: green;
    }
  }
`,j=x.Ay.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;

  & div {
    display: flex;
    flex-direction: column;
    width: 49%;
  }

  & label {
    font-size: 20px;
    color: rgb(5, 95, 8);
  }
`,f=(0,x.Ay)(s.D0)`
  padding: 5px;
`,y=(0,l.Ak)(),v=(0,l.Ak)(),w={name:"",number:""},k=(0,a.Ik)({name:(0,a.Yj)().min(2).required(),number:(0,a.ai)().positive().integer().required()}),A=()=>{const e=(0,i.d4)(g.Ge),t=(0,i.wA)();return(0,u.jsx)(s.l1,{initialValues:w,validationSchema:k,onSubmit:(n,r)=>{let{resetForm:i}=r;e.find(e=>e.name.toLowerCase()===n.name.toLowerCase())?d.oR.warn(`${n.name} is already in contacts!`,{position:"top-center",autoClose:3e3}):(t((0,h.IP)(n)),i())},children:(0,u.jsxs)(b,{children:[(0,u.jsxs)(j,{children:[(0,u.jsxs)("div",{role:"group",children:[(0,u.jsx)("label",{htmlFor:y,children:"Name"}),(0,u.jsx)(f,{id:y,type:"text",name:"name",placeholder:"Enter name",required:!0}),(0,u.jsx)(m,{name:"name"})]}),(0,u.jsxs)("div",{role:"group",children:[(0,u.jsx)("label",{htmlFor:v,children:"Number"}),(0,u.jsx)(f,{id:v,type:"tel",name:"number",placeholder:"Enter number",required:!0}),(0,u.jsx)(m,{name:"number"})]})]}),(0,u.jsx)("button",{type:"submit",children:(0,u.jsx)(c.R_E,{size:20})})]})})};var C=n(696),E=n(877);const F=x.Ay.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;

  & label {
    margin-right: 10px;
    font-size: 20px;
    color: rgb(5, 95, 8);
  }

  & input {
    padding: 5px;
  }
`,z=()=>{const e=(0,i.d4)(g.dx),t=(0,i.wA)(),n=(0,l.Ak)();return(0,u.jsxs)(F,{children:[(0,u.jsx)("label",{htmlFor:n,children:"Find contacts by name"}),(0,u.jsx)("input",{type:"text",value:e,onChange:e=>t((0,E.R)(e.target.value)),id:n})]})};var S=n(51),_=n(720);const q=x.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 1;
`,L=x.Ay.form`
  width: 400px;
  padding: 20px;
  border-radius: 4px;
  background-color: rgba(208, 237, 219);
`,D=x.Ay.legend`
  text-align: center;
  font-size: 24px;
  color: rgb(5, 95, 8);
`,G=x.Ay.div`
  margin: 20px 0;

  & div {
    width: 80%;
    margin-right: auto;
    margin-left: auto;
  }

  & div:not(:first-child) {
    margin-top: 16px;
  }

  & label {
    display: block;
    padding-left: 10px;
    padding-bottom: 2px;
    color: rgb(5, 95, 8);
  }

  & input {
    display: block;
    width: 100%;
    height: 20px;
    padding: 6px;
    border-color: transparent;
    border-radius: 4px;
    background-color: #edfff1;
    color: rgb(5, 95, 8);
    font-size: 14px;
  }
`,I=x.Ay.button`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: auto;
  margin-left: auto;
  padding: 8px;
  border: 1px solid rgb(5, 95, 8);
  border-radius: 4px;
  background-color: transparent;
  color: rgb(5, 95, 8);
  font-size: 15px;
  cursor: pointer;
  transition: border-color 250ms ease, background-color 250ms ease,
    color 250ms ease;

  &:hover,
  &:focus {
    border-color: transparent;
    background-color: #abe0bc;
    color: white;
  }
`,K=(0,l.Ak)(),R=(0,l.Ak)(),N=e=>{let{id:t,name:n,number:o,onClose:s}=e;const[a,l]=(0,r.useState)(n),[d,c]=(0,r.useState)(o),x=(0,i.wA)();(0,r.useEffect)(()=>{const e=e=>{"Escape"===e.code&&s()};return window.addEventListener("keydown",e),()=>{window.removeEventListener("keydown",e)}},[s]);return(0,u.jsx)(q,{onClick:e=>{e.target===e.currentTarget&&s()},children:(0,u.jsxs)(L,{onSubmit:e=>{e.preventDefault();const n={id:t,name:a,number:d};x((0,h.CI)(n)),s()},children:[(0,u.jsx)(D,{children:"Edit contact"}),(0,u.jsxs)(G,{children:[(0,u.jsxs)("div",{role:"group",children:[(0,u.jsx)("label",{htmlFor:K,children:"Edit name"}),(0,u.jsx)("input",{type:"text",id:K,name:"name",value:a,onChange:e=>{const{value:t}=e.target;l(t)}})]}),(0,u.jsxs)("div",{role:"group",children:[(0,u.jsx)("label",{htmlFor:R,children:"Edit number"}),(0,u.jsx)("input",{type:"tel",id:R,name:"number",value:d,onChange:e=>{const{value:t}=e.target;c(t)}})]})]}),(0,u.jsx)(I,{type:"submit",children:"Edit contact"})]})})},V=x.Ay.ul``,Z=x.Ay.li`
  display: flex;
  justify-content: space-between;
  width: 80%;
  margin-right: auto;
  margin-left: auto;
  padding: 4px;
  border: 1px solid rgb(14, 42, 25);
  border-radius: 4px;

  &:not(:last-child) {
    margin-bottom: 8px;
  }

  & p {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 20px;
    font-size: 18px;
    color: rgb(5, 95, 8);
  }

  & div {
    display: flex;
  }

  & button {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-left: 5px;
    color: rgb(241, 137, 137);
    cursor: pointer;
    transition: color 500ms ease;

    &:hover,
    &:focus {
      color: rgb(231, 7, 7);
    }
  }
`,B=()=>{const[e,t]=(0,r.useState)(""),[n,o]=(0,r.useState)(""),[s,a]=(0,r.useState)(""),[l,d]=(0,r.useState)(!1),c=(0,i.d4)(g.AZ),x=(0,i.wA)();return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(V,{children:c.map(e=>{let{id:n,name:r,number:i}=e;return(0,u.jsxs)(Z,{children:[(0,u.jsxs)("p",{children:[r,": ",i]}),(0,u.jsxs)("div",{children:[(0,u.jsx)("button",{type:"button",title:"Edit contact",onClick:()=>{t(n),o(r),a(i),d(!0)},children:(0,u.jsx)(S.h06,{size:20})}),(0,u.jsx)("button",{type:"button",title:"Delete contact",onClick:()=>x((0,h.MO)(n)),children:(0,u.jsx)(_.kgr,{size:20})})]})]},n)})}),l&&(0,u.jsx)(N,{id:e,name:n,number:s,onClose:()=>d(!1)})]})};var M=n(732);const O=()=>{const e=(0,i.d4)(g.Ge),t=(0,i.d4)(g.Sm),n=(0,i.d4)(g.aF),s=(0,i.wA)();return(0,r.useEffect)(()=>{s((0,h.oe)())},[s]),(0,u.jsxs)(u.Fragment,{children:[t&&(0,u.jsx)(M.a,{}),n?(0,u.jsx)(C.K,{}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(o.w,{title:"Contacts",children:(0,u.jsx)(A,{})}),0!==e.length&&(0,u.jsxs)(o.w,{children:[(0,u.jsx)(z,{}),(0,u.jsx)(B,{})]})]})]})}}}]);
//# sourceMappingURL=895.5a732dec.chunk.js.map