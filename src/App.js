
import { useState } from "react";
import "./style.css";

export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcularIMC() {
    if (!peso || !altura) return;

    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) classificacao = "Magreza";
    else if (imc < 24.9) classificacao = "Normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else classificacao = "Obesidade";

    setResultado({
      valor: imc.toFixed(2),
      classificacao: classificacao,
    });
  }

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>

      <input
        type="number"
        placeholder="Peso (kg)"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
      />

      <input
        type="number"
        placeholder="Altura (m)"
        step="0.01"
        value={altura}
        onChange={(e) => setAltura(e.target.value)}
      />

      <button onClick={calcularIMC}>Calcular</button>

      {resultado && (
        <div className="resultado">
          <p>IMC: {resultado.valor}</p>
          <p>Classificação: {resultado.classificacao}</p>
        </div>
      )}
    </div>
  );
}