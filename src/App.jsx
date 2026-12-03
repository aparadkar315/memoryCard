import "./App.css";
import { Cards } from "./Cards.jsx";
import { useState } from "react";

function App({ pokemonData }) {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [cardData, setCardData] = useState(pokemonData);
  const [clicked, setClicked] = useState(new Set());

  function shuffleCardDataIndex() {
    const cardIndexSet = new Set();

    while (cardIndexSet.size !== 20) {
      let randomNumber = Math.floor(Math.random() * 20);
      cardIndexSet.add(randomNumber);
    }

    return cardIndexSet;
  }

  function handleClick(pokemonId) {
    const cardShuffledIndex = shuffleCardDataIndex();
    const cardShuffledIndexArray = [...cardShuffledIndex];

    const shuffledCardData = cardShuffledIndexArray.map(
      (item) => cardData[item],
    );
    setCardData(shuffledCardData);

    if (clicked.has(pokemonId)) {
      if (score > bestScore) setBestScore(score);
      setScore(0);
      setClicked(new Set());
    } else {
      setClicked(new Set(clicked).add(pokemonId));
      setScore(score + 1);
      console.log(clicked);
    }
  }

  return (
    <div id="app">
      <header id="header">
        <h1>Pokemon Memory Game</h1>
        <div className="instruction">
          Get points by clicking on an image but don't click on any more than
          once!
        </div>
      </header>
      <section id="scoreBoard">
        <span className="score">Score: {score}</span>
        <span className="score">Best Score: {bestScore}</span>
      </section>
      <section id="main">
        <Cards cardData={cardData} handleClick={handleClick}></Cards>
      </section>
    </div>
  );
}

export default App;
