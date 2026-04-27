import { useState } from "react";
import Greeting from "./Greeting";

type ButtonProps = {
  onClick: () => void;
};

function LoginButton({ onClick }: ButtonProps) {
  return <button onClick={onClick}>로그인</button>;
}

function LogOutButton({ onClick }: ButtonProps) {
  return <button onClick={onClick}>로그아웃</button>;
}

function LoginControll() {
  const [isLoggined, setLogin] = useState<boolean>(false);
  const handleLoginClick = () => {
    setLogin(!isLoggined);
  };
  return (
    <div>
      <Greeting isLoggined={isLoggined} />
      {isLoggined ? (
        <LogOutButton onClick={handleLoginClick} />
      ) : (
        <LoginButton onClick={handleLoginClick} />
      )}
    </div>
  );
}

export default LoginControll;
