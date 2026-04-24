interface WelomeProps {
  name: string;
}

function Welome(props: WelomeProps) {
  return (
    <>
      <h1>안녕 {props.name}</h1>
    </>
  );
}

export default Welome;
