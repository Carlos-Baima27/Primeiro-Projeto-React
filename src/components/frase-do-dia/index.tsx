import { useEffect, useState } from "react";

export function FraseDoDia() {
  const [phrase, setphrase] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  async function loadPhrase() {
    try {
      setLoading(true);
      const response = await fetch("https://api.adviceslip.com/advice");
      setLoading(false);
      const data = await response.json();
      setphrase(data.slip.advice);
    } catch (error) {
      console.error("Erro ao buscar a frase do dia:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPhrase();
  }, []);

  return (
    <div>
      <h2>Frase do dia</h2>
      {loading ? <p>Carregando...</p> : null}
      <p>{phrase}</p>
    </div>
  );
}
