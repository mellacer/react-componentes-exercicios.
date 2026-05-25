

function Exercicio08(props) {

    return(
        <div>
            <img src={props.src} alt={props.alt} />
            <h3>{props.titulo}</h3>
            <p>{props.descricao}</p>
        </div>
    )
}

export default Exercicio08