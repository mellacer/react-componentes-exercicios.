

function Exercicio13() {

    const linguagens = ["C#", "JavaScript", "Python", "Java"]

    const ultima = linguagens[linguagens.length - 1]

    return(
        <div>
            <p>Primeira Linguagem: {linguagens[0]}</p>
            <p>Última Linguagem: {ultima}</p>
        </div>
    )
}

export default Exercicio13