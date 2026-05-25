

function Exercicio19({menu}) {


    return(
        <nav>
            <ul>
                {menu.map((item, posicao) => (
                    <li key={posicao}>
                        <a href={item.link} target="_blank">{item.nome}</a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default Exercicio19