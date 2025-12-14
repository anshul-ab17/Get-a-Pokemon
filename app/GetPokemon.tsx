"use client";

import { useState } from "react";

function GetPokemon() {
  const [revealed, setRevealed] = useState(false);

  const [pokeNum] = useState(() => Math.floor(Math.random() * 151) + 1);

  const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokeNum}.png`;

  return (
    <div className="text-center space-y-4">
      <h1 className="text-xl font-bold">
        {revealed ? `Pokemon #${pokeNum}` : "Who's that Pokémon?"}
      </h1>

      {revealed ? (
        <img
          src={url}
          alt={`Pokemon ${pokeNum}`}
          className="mx-auto w-64"
        />
      ) : (
        <div className="mx-auto h-64 w-64 rounded-lg bg-black" />
      )}
 
      {!revealed && (
        <button
          onClick={() => setRevealed(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Get-a-Pokémon
        </button>
      )}
    </div>
  );
}

export default GetPokemon;
