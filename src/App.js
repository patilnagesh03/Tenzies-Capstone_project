import { useState, useEffect } from "react";
import Confetti from "react-confetti";
import "./App.css";
import Die from "./components/Die";
import { nanoid } from "nanoid";

function App() {
  const [dice, setDice] = useState(() => generateAllNewDice());
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);

  function generateAllNewDice() {
    return new Array(10).fill(0).map(() => ({
      value: Math.floor(Math.random() * 6 + 1),
      // value: 1,
      isHeld: false,
      id: nanoid(),
    }));
  }

  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);

  useEffect(() => {
    let intervalId;
    if (isActive && !gameWon) {
      intervalId = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    }
    return () => clearInterval(intervalId);
  }, [isActive, gameWon]);

  function rollDice() {
    if (gameWon) {
      setDice(generateAllNewDice);
      setSeconds(0);
      setIsActive(true);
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

  const diceElements = dice.map((dieObj, index) => (
    <Die
      key={index}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={hold}
      id={dieObj.id}
    />
  ));

  // const min = Math.floor(seconds / 60);
  // const sec = String(seconds % 60).padStart(2, "0");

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
      <div className="timer">
        Time: {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
        {/* Time: {min}:{sec} */}
      </div>
      <button className="roll-dice" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;
