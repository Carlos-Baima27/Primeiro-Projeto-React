import React, { useEffect, useState } from "react";

export function FraseDoDia() {
  const [phrase, setphrase] = useState<string>("");

  async function fetchFrase() {
    try {
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json();
      setphrase(data.slip.advice);
    } catch (error) {
      console.error("Erro ao buscar a frase do dia:", error);
    }
  }

  useEffect(() => {
    fetchFrase();
  }, []);

  return (
    <div>
      <h2>Frase do dia</h2>
      <p>{phrase}</p>
    </div>
  );
}
