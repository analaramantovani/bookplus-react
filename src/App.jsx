import {useState} from "react";
import Input from "./components/input.jsx"
import "./App.css"

export default function App() {
    const [peso, setPeso] = useState(0)
    const [altura, setAltura] = useState(0)
    const [imc, setValorImc] = useState(0)


    function alterarPeso(e) {
        if(e.target.value >= 0){
            setPeso(e.target.value)
        }
    }

    function alterarAltura(e) {
        if(e.target.value >= 0){
            setAltura(e.target.value)
        }
    }

    function calcularImc() {
        const alturaM = altura/100
        setValorImc((peso / (alturaM * alturaM)).toFixed(2))
    }

    return (
            <div className="container" >
                <h1>Calculadora de IMC</h1>
                <p>Digite seu peso</p>
                <Input placeholder={"Digite o peso"} valor={peso} acao={alterarPeso} />
                <p>Digite sua altura</p>
                <Input placeholder={"Digite sua altura"} valor={altura} acao={alterarAltura} />
                <button onClick={calcularImc}>Calcular</button>
                {imc > 0 && <p>Seu IMC é: {imc}</p>}

                {imc <= 0 && <p>Informe os dados</p>}
                {imc > 0 && imc < 18.5 && <p>Você está abaixo do peso</p>}
                {imc >= 18.5 && imc <= 24.9 && <p>Seu peso é normal</p>}
                {imc >= 25 && imc <= 29.9 && <p>Você está acima do peso</p>}
                {imc >= 30 && <p>Você tem obesidade</p>}
            </div>
    )
}