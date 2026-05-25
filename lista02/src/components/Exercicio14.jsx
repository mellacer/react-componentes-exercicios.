

function Exercicio14() {

    const valores = [2, 4, 6]
    let resultado = 0

    valores.forEach((valor) => {
        resultado += valor
    })

    return(
        <p>Resultado: {resultado}</p>
    )
}

export default Exercicio14