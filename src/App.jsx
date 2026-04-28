import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import lata1 from "./assets/lata1.webp";
import lata2 from "./assets/lata2.webp";
import lata3 from "./assets/lata3.webp";
import lata4 from "./assets/lata4.webp";
import chevronLeft from "./assets/chevron-left.svg";
import chevronRight from "./assets/chevron-right.svg";
import "./App.css";

export default function Hero() {
  return (
    <div className="hero">
      {/* Lado esquerdo */}
      <div className="hero-left">
        <span className="subtitle">NADA DE AÇÚCAR, SÓ AAASAS</span>

        <h1>
          The Maçã Edition <br /> Sugarfree
        </h1>

        <p>Energy Drinks sem açúcares</p>

        <div className="buttons">
          <button className="btn-light">Ver produto</button>
          <button className="btn-dark">Escolha seu sabor</button>
        </div>

        <div className="arrows">
          <button>
            <img className="arrow" src={chevronLeft} />
          </button>
          <button>
            <img className="arrow" src={chevronRight} />
          </button>
        </div>
      </div>

      {/* Lado direito */}
      <div className="hero-right">
        <img src={lata1} className="can main" />
        <img src={lata2} className="can can2" />
        <img src={lata3} className="can can3" />
        <img src={lata4} className="can can4" />
      </div>
    </div>
  );
}
