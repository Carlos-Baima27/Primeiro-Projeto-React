import "./App.css";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { StatsCard } from "./components/stats-card";
import { Lista } from "./components/lista";
import { FraseDoDia } from "./components/frase-do-dia";
import { useState } from "react";
import { Relogio } from "./components/relogio";

type StatsItem = {
  title: string;
  mainValue: number;
  comparisonPercent: number;
  isPositive: boolean;
};

export default function App() {
  const [show, setShow] = useState<boolean>(true);

  const stats: StatsItem[] = [
    {
      title: "Vendas do mês",
      mainValue: 1250,
      comparisonPercent: 8,
      isPositive: true,
    },
    {
      title: "Novos clientes",
      mainValue: 48,
      comparisonPercent: 5,
      isPositive: false,
    },
    {
      title: "Cancelamentos",
      mainValue: 48,
      comparisonPercent: 5,
      isPositive: false,
    },
    {
      title: "Visitantes do site",
      mainValue: 1250,
      comparisonPercent: 8,
      isPositive: true,
    },
  ];
  function handleLastMonth() {
    setShow(!show);
  }

  return (
    <div>
      <Header />

      {show && <Relogio />}
      <button onClick={() => setShow(!show)}>
        {show ? "Ocultar relógio" : "Mostrar relógio"}
      </button>

      <hr />
      <FraseDoDia />

      <Lista />

      <button onClick={handleLastMonth}>
        {show ? "Ocultar este mês" : "Mostrar este mês"}
      </button>

      <div className="cards">
        {stats.map((item) => (
          <StatsCard
            key={item.title}
            title={item.title}
            mainValue={item.mainValue}
            comparisonPercent={item.comparisonPercent}
            isPositive={item.isPositive}
            show={show}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}
