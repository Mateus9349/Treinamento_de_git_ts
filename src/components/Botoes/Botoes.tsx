export default function Botoes({ mudarMenu, tituloBotao1 }: { mudarMenu: (texto: string) => void, tituloBotao1: string }) {

    return (
        <div>
            <button onClick={() => mudarMenu('Number')}>{tituloBotao1}</button>
            <button onClick={() => mudarMenu('Numero')}>botão 2</button>
        </div>
    )
}