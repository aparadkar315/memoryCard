import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

async function fetchPokemons() {
  try {
    let pokemonArray = [];

    for (let i = 0; i < 20; i++) {
      let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${i + 1}`);
      let pokemonData = await response.json();

      pokemonArray.push({
        id: pokemonData.id,
        name: pokemonData.name,
        pictureUrl: pokemonData.sprites.other.home.front_default,
        clicked: false,
      });
    }

    return pokemonArray;
  } catch (error) {
    console.error(error);
  }
}

const pokemonData = await fetchPokemons();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App pokemonData={pokemonData} />
  </StrictMode>,
);
