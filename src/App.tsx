import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from "./assets/hero.png";
import "./App.css";
import Hello from "./component/Hello";
import SetPlan from "./component/Plan";
import Welcome from "./component/Welcome";
import Visit from "./component/Visit";
import SayHello from "./component/SayHello";
import Library from "./component/Library";
import Event from "./component/Event"
import Greeting from "./component/Greeting";
import LoginControll from "./component/LoginControll";
import LoginController from "./component/LoginController";

// 컴포넌트 여러번 호출, 재사용 가능
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <Greeting isLoggined={true}/>
      <Greeting isLoggined={false}/> */}

      <LoginController />

      {/* <Event type="date"/>
      <Event type="time"/>
      <Event type="all"/>
      <h1>Hello World!</h1>
      <h4>nice to meet you React!</h4>
      <h2>It's your time, Sarah :)</h2>
      <br /><br /><br /> */}
      {/* <Hello />
      <Hello />
      <Hello />
      <Hello />
      <Hello /> 
      <SetPlan/> */}
      {/* <Library />
      <SayHello myName="퀴아나" to="노래아" />
      <Visit name='Sarah Lee' target="Toronot"/>
      <Visit name='차홍' target="서울"/>
      <Welcome name='손흥민'/>
      <Welcome name='이사라'/> */}
    </>
  );
}

export default App;
