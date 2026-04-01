import { useEffect, useRef, useState } from "react";
import Die from "./components/Die";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

function App() {
  const buttonRef = useRef(null);
  const generateAllNewDice = () => {
    const newDice = [];

    for (let i = 0; i < 10; i++) {
      const roll = Math.floor(Math.random() * (6 - 1 + 1)) + 1;
      newDice.push({
        value: roll,
        isHeld: false,
        id: nanoid(),
      });
    }
    return newDice;
  };
  const [allDice, setAllDice] = useState(() => generateAllNewDice());

  const rollDice = () => {
    if (!gameWon) {
      setAllDice((prev) =>
        prev.map((item) =>
          item.isHeld
            ? { ...item }
            : { ...item, value: Math.floor(Math.random() * (6 - 1 + 1)) + 1 },
        ),
      );
    } else {
      setAllDice(generateAllNewDice());
    }
  };

  const hold = (id) => {
    setAllDice((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, isHeld: !item.isHeld } : { ...item };
      }),
    );
  };

  const gameWon = allDice.every(
    (die) => die.isHeld && die.value === allDice[0].value,
  );

  useEffect(() => {
    if (gameWon) {
      buttonRef.current.focus()
    }
  }, [gameWon])

  const renderDice = allDice.map((dice) => (
    <Die key={dice.id} props={dice} hold={hold} />
  ));

  return (
    <main className="board">
      {gameWon && <Confetti />}
      <div aria-live="polite" className="sr-only">
        {gameWon && (
          <p>Congratulations! You won! Press "New Game" to start again.</p>
        )}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="die-container">{renderDice}</div>
      <button ref={buttonRef} className="roll-btn" onClick={rollDice}>
        {gameWon ? "New game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
