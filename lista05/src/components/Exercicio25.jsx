function Tabela(props) {
  return (
    <table border="1">
      <thead>
        <tr>
          {props.colunas.map((coluna, index) => (
            <th key={index}>{coluna}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {props.dados.map((item, index) => (
          <tr key={index}>
            <td>{item.nome}</td>
            <td>{item.idade}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Exercicio25() {

  const colunas = ["Nome", "Idade"];

  const dados = [
    { nome: "Ana", idade: 20 },
    { nome: "Carlos", idade: 25 }
  ];

  return (
    <div>
      <Tabela
        colunas={colunas}
        dados={dados}
      />
    </div>
  );
}