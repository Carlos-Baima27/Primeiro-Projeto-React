import { useState } from "react";

export function Lista() {
  const [ingredientes, setIngredientes] = useState<string[]>([]);

  return (
    <div>
      <h2>Lista de Ingredientes</h2>
      <ul>
        {ingredientes.map((ingrediente, index) => (
          <li key={index}>{ingrediente}</li>
        ))}
      </ul>
    </div>
  );
}
