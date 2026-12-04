import "./App.css";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { StatsCard } from "./components/stats-card";
import { useState } from "react";
import { Input } from "./components/input";

type StatsItem = {
  title: string;
  mainValue: number;
  comparisonPercent: number;
  isPositive: boolean;
};

export default function App() {
  const [showLastMonth, setShowLastMonth] = useState<boolean>(true);
  const [nameInput, setNameInput] = useState<string>("");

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
    setShowLastMonth(!showLastMonth);
  }

  return (
    <div>
      <Header />

      <Input
        type="text"
        value={nameInput}
        onChange={(e) => setNameInput(e.target.value)}
      />
      <div>
        <p>Olá, {nameInput}</p>
      </div>

      <button onClick={handleLastMonth}>
        {showLastMonth ? "Ocultar este mês" : "Mostrar este mês"}
      </button>

      <div className="cards">
        {stats.map((item) => (
          <StatsCard
            key={item.title}
            title={item.title}
            mainValue={item.mainValue}
            comparisonPercent={item.comparisonPercent}
            isPositive={item.isPositive}
            show={showLastMonth}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}
