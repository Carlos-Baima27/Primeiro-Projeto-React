import { useEffect, useState } from "react";

export function Lista() {
  const [ingredientes, setIngredientes] = useState<string[]>([]);
  const [ingInput, setIngInput] = useState<string>("");

  function handleingInputKeyUp(evente: React.KeyboardEvent<HTMLInputElement>) {
    if (evente.key.toLocaleLowerCase() === "enter") {
      setIngredientes([...ingredientes, ingInput]);
      setIngInput("");
    }
  }

  function deleteItem(indexParaExcluir: number) {
    const clone = [...ingredientes];

    clone.splice(indexParaExcluir, 1);

    setIngredientes(clone);
  }

  useEffect(() => {
    console.log("RODANDO na Lista");
  }, [ingredientes]);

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
          <li key={index}>
            {ingrediente}

            <button type="button" onClick={() => deleteItem(index)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
