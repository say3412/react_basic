import { StrictMode } from "react";
import React from "react";

import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
// render 아래 단일 el로 만들어줘야 함
// <React.Fragment> 속성(key)을 전달할 때 사용
// 아니면 <>, <div> 태그를 일반적으로 사용
// jsx 문법: 닫는 tag가 없는 경우 붙여줘야함 ex) <br/>
//          class: className, for: htmlFor
  // <>
  //   <p>Hello World!</p>
  //   <br />
  //   <p>Hello World!</p>
  //   {/* {}으로 표현식 사용  
  //   const tag1 = <img src={}></img>*/}
  //   {input}
  // </>

const input = (
  <div className="field">
    <label>이름 : </label>
    <input type="text" id="title" />
  </div>
);

createRoot(document.getElementById("root")!).render(
  <>
  <App/>
  {input}
  </>
);
