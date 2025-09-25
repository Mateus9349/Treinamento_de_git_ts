"use client"
import "./globals.css";
import { useState } from "react";
import Botoes from "@/components/Botoes/Botoes";
import CalculadoraBotoes from "@/components/CalcBotoes/Calcbotoes";
import CalculadoraInput from "@/components/Calcinput.tsx/Calcinput";

export default function Home() {
  const [menu, setMenu] = useState<string>("")

  return (
    <div>
      <Botoes mudarMenu={setMenu} tituloBotao1={"Botão1"} />
      <p>{menu}</p>

      <CalculadoraBotoes />
      <CalculadoraInput />

    </div>
  );
}
