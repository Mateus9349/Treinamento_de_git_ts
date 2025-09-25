import { useState } from "react";
import estilo from "./CalcBotoes.module.css";

export default function Calculadora() {
    const [num1, setNum1] = useState<number>(0);
    const [num2, setNum2] = useState<number>(0);
    const [opera, setOpera] = useState<string>("");
    const [mensagem, setMensagem] = useState<string>("");

    function armazena(numero: string) {
        if (opera === "") {
            const conver = Number(String(num1) + numero);
            setNum1(conver);
            setMensagem(String(conver));
        } else {
            const conver = Number(String(num2) + numero);
            setNum2(conver);
            setMensagem(String(conver));
        }
    }

    function calculo() {
        if (num2 !== null) {
            let resultado: number;

            switch (opera) {
                case "+": resultado = num1 + num2; break;
                case "-": resultado = num1 - num2; break;
                case "*": resultado = num1 * num2; break;
                case "/": resultado = num1 / num2; break;
                default:
                    setMensagem("Falta a operação!!!");
                    return;
            }
            setMensagem(String(resultado));
        }
    }

    function limpar() {
        setNum1(0);
        setNum2(0);
        setOpera("");
        setMensagem("");
    }

    return (
        <div className={estilo.tudo}>
            <h2 className={estilo.h2}>Calculadora Botões</h2>
            <h3 className={estilo.h3}>{mensagem}</h3>

            <div className={estilo.botoes}>
                <button onClick={() => setOpera("+")}>+</button>
                <button onClick={() => setOpera("-")}>-</button>
                <button onClick={() => setOpera("*")}>*</button>
                <button onClick={() => setOpera("/")}>/</button>

                {[..."0123456789"].map((num) => (
                    <button key={num} onClick={() => armazena(num)}>
                        {num}
                    </button>
                ))}

                <button onClick={calculo} className={estilo.cor}>=</button>
                <button onClick={limpar} className={estilo.cor}>Limpar</button>
            </div>
        </div>
    );
}