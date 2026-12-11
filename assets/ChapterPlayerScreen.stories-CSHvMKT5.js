import{t as e}from"./rolldown-runtime-CAAxsfMU.js";import{F as t,P as n}from"./iframe-p96K3bn9.js";import{D as r,O as i}from"./deck-Nr7_BVKM.js";import{o as a,t as o}from"./course-Bj1c2JtX.js";import{n as s,t as c}from"./ChapterPlayerScreen-BRL95MTt.js";import{c as l,f as u,i as d,l as f}from"./course-CtGhiUa7.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),a(),i(),s(),f(),t(),{expect:p,fn:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_=l.chapters[0],v=d[0],y=o(v,u),b={..._,title:{en:`Linked data, and how the web of data names the things it describes`},steps:[{..._.steps[0],textFormat:r.markdown,theory:{en:`Things are named by **IRIs**.

---

A triple has three terms:

- a subject
- a predicate
- an object

---

Turtle writes them down:

\`\`\`turtle
<#me> foaf:knows <#you> .
\`\`\``}}]},x={..._,title:{ar:`التحيات`},steps:[{..._.steps[0],theory:{ar:`«مرحبا» تحية تقال في أي وقت من اليوم.`}}]},S={title:`Courses/ChapterPlayerScreen`,component:c,args:{chapter:_,stepIndex:0,phase:`read`,questionIndex:0,chunkIndex:0,card:v,choices:y,answer:null,busy:!1,error:null,onAnswerPhase:m(),onChunk:m(),onCheck:m(),lastLabel:`On to the final review`,onNext:m()},parameters:{controls:{exclude:[`chapter`,`card`,`choices`,`answer`,`error`]}}},C={play:async({args:e,canvasElement:t})=>{await h.click(g(t).getByRole(`button`,{name:`On to the question`})),await p(e.onAnswerPhase).toHaveBeenCalled()}},w={args:{chapter:b,chunkIndex:1},play:async({args:e,canvasElement:t})=>{await h.click(g(t).getByRole(`button`,{name:`Continue`})),await p(e.onChunk).toHaveBeenCalledWith(2)}},T={args:{phase:`answer`}},E={args:{stepIndex:1,phase:`answer`,questionIndex:1,card:d[2],choices:o(d[2],u),answer:{choice:o(d[2],u)[1],effect:`review`}}},D={args:{stepIndex:1,phase:`answer`,questionIndex:1,card:d[2],choices:o(d[2],u),answer:{choice:o(d[2],u)[0],effect:`introduce`}},play:async({args:e,canvasElement:t})=>{await h.click(g(t).getByRole(`button`,{name:`On to the final review`})),await p(e.onNext).toHaveBeenCalled()}},O={args:{phase:`answer`,error:`The server did not answer in time. Check your connection and try again.`}},k={args:{chapter:x}},A=[`Theory`,`TheoryInParts`,`Question`,`AnsweredWrong`,`LastQuestionAnswered`,`SaveFailed`,`Arabic`]})))()}j();export{E as AnsweredWrong,k as Arabic,D as LastQuestionAnswered,T as Question,O as SaveFailed,C as Theory,w as TheoryInParts,A as __namedExportsOrder,S as default};