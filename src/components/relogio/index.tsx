import { useEffect, useState } from "react";
export function Relogio() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Atualizando o relógio");
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return <div>{time.toLocaleTimeString()}</div>;
}
