

function Exercicio17({dados}) {

    return(
        <div className="tabelaDados">
            <h4>Minha Tabela</h4>
            <table border="1">
                <tbody>
                    {dados.map((item, posicao) => (
                        <tr key={posicao}>
                            <td>{item}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Exercicio17