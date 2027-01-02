import{t}from"./rolldown-runtime-CAAxsfMU.js";import{F as e,P as s}from"./iframe-CI_EKkc1.js";import{D,O}from"./deck-DGvq931N.js";import{o,t as a}from"./course-CkUWfar8.js";import{n,t as u}from"./ChapterPlayerScreen-BFKz_8r7.js";import{c,f,i,l}from"./course-D2mR9NnM.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,r,d,k,A;function j(){return(j=t((()=>{s(),o(),O(),n(),l(),e(),{expect:p,fn:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_=c.chapters[0],v=i[0],y=a(v,f),b={..._,title:{en:`Linked data, and how the web of data names the things it describes`},steps:[{..._.steps[0],textFormat:D.markdown,theory:{en:`Things are named by **IRIs**.

---

A triple has three terms:

- a subject
- a predicate
- an object

---

Turtle writes them down:

\`\`\`turtle
<#me> foaf:knows <#you> .
\`\`\``}}]},x={..._,title:{ar:`التحيات`},steps:[{..._.steps[0],theory:{ar:`«مرحبا» تحية تقال في أي وقت من اليوم.`}}]},S={title:`Courses/ChapterPlayerScreen`,component:u,args:{chapter:_,stepIndex:0,phase:`read`,questionIndex:0,chunkIndex:0,card:v,choices:y,answer:null,busy:!1,error:null,onAnswerPhase:m(),onChunk:m(),onCheck:m(),lastLabel:`On to the final review`,onNext:m()},parameters:{controls:{exclude:[`chapter`,`card`,`choices`,`answer`,`error`]}}},C={play:async({args:t,canvasElement:e})=>{await h.click(g(e).getByRole(`button`,{name:`On to the question`})),await p(t.onAnswerPhase).toHaveBeenCalled()}},w={args:{chapter:b,chunkIndex:1},play:async({args:t,canvasElement:e})=>{await h.click(g(e).getByRole(`button`,{name:`Continue`})),await p(t.onChunk).toHaveBeenCalledWith(2)}},T={args:{phase:`answer`}},E={args:{stepIndex:1,phase:`answer`,questionIndex:1,card:i[2],choices:a(i[2],f),answer:{choice:a(i[2],f)[1],effect:`review`}}},r={args:{stepIndex:1,phase:`answer`,questionIndex:1,card:i[2],choices:a(i[2],f),answer:{choice:a(i[2],f)[0],effect:`introduce`}},play:async({args:t,canvasElement:e})=>{await h.click(g(e).getByRole(`button`,{name:`On to the final review`})),await p(t.onNext).toHaveBeenCalled()}},d={args:{phase:`answer`,error:`The server did not answer in time. Check your connection and try again.`}},k={args:{chapter:x}},A=[`Theory`,`TheoryInParts`,`Question`,`AnsweredWrong`,`LastQuestionAnswered`,`SaveFailed`,`Arabic`]})))()}j();export{E as AnsweredWrong,k as Arabic,r as LastQuestionAnswered,T as Question,d as SaveFailed,C as Theory,w as TheoryInParts,A as __namedExportsOrder,S as default};