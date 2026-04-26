// React hooks for state, side effects and DOM references
import { useEffect, useRef, useState } from "react";

import Die from "./components/Die"; // Die component
import { nanoid } from "nanoid"; // Generates unique ID's for each die
import Confetti from "react-confetti"; // Celebration effect on win

function App() {
  const buttonRef = useRef(null); // Ref to focus the Roll/New Game button on win

  // Generates array of 10 dice with random values (1-6), none held
  const generateAllNewDice = () => {
    const newDice = [];

    for (let i = 0; i < 10; i++) {
      const roll = Math.floor(Math.random() * (6 - 1 + 1)) + 1;
      newDice.push({
        value: roll,
        isHeld: false,
        id: nanoid(), // Unique ID for React key and hold tracking
      });
    }
    return newDice;
  };

  // useState with initializer function, runs only once on mount
  const [allDice, setAllDice] = useState(() => generateAllNewDice());

  // Rolls all unheld dice or resets the game if won
  const rollDice = () => {
    if (!gameWon) {
      setAllDice((prev) =>
        prev.map((item) =>
          item.isHeld
            ? { ...item } // spread to keep onject immutable
            : { ...item, value: Math.floor(Math.random() * (6 - 1 + 1)) + 1 }, // Not held, give new random value
        ),
      );
    } else {
      setAllDice(generateAllNewDice()); // If game won: generate completely fresh set of dice
    }
  };

  //  Toggles the isHeld property for the clicked die
  const hold = (id) => {
    setAllDice((prev) =>
      prev.map((item) => {
        return item.id === id ? { ...item, isHeld: !item.isHeld } : { ...item };
      }),
    );
  };

  // Win condition if all dice held and all gave the same value as the first die
  const gameWon = allDice.every(
    (die) => die.isHeld && die.value === allDice[0].value,
  );

  // Focuses the roll button when game is won for UX and accessibility
  useEffect(() => {
    if (gameWon) {
      buttonRef.current.focus();
    }
  }, [gameWon]); // Only runs when the gameWon changes

  // Maps dice array to die components
  const renderDice = allDice.map((dice) => (
    <Die
      key={dice.id}
      props={dice}
      hold={hold}
    />
  ));

  return (
    <main className="board">
      {gameWon && <Confetti />} {/* Shows confetti animation on win */}
      <div
        aria-live="polite"
        className="sr-only"
      >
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
      <button
        ref={buttonRef}
        className="roll-btn"
        onClick={rollDice}
      >
        {gameWon ? "New game" : "Roll"} {/* Button text changes based on game state */}
      </button>
    </main>
  );
}

export default App;
