function CardProduto(props) {
  return (
    <div style={{ border: '1px solid black', padding: '10px', margin: '10px 0' }}>
      <h3>{props.nome}</h3>
      <p>Preço: R$ {props.preco}</p>
    </div>
  )
}

export default function Exercicio22() {
  return (
    <div>
      <h2>Lista de Produtos</h2>

      <CardProduto nome="Teclado" preco="150,00" />
      <CardProduto nome="Mouse" preco="80,00" />
      <CardProduto nome="Fone de Ouvido" preco="200,00" />
      
    </div>
  )
}