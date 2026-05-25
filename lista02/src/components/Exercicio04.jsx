

function Exercicio04() {

    const numeros = [5, 10, 15]
    let resultado = 0

    numeros.forEach((numero) => {
        resultado += numero
    })

    return(
        <p>O resultado da soma é : {resultado}</p>
    )
}

export default Exercicio04