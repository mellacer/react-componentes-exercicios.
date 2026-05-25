

function Exercicio15() {

    const tarefas = ["Estudar React", "Fazer exercícios", "Praticar código"]

    return(
        <div>
            <h3>Minhas tarefas hoje:</h3>

            {tarefas.map((item, posicao) => (
                <p key={posicao}>
                {posicao + 1} - {item}
                </p>
            ))}
        </div>
    )
}

export default Exercicio15