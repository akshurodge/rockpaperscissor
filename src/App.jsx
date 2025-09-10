import React, { useState } from "react";
import "./App.css";

function App() {
  const [userChoice, setUserChoice] = useState("");
  const [compChoice, setCompChoice] = useState("");
  const [result, setResult] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);

  const choices = ["rock", "paper", "scissor"];

  function game(user) {
    const ai = choices[Math.floor(Math.random() * 3)];
    setUserChoice(user);
    setCompChoice(ai);

    if (user === ai) {
      setResult("Game Drawn 😐");
    } else if (
      (user === "paper" && ai === "rock") ||
      (user === "rock" && ai === "scissor") ||
      (user === "scissor" && ai === "paper")
    ) {
      setResult("You Won 🎉");
      setUserScore((prev) => prev + 1);
    } else {
      setResult("You Lost 😢");
      setCompScore((prev) => prev + 1);
    }
  }

  return (
    <div id="main">
      <h1>Rock ✊ Paper ✋ Scissors ✌️</h1>

      <div className="choices">
      <img src="rock.webp" alt="" width="200" onClick={()=>game('rock')}/> 
      <img src="paper.jpeg" alt="" width="200" onClick={()=>game('paper')}/>
      <img src="scissor.png" alt="" width="200" onClick={()=>game('scissor')}/>
      
      </div>

      <div className="results">
        {userChoice && <h2>You chose: {userChoice}</h2>}
        {compChoice && <h2>Computer chose: {compChoice}</h2>}
        {result && <h2 className="outcome">{result}</h2>}
      </div>

      <div className="scoreboard">
        <h2>⭐ User: {userScore}</h2>
        <h2>🤖 Computer: {compScore}</h2>
      </div>
    </div>
  );
}

export default App;
