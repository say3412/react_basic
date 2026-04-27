type GreetingProps = {
    isLoggined: boolean;
}

function UserGreeting() {
    return (
        <h1>다시 오셨군요! 반갑습니다. 오늘도 화이팅!</h1>
    )
}

function GuestGreeting() {
    return (
        <h1>회원가입하시고 인생을 누리세요!</h1>
    )
}

function Greeting({isLoggined}: GreetingProps) {
    return isLoggined ? <UserGreeting/> : <GuestGreeting/>
}

export default Greeting