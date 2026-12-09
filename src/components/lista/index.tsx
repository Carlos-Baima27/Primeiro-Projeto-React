import { useState } from "react";

export function Lista() {
  const [ingredientes, setIngredientes] = useState<string[]>([]);
  const [ingInput, setIngInput] = useState<string>("");

  function handleingInputKeyUp(evente: React.KeyboardEvent<HTMLInputElement>) {
    if (evente.key.toLocaleLowerCase() === "enter") {
      setIngredientes([...ingredientes, ingInput]);
      setIngInput("");
    }
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Digite um ingrediente"
        value={ingInput}
        onChange={(e) => setIngInput(e.target.value)}
        onKeyUp={handleingInputKeyUp}
      />
      <h2>Lista de Ingredientes</h2>
      <ul>
        {ingredientes.map((ingrediente, index) => (
          <li key={index}>{ingrediente}</li>
        ))}
      </ul>
    </div>
  );
}
