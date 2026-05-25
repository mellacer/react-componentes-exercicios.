function ListaFiltrada(props) {

  const listaNova = props.itens.filter(function(item) {
    return item.categoria === props.filtro;
  });

  return (
    <div>
      <h3>Itens filtrados:</h3>

      <ul>
        {listaNova.map(function(item) {
          return (
            <li key={item.id}>
              {item.nome}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Exercicio29() {

  const produtos = [
    { id: 1, nome: "Arroz", categoria: "Comida" },
    { id: 2, nome: "Refrigerante", categoria: "Bebida" },
    { id: 3, nome: "Feijão", categoria: "Comida" }
  ];

  return (
    <div>

      <h4>Comidas</h4>
      <ListaFiltrada
        itens={produtos}
        filtro="Comida"
      />

      <h4>Bebida</h4>
      <ListaFiltrada
        itens={produtos}
        filtro="Bebida"
      />
    </div>
  );
}