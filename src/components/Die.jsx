// Receives die data and click handler from parent
const Die = ({ props, hold }) => {
  return (
    <button
      className={`die ${props.isHeld ? "isheld" : ""}`} // Toggles CSS class based on die's held state
      onClick={() => hold(props.id)} //Call hold() with die's id and arrow funciton prevents immediate execution
      aria-pressed={props.isHeld} // Announces pressed state to screen readers
      aria-label={`Die with value ${props.value}, ${props.isHeld ? "held" : "not held"}`} // Describes die for screen readers
    >
      {props.value} {/* Renders the die's number*/}
    </button>
  );
};

export default Die;
