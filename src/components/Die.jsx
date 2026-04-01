const Die = ({ props, hold }) => {
  return (
    <button
      className={`die ${props.isHeld ? "isheld" : ""}`}
      onClick={() => hold(props.id)}
      aria-pressed={props.isHeld}
      aria-label={`Die with value ${props.value}, ${props.isHeld ? "held" : "not held"}`}
    >
      {props.value}
    </button>
  );
};

export default Die;
