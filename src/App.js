import { useState } from "react";
import Confetti from "react-confetti";
import "./App.css";
import Die from "./components/Die";
import { nanoid } from "nanoid";

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.floor(Math.random() * 6 + 1),
      // value: 1,
      isHeld: false,
      id: nanoid(),
    }));
  }

  function rollDice() {
    if (gameWon) {
      setDice(generateAllNewDice);
    }
    setDice((oldDice) =>
      oldDice.map((die) =>
        die.isHeld ? die : { ...die, value: Math.floor(Math.random() * 6 + 1) }
      )
    );
  }
  // console.log(dice);

  function hold(id) {
    setDice(
      dice.map((oldDice) =>
        oldDice.id === id ? { ...oldDice, isHeld: !oldDice.isHeld } : oldDice
      )
    );
  }

  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);

  const diceElements = dice.map((dieObj, index) => (
    <Die
      key={index}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={hold}
      id={dieObj.id}
    />
  ));
  return (
    <main>
      {gameWon && <Confetti />}
      <div className="container">
        <h1 className="title">Tenzies</h1>
        <p className="instructions">
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls.
        </p>
      </div>
      <div className="dice-container">{diceElements}</div>
      <div className="message">
        {gameWon && (
          <p>
            🎉 Congratulations! You’ve won the game! Click New Game to play
            again. <hr />
          </p>
        )}
      </div>
      <button className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
