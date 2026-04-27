import { useState } from "react";

interface LoginProps {
  isLogin: boolean;
}

function UserGreeting() {
  return <h1>다시오셔서 반가워요~ 행복한 하루 되세요!</h1>;
}

function GuestGreeting() {
  return <h1>어서오세요~! 회원가입하시고 성공하세요!</h1>;
}

function Greeting({ isLogin }: LoginProps) {
  return isLogin ? <UserGreeting /> : <GuestGreeting />;
}

interface ButtonProps {
  onClick: () => void;
}

function LoginButton({ onClick }: ButtonProps) {
  return <button onClick={onClick}>로그인</button>;
}

function LogOutButton({ onClick }: ButtonProps) {
  return <button onClick={onClick}>로그아웃</button>;
}

export default function LoginController() {
  const [isLogin, setLogin] = useState<boolean>(false);
  const handleLogintManage = () => {
    setLogin(!isLogin);
  };

  return (
    <div>
      <Greeting isLogin={isLogin}/>
      {isLogin ? (
        <LogOutButton onClick={handleLogintManage} />
      ) : (
        <LoginButton onClick={handleLogintManage} />
      )}
    </div>
  );
}
