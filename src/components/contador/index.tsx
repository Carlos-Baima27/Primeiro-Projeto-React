import "./contador.css";
import { useState } from "react";

export function Contador() {
  const [numero, setNumero] = useState<number>(0);

  return (
    <div className="contador">
      <div className="contador-num">{numero}</div>
      <div className="contador-buttons">
        <button onClick={() => setNumero(numero + 1)}>+</button>
        <button onClick={() => setNumero(numero - 1)}>-</button>
      </div>
    </div>
  );
}
