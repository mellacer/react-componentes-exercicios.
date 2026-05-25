

function Exercicio18(aluno) {

    let status;

    if (aluno.nota >= 7){
        status = "Aprovado!";
    } else {
        status = "Reprovado!";
    }

    return(
        <div>
            <p>Nome: {aluno.nome}</p>
            <p>Nota: {aluno.nota}</p>
            <p>Status: {status}</p>
        </div>
    )
}

export default Exercicio18