import { useState } from "react";
import lata1 from "./assets/lata1.webp";
import lata2 from "./assets/lata2.webp";
import lata3 from "./assets/lata3.webp";
import lata4 from "./assets/lata4.webp";
import chevronLeft from "./assets/chevron-left.svg";
import chevronRight from "./assets/chevron-right.svg";
import "./App.css";

const SABORES = [
  { id: 1, nome: "Pomelo", cor: "#6952AD", img: lata1 },
  { id: 2, nome: "Maçã", cor: "#b3122b", img: lata2 },
  { id: 3, nome: "Summer", cor: "#D6417E", img: lata3 },
  { id: 4, nome: "Amora", cor: "#E77BAB", img: lata4 },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  const proximo = () => setIndex((prev) => (prev + 1) % SABORES.length);
  const anterior = () =>
    setIndex((prev) => (prev - 1 + SABORES.length) % SABORES.length);

  const saborAtual = SABORES[index];

  return (
    <div className="hero">
      <div className="hero-left" style={{ backgroundColor: saborAtual.cor }}>
        <span className="subtitle">NADA DE AÇÚCAR, SÓ AAASAS</span>

        <h1>
          The {saborAtual.nome} Edition <br /> Sugarfree
        </h1>

        <p>Energy Drinks sem açúcares</p>

        <div className="buttons">
          <button className="btn-light">Ver produto</button>
          <button className="btn-dark">Escolha seu sabor</button>
        </div>

        <div className="arrows">
          <button onClick={anterior}>
            <img className="arrow" src={chevronLeft} alt="voltar" />
          </button>
          <button onClick={proximo}>
            <img className="arrow" src={chevronRight} alt="avançar" />
          </button>
        </div>
      </div>

      <div className="hero-right">
        {SABORES.map((sabor, i) => {
          let classe = "can-hidden";

          if (i === index) {
            classe = "main";
          } else if (i === (index + 1) % SABORES.length) {
            classe = "can2";
          } else if (i === (index + 2) % SABORES.length) {
            classe = "can3";
          }

          return (
            <img
              key={sabor.id}
              src={sabor.img}
              className={`can ${classe}`}
              alt={sabor.nome}
            />
          );
        })}
      </div>
    </div>
  );
}
