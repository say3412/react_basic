interface Person {
  name: string;
  target: string;
}

function Visit(props: Person) {
  return (
    <>
      <h3>
        {props.name}님,{props.target} 방문을 환영합니다.
      </h3>
    </>
  );
}

export default Visit;
