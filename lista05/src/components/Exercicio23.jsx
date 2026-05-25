function Botao(props) {

  return (
    <button
      style={{
        backgroundColor: props.cor,
        fontSize: props.tamanho,
        color: "white"
      }}
    >
      {props.texto}
    </button>
  );
}

export default function Exercicio23() {

  return (
    <div>

      <Botao
        texto="Clique aqui"
        cor="blue"
        tamanho="20px"
      />

    </div>
  );
}