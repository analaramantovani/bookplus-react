
export default function Input({placeholder,valor,acao}){

    return(
        <div>
            <input placeholder={placeholder}
            value={valor}
            onChange={acao}/>
        </div>
    )
}