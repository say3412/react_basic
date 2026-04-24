type Props = { type: "date" | "time" | "all" };

const cur = (type: Props["type"]) => {
  const d = new Date();

  switch (type) {
    case "date":
      console.log("날짜: " + d.toLocaleDateString());
      break;
    case "time":
      console.log("날짜: " + d.toLocaleTimeString());
      break;
    default:
      console.log("날짜: " + d.toLocaleString());
  }
};

function Event({ type }: Props) {
  return (
    <div>
      <button onClick={() => cur(type)}>{type}</button>
    </div>
  );
}

export default Event;
