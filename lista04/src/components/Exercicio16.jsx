

function Exercicio16(card) { 

    return(
        <div className="cardImg">
            <img src={card.src} alt={card.alt} />
            <h3>{card.nome}</h3>
            <p>{card.descricao}</p>
        </div>
    )
}

export default Exercicio16