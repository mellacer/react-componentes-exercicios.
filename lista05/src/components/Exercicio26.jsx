function Modal(props) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "20px",
        width: "300px"
      }}
    >
      <h2>{props.titulo}</h2>

      <p>{props.conteudo}</p>

      <div>
        {props.rodape}
      </div>
    </div>
  );
}

export default function Exercicio26() {

  return (
    <div>

      <Modal
        titulo="Aviso"
        conteudo="Deseja continuar?"
        rodape={<button>Fechar</button>}
      />

    </div>
  );
}