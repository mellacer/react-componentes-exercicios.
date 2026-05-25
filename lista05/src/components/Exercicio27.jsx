function Card(props) {
  return (
    <div>
      <h3>{props.titulo}</h3>
      <p>{props.valor}</p>
    </div>
  );
}

function Menu(props) {
  return (
    <div>
      <h2>{props.nome}</h2>

      <p>Início</p>
      <p>Perfil</p>
    </div>
  );
}

export default function Exercicio27() {

  const usuario = "Maria";

  return (
    <div>

      <Menu nome={usuario} />

      <Card titulo="Vendas" valor="10" />

      <Card titulo="Clientes" valor="5" />

      <Card titulo="Produtos" valor="20" />

    </div>
  );
}