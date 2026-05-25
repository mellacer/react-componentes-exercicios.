

function Exercicio12(produto) {

    return(
        <div className="produtoCard">
            <img src={produto.src} alt={produto.alt} />
            <h3>{produto.nome}</h3>
            <span><small>R$</small>{produto.preco}</span>
            <p>{produto.descricao}</p>
        </div>
    )
}

export default Exercicio12